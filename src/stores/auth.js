// 皖校通 - Pinia用户状态管理
// 使用api.js模拟后端API，数据持久化到localStorage
import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { authAPI, userAPI } from '@/utils/api'

// localStorage键名
const STORAGE_KEY = 'wanxiaotong_current_user'

// 会话有效期24小时
const SESSION_DURATION = 24 * 60 * 60 * 1000

// 从localStorage读取用户数据
function loadUserData() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY)
    return saved ? JSON.parse(saved) : null
  } catch (e) {
    console.error('[Auth] 解析用户数据失败:', e)
    return null
  }
}

// 保存用户数据到localStorage
function saveUserData(userData) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(userData))
  } catch (e) {
    console.error('[Auth] 保存用户数据失败:', e)
  }
}

// 清除localStorage中的用户数据
function removeUserData() {
  localStorage.removeItem(STORAGE_KEY)
  localStorage.removeItem('wanxiaotong_redirect_path')
}

// 检查token是否过期
function isTokenExpired(loginTime) {
  if (!loginTime) return true
  return (Date.now() - loginTime) > SESSION_DURATION
}

export const useAuthStore = defineStore('auth', () => {
  const user = ref(null)
  const isLoggedIn = computed(() => !!user.value && !!user.value.token)
  const isAdmin = computed(() => !!user.value?.isAdmin)

  // 获取剩余有效时间（小时）
  function getRemainingSessionTime() {
    if (!user.value?.loginTime) return 0
    const elapsed = Date.now() - user.value.loginTime
    return Math.max(0, SESSION_DURATION - elapsed) / (60 * 60 * 1000)
  }

  // 验证用户数据有效性
  function validateUserData(userData) {
    if (!userData || !userData.token) return { valid: false, reason: 'Token不存在' }
    if (isTokenExpired(userData.loginTime)) return { valid: false, reason: 'Token已过期' }
    return { valid: true }
  }

  // 初始化 - 从localStorage恢复登录状态
  function init() {
    const userData = loadUserData()
    if (!userData) return false
    const validation = validateUserData(userData)
    if (!validation.valid) {
      console.log(`[Auth] ${validation.reason}，需要重新登录`)
      clearAuthState()
      return false
    }
    user.value = userData
    return true
  }

  // 检查登录状态是否有效
  function checkLoginStatus() {
    const userData = loadUserData()
    if (!userData) {
      user.value = null
      return { valid: false, reason: '未登录' }
    }
    const validation = validateUserData(userData)
    if (!validation.valid) {
      clearAuthState()
      return { valid: false, reason: validation.reason }
    }
    user.value = userData
    return {
      valid: true,
      remainingHours: getRemainingSessionTime(),
      message: `会话剩余${getRemainingSessionTime().toFixed(1)}小时`
    }
  }

  // 登录
  async function login(phone, studentId) {
    const result = await authAPI.login(phone, studentId)
    result.user.loginTime = Date.now()
    user.value = result.user
    saveUserData(result.user)
    window.dispatchEvent(new CustomEvent('auth-login', { detail: result.user }))
    return result.user
  }

  // 注册
  async function register(form) {
    const result = await authAPI.register(form.phone, form.studentId, form.name, form.password)
    result.user.loginTime = Date.now()
    user.value = result.user
    saveUserData(result.user)

    // 如果注册表单有学校信息，更新用户资料
    if (form.school) {
      await userAPI.updateProfile({ school: form.school })
      user.value.school = form.school
      saveUserData(user.value)
    }

    window.dispatchEvent(new CustomEvent('auth-login', { detail: result.user }))
    return result.user
  }

  // 退出登录
  async function logout() {
    try {
      await authAPI.logout()
    } catch (e) {
      console.warn('[Auth] 退出登录API调用失败:', e)
    } finally {
      clearAuthState()
      window.dispatchEvent(new CustomEvent('auth-logout'))
    }
  }

  // 清除认证状态
  function clearAuthState() {
    user.value = null
    removeUserData()
  }

  // 更新用户信息
  async function updateUser(data) {
    if (!user.value) return
    try {
      const updated = await userAPI.updateProfile(data)
      updated.loginTime = user.value.loginTime
      user.value = updated
      saveUserData(updated)
    } catch (e) {
      // API失败时本地更新
      user.value = { ...user.value, ...data }
      saveUserData(user.value)
    }
  }

  // 刷新用户数据（从localStorage同步）
  function refreshUser() {
    const userData = loadUserData()
    if (!userData) return
    const validation = validateUserData(userData)
    if (validation.valid) {
      user.value = userData
    } else {
      clearAuthState()
    }
  }

  // 强制验证登录状态（用于关键操作前）
  function requireAuth() {
    const status = checkLoginStatus()
    if (!status.valid) {
      throw new Error(status.reason || '请先登录')
    }
    return status
  }

  // 初始化时检查登录状态
  init()

  return {
    user,
    isLoggedIn,
    isAdmin,
    login,
    register,
    logout,
    updateUser,
    refreshUser,
    init,
    checkLoginStatus,
    clearAuthState,
    requireAuth,
    getRemainingSessionTime,
  }
})
