// 皖校通 - 认证工具函数
// 提供统一的身份验证、权限检查、错误处理功能

import { useAuthStore } from '@/stores/auth'
import { showToast } from 'vant'

// ============ 常量定义 ============

// 不需要认证的接口路径（白名单）
const AUTH_WHITELIST = [
  '/api/auth/login',
  '/api/auth/register',
  '/api/public/'
]

// ============ 核心认证功能 ============

/**
 * 检查用户是否已登录
 * @returns {boolean} 是否已登录
 */
export function isAuthenticated() {
  const authStore = useAuthStore()
  return authStore.isLoggedIn
}

/**
 * 强制要求用户登录（用于关键操作）
 * @param {string} operationName - 操作名称，用于错误提示
 * @returns {object|null} 用户信息或null
 */
export function requireAuth(operationName = '此操作') {
  const authStore = useAuthStore()
  
  try {
    const status = authStore.requireAuth()
    return status
  } catch (error) {
    showToast(`${operationName}需要先登录`)
    console.warn(`[Auth] ${operationName}被拒绝:`, error.message)
    return null
  }
}

/**
 * 检查是否为管理员
 * @returns {boolean} 是否是管理员
 */
export function isAdmin() {
  const authStore = useAuthStore()
  return authStore.isAdmin
}

/**
 * 获取当前用户token
 * @returns {string|null} 用户token
 */
export function getToken() {
  const authStore = useAuthStore()
  return authStore.user?.token || null
}

/**
 * 获取当前用户ID
 * @returns {string|null} 用户ID
 */
export function getUserId() {
  const authStore = useAuthStore()
  return authStore.user?.id || null
}

// ============ API请求拦截器 ============

/**
 * API请求前验证
 * 在调用任何需要认证的API之前调用此函数
 * @param {string} apiPath - API路径
 * @throws {Error} 如果未登录或token无效
 */
export function validateApiRequest(apiPath) {
  // 检查是否在白名单中
  const isWhitelisted = AUTH_WHITELIST.some(path => apiPath.includes(path))
  
  if (isWhitelisted) {
    return true // 白名单接口不需要认证
  }
  
  // 检查登录状态
  if (!isAuthenticated()) {
    throw new Error('UNAUTHORIZED')
  }
  
  // 检查token有效性
  const status = useAuthStore().checkLoginStatus()
  if (!status.valid) {
    throw new Error('TOKEN_EXPIRED')
  }
  
  return true
}

/**
 * 处理API错误响应
 * 统一处理401/403等认证相关错误
 * @param {Error} error - 错误对象
 * @param {Function} onUnauthorized - 未授权回调（可选）
 * @returns {void}
 */
export function handleApiError(error, onUnauthorized = null) {
  const message = error.message || error.toString()
  
  switch (message) {
    case 'UNAUTHORIZED':
      showToast('请先登录')
      redirectToLogin()
      if (onUnauthorized) onUnauthorized()
      break
      
    case 'TOKEN_EXPIRED':
      showToast('登录已过期，请重新登录')
      forceLogout()
      if (onUnauthorized) onUnauthorized()
      break
      
    case 'FORBIDDEN':
      showToast('没有操作权限')
      break
      
    default:
      console.error('[API Error]', error)
      // 其他错误由调用方处理
  }
}

/**
 * 创建带认证的请求包装器
 * 自动添加token、处理认证错误
 * @param {Function} apiCall - API调用函数
 * @param {object} options - 配置选项
 * @param {boolean} options.requireAuth - 是否需要认证（默认true）
 * @param {string} options.operationName - 操作名称（用于提示）
 * @returns {Promise<any>} API调用结果
 */
export async function withAuth(apiCall, options = {}) {
  const {
    requireAuth: needAuth = true,
    operationName = '操作',
    showLoading = false,
    showErrorToast = true
  } = options
  
  try {
    // 需要认证时进行验证
    if (needAuth) {
      const valid = requireAuth(operationName)
      if (!valid) {
        throw new Error('UNAUTHORIZED')
      }
    }
    
    // 执行API调用
    const result = await apiCall()
    
    // 检查返回结果中的认证状态
    if (result && result.code === 401) {
      throw new Error('UNAUTHORIZED')
    }
    
    return result
    
  } catch (error) {
    // 统一处理认证错误
    handleApiError(error, () => {
      // 可以在这里执行额外的未授权处理逻辑
    })
    
    // 显示错误提示
    if (showErrorToast && !['UNAUTHORIZED', 'TOKEN_EXPIRED'].includes(error.message)) {
      showToast(error.message || `${operationName}失败`)
    }
    
    throw error // 重新抛出以便上层处理
  }
}

// ============ 登录状态管理 ============

/**
 * 重定向到登录页
 * @param {string} redirectUrl - 登录后要跳转的URL（可选）
 */
export function redirectToLogin(redirectUrl = null) {
  // 保存当前路径
  if (redirectUrl || window.location.hash) {
    localStorage.setItem('wanxiaotong_redirect_path', redirectUrl || window.location.pathname + window.location.search)
  }
  
  // 使用Vue Router跳转（如果在组件内）或直接location.href
  if (window.__VUE_ROUTER__) {
    window.__VUE_ROUTER__.push('/login')
  } else {
    window.location.hash = '#/login'
  }
}

/**
 * 强制退出登录并清除所有状态
 */
export function forceLogout() {
  const authStore = useAuthStore()
  authStore.logout()
  redirectToLogin()
}

/**
 * 监听跨标签页的登录状态变化
 * 用于多标签页同步登录/登出状态
 * @param {Function} onLogin - 登录回调
 * @param {Function} onLogout - 登出回调
 * @returns {Function} 取消监听的函数
 */
export function listenToAuthEvents(onLogin, onLogout) {
  const loginHandler = (event) => {
    console.log('[Auth] 收到登录事件:', event.detail)
    if (onLogin) onLogin(event.detail)
  }
  
  const logoutHandler = () => {
    console.log('[Auth] 收到登出事件')
    if (onLogout) onLogout()
  }
  
  // 监听自定义事件
  window.addEventListener('auth-login', loginHandler)
  window.addEventListener('auth-logout', logoutHandler)
  
  // 监听storage事件（其他标签页）
  const storageHandler = (event) => {
    if (event.key === 'wanxiaotong_current_user') {
      if (!event.newValue) {
        // 其他标签页退出登录
        if (onLogout) onLogout()
      } else {
        try {
          const userData = JSON.parse(event.newValue)
          if (userData.token) {
            // 其他标签页登录
            if (onLogin) onLogin(userData)
          }
        } catch (e) {
          // 忽略解析错误
        }
      }
    }
  }
  
  window.addEventListener('storage', storageHandler)
  
  // 返回取消监听的函数
  return () => {
    window.removeEventListener('auth-login', loginHandler)
    window.removeEventListener('auth-logout', logoutHandler)
    window.removeEventListener('storage', storageHandler)
  }
}

// ============ 权限检查工具 ============

/**
 * 检查是否有访问特定功能的权限
 * @param {string} feature - 功能标识
 * @returns {boolean} 是否有权限
 */
export function hasPermission(feature) {
  const authStore = useAuthStore()
  
  // 管理员拥有所有权限
  if (authStore.isAdmin) return true
  
  // 根据功能检查权限
  const permissions = {
    'admin': authStore.isAdmin,
    'study-room': true, // 所有登录用户都可以预约自习室
    'canteen': true,
    'fitness': true,
    'social': true,
  }
  
  return permissions[feature] !== false
}

// ============ 会话管理 ============

/**
 * 获取会话剩余时间
 * @returns {number} 剩余小时数
 */
export function getSessionRemainingTime() {
  const authStore = useAuthStore()
  return authStore.getRemainingSessionTime()
}

/**
 * 检查会话是否即将过期（小于1小时）
 * @returns {boolean} 是否即将过期
 */
export function isSessionExpiringSoon() {
  const remaining = getSessionRemainingTime()
  return remaining > 0 && remaining < 1
}

/**
 * 显示会话即将过期的警告
 */
export function showSessionExpiringWarning() {
  if (isSessionExpiringSoon()) {
    const remaining = Math.round(getSessionRemainingTime() * 60)
    showToast(`会话将在${remaining}分钟后过期`)
  }
}

// ============ 导出汇总 ============

export default {
  isAuthenticated,
  requireAuth,
  isAdmin,
  getToken,
  getUserId,
  validateApiRequest,
  handleApiError,
  withAuth,
  redirectToLogin,
  forceLogout,
  listenToAuthEvents,
  hasPermission,
  getSessionRemainingTime,
  isSessionExpiringSoon,
  showSessionExpiringWarning,
}