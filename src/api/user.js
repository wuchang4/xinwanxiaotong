// 皖校通 - 用户API接口
// 负责用户资料、头像、统计等用户相关操作

import { delay, getStorage, setStorage, validateParams } from './helpers'

export const userAPI = {
  // 获取当前用户资料
  async getProfile() {
    try {
      await delay()
      const currentUser = getStorage('wanxiaotong_current_user')
      if (!currentUser) throw new Error('未登录')
      return currentUser
    } catch (error) {
      console.error('Get profile error:', error)
      throw error
    }
  },

  // 更新用户资料
  async updateProfile(data) {
    try {
      await delay()
      const currentUser = getStorage('wanxiaotong_current_user')
      if (!currentUser) throw new Error('未登录')
      
      // 验证手机号格式
      if (data.phone && !/^1[3-9]\d{9}$/.test(data.phone)) {
        throw new Error('手机号格式不正确')
      }
      
      // 更新当前用户信息
      Object.assign(currentUser, data)
      setStorage('wanxiaotong_current_user', currentUser)
      
      // 同步更新用户列表
      const users = getStorage('wanxiaotong_users', [])
      const userInList = users.find(u => u.id === currentUser.id)
      if (userInList) {
        Object.assign(userInList, data)
        setStorage('wanxiaotong_users', users)
      }
      
      return currentUser
    } catch (error) {
      console.error('Update profile error:', error)
      throw error
    }
  },

  // 上传用户头像
  async uploadAvatar(file) {
    try {
      validateParams({ file }, ['file'])
      await delay(1000) // 模拟上传延迟
      
      return new Promise((resolve, reject) => {
        const reader = new FileReader()
        reader.onload = (e) => {
          const avatarUrl = e.target.result
          const currentUser = getStorage('wanxiaotong_current_user')
          if (currentUser) {
            currentUser.avatar = avatarUrl
            setStorage('wanxiaotong_current_user', currentUser)
            
            // 同步更新用户列表
            const users = getStorage('wanxiaotong_users', [])
            const userInList = users.find(u => u.id === currentUser.id)
            if (userInList) {
              userInList.avatar = avatarUrl
              setStorage('wanxiaotong_users', users)
            }
            resolve({ avatar: avatarUrl })
          } else {
            reject(new Error('未登录'))
          }
        }
        reader.onerror = () => {
          reject(new Error('头像上传失败'))
        }
        reader.readAsDataURL(file)
      })
    } catch (error) {
      console.error('Upload avatar error:', error)
      throw error
    }
  },

  // 获取用户统计数据
  async getStats() {
    try {
      await delay()
      const currentUser = getStorage('wanxiaotong_current_user')
      if (!currentUser) throw new Error('未登录')
      
      const reservations = getStorage('wanxiaotong_reservations', [])
      const userReservations = reservations.filter(r => r.userId === currentUser.id)
      const completedReservations = userReservations.filter(r => r.status === '已完成')
      
      const checkinRate = userReservations.length > 0
        ? Math.round(completedReservations.length / userReservations.length * 100) + '%'
        : '0%'
      
      return {
        totalReservations: userReservations.length,
        completedReservations: completedReservations.length,
        checkinRate,
        totalCheckIns: currentUser.checkIns || 0,
        totalPoints: currentUser.points || 0,
        badges: currentUser.badges || [],
        weekStudy: currentUser.weekStudy || 0,
        attendanceRate: currentUser.attendanceRate || '0%'
      }
    } catch (error) {
      console.error('Get user stats error:', error)
      throw error
    }
  }
}