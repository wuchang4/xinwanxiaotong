// 皖校通 - Pinia用户状态管理
// 使用api.js模拟后端API，数据持久化到localStorage
import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { authAPI, userAPI } from '@/utils/api'

export const useAuthStore = defineStore('auth', () => {
  // 用户信息
  const user = ref(null)
  // 是否已登录
  const isLoggedIn = computed(() => !!user.value && !!user.value.token)
  // 是否是管理员
  const isAdmin = computed(() => !!user.value?.isAdmin)

  // 初始化 - 从localStorage恢复登录状态
  function init() {
    const saved = localStorage.getItem('wanxiaotong_current_user')
    if (saved) {
      try {
        const userData = JSON.parse(saved)
        // 检查token是否存在（判断登录状态）
        if (userData.token) {
          user.value = userData
        }
      } catch (e) {
        user.value = null
        localStorage.removeItem('wanxiaotong_current_user')
      }
    }
  }

  // 登录（手机号+学号）
  async function login(phone, studentId) {
    try {
      const result = await authAPI.login(phone, studentId)
      // 保存用户信息到store和localStorage
      user.value = result.user
      localStorage.setItem('wanxiaotong_current_user', JSON.stringify(result.user))
      return result.user
    } catch (error) {
      throw error
    }
  }

  // 注册
  async function register(form) {
    try {
      const result = await authAPI.register(
        form.phone,
        form.studentId,
        form.name,
        form.password
      )
      // 注册成功后自动登录
      user.value = result.user
      localStorage.setItem('wanxiaotong_current_user', JSON.stringify(result.user))
      // 如果注册表单有学校信息，更新用户资料
      if (form.school) {
        await userAPI.updateProfile({ school: form.school })
        user.value.school = form.school
        localStorage.setItem('wanxiaotong_current_user', JSON.stringify(user.value))
      }
      return result.user
    } catch (error) {
      throw error
    }
  }

  // 退出登录
  async function logout() {
    await authAPI.logout()
    user.value = null
    localStorage.removeItem('wanxiaotong_current_user')
  }

  // 更新用户信息
  async function updateUser(data) {
    if (user.value) {
      try {
        const updated = await userAPI.updateProfile(data)
        user.value = updated
        localStorage.setItem('wanxiaotong_current_user', JSON.stringify(updated))
      } catch (e) {
        // API失败时本地更新
        user.value = { ...user.value, ...data }
        localStorage.setItem('wanxiaotong_current_user', JSON.stringify(user.value))
      }
    }
  }

  // 刷新用户数据（从localStorage同步）
  function refreshUser() {
    const saved = localStorage.getItem('wanxiaotong_current_user')
    if (saved) {
      try {
        user.value = JSON.parse(saved)
      } catch (e) {
        user.value = null
      }
    }
  }

  // 初始化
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
  }
})
