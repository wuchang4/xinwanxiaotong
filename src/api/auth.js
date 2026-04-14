// 皖校通 - 认证API接口
// 负责用户登录、注册、登出等认证相关操作

import { delay, generateToken, getStorage, setStorage, validateParams, rateLimitCheck } from './helpers'

export const authAPI = {
  // 注册新用户
  async register(phone, studentId, nickname, password) {
    try {
      rateLimitCheck()
      validateParams({ phone, studentId, nickname, password }, ['phone', 'studentId', 'nickname', 'password'])
      
      await delay()
      const users = getStorage('wanxiaotong_users', [])
      
      if (users.find(u => u.phone === phone)) {
        throw new Error('该手机号已注册')
      }
      if (users.find(u => u.studentId === studentId)) {
        throw new Error('该学号已注册')
      }
      if (!/^1[3-9]\d{9}$/.test(phone)) {
        throw new Error('手机号格式不正确')
      }
      if (password.length < 6) {
        throw new Error('密码长度至少6位')
      }
      
      const newUser = {
        id: 'u_' + Date.now(),
        phone,
        studentId,
        name: nickname,
        password,
        school: '',
        avatar: '',
        token: generateToken(),
        violations: 0,
        isBlacklisted: false,
        isAdmin: false,
        reservations: 0,
        checkIns: 0,
        points: 100,
        weekStudy: 0,
        attendanceRate: '100%',
        badges: [],
        lastLogin: new Date().toISOString(),
        createdAt: new Date().toISOString()
      }
      
      users.push(newUser)
      setStorage('wanxiaotong_users', users)
      
      const { password: _, ...userInfo } = newUser
      return { user: userInfo, token: newUser.token }
    } catch (error) {
      console.error('Registration error:', error)
      throw error
    }
  },

  // 用户登录（手机号+学号）
  async login(phone, studentId) {
    try {
      rateLimitCheck()
      validateParams({ phone, studentId }, ['phone', 'studentId'])
      
      await delay()
      const users = getStorage('wanxiaotong_users', [])
      const user = users.find(u => u.phone === phone && u.studentId === studentId)
      
      if (!user) {
        throw new Error('手机号或学号错误')
      }
      if (user.isBlacklisted) {
        throw new Error('该账号已被拉黑，请联系管理员')
      }
      
      user.token = generateToken()
      user.lastLogin = new Date().toISOString()
      setStorage('wanxiaotong_users', users)
      
      const { password: _, ...userInfo } = user
      setStorage('wanxiaotong_current_user', userInfo)
      return { user: userInfo, token: user.token }
    } catch (error) {
      console.error('Login error:', error)
      throw error
    }
  },

  // 退出登录
  async logout() {
    try {
      await delay(200)
      localStorage.removeItem('wanxiaotong_current_user')
      return { success: true }
    } catch (error) {
      console.error('Logout error:', error)
      throw error
    }
  },

  // 刷新访问令牌
  async refreshToken() {
    try {
      const currentUser = getStorage('wanxiaotong_current_user')
      if (!currentUser) {
        throw new Error('未登录')
      }
      
      const users = getStorage('wanxiaotong_users', [])
      const user = users.find(u => u.id === currentUser.id)
      if (!user) {
        throw new Error('用户不存在')
      }
      
      user.token = generateToken()
      setStorage('wanxiaotong_users', users)
      
      const { password: _, ...userInfo } = user
      setStorage('wanxiaotong_current_user', userInfo)
      
      return { token: user.token, user: userInfo }
    } catch (error) {
      console.error('Token refresh error:', error)
      throw error
    }
  }
}