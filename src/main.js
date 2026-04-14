// 皖校通 - 应用入口
import { createApp } from 'vue'
import { createPinia } from 'pinia'
import App from './App.vue'
import router from './router'

// 导入Vant基础样式
import 'vant/lib/index.css'
// 导入全局主题样式
import './styles/theme.css'

// 创建Vue应用实例
const app = createApp(App)

// 注册Pinia状态管理
app.use(createPinia())
// 注册路由
app.use(router)

// ============ 全局认证监听 ============
// 在应用挂载前设置全局认证事件监听

import { useAuthStore } from '@/stores/auth'
import { listenToAuthEvents, showSessionExpiringWarning } from '@/utils/auth'
import { showToast } from 'vant'

// 设置全局认证监听（跨标签页同步）
const unlisten = listenToAuthEvents(
  // 登录回调 - 其他标签页登录时触发
  (userData) => {
    console.log('[Global Auth] 检测到登录事件，同步用户状态')
    const authStore = useAuthStore()
    authStore.refreshUser()
  },
  // 登出回调 - 其他标签页登出时触发
  () => {
    console.log('[Global Auth] 检测到登出事件，清除本地状态')
    const authStore = useAuthStore()
    authStore.clearAuthState()
    
    // 如果当前不在登录页，跳转到登录页
    if (window.location.hash !== '#/login' && window.location.pathname !== '/login') {
      showToast('您已在其他设备退出登录')
      setTimeout(() => {
        window.location.hash = '#/login'
      }, 1000)
    }
  }
)

// 定期检查会话状态（每5分钟）
setInterval(() => {
  try {
    const authStore = useAuthStore()
    if (authStore.isLoggedIn) {
      // 检查会话是否即将过期
      showSessionExpiringWarning()
      
      // 每次检查都刷新一下store状态（防止localStorage被篡改）
      authStore.refreshUser()
    }
  } catch (e) {
    console.warn('[Global Auth] 定期检查失败:', e)
  }
}, 5 * 60 * 1000) // 5分钟

// 监听页面可见性变化（从后台切换回来时检查）
document.addEventListener('visibilitychange', () => {
  if (!document.hidden) {
    try {
      const authStore = useAuthStore()
      if (authStore.isLoggedIn) {
        // 页面重新可见时，验证登录状态是否仍然有效
        const status = authStore.checkLoginStatus()
        if (!status.valid) {
          showToast(status.reason || '登录已过期，请重新登录')
          setTimeout(() => {
            window.location.hash = '#/login'
          }, 1500)
        }
      }
    } catch (e) {
      console.warn('[Global Auth] 可见性检查失败:', e)
    }
  }
})

// 将取消监听函数挂载到window上，便于清理
window.__AUTH_UNLISTEN__ = unlisten

// 挂载应用
app.mount('#app')

console.log('[皖校通] 应用初始化完成，全局认证监听已启用')