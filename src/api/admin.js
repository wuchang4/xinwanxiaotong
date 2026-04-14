// 皖校通 - 管理员API接口
// 负责后台管理、用户管理、数据统计等操作

import { delay, getStorage, setStorage, validateParams } from './helpers'
import { mockStudyRooms } from '@/mock'

export const adminAPI = {
  // 获取统计数据
  async getStats() {
    try {
      await delay()
      const users = getStorage('wanxiaotong_users', [])
      const rooms = getStorage('wanxiaotong_rooms', mockStudyRooms)
      const reservations = getStorage('wanxiaotong_reservations', [])
      const today = getToday()
      const todayReservations = reservations.filter(r => r.date === today)
      const activeReservations = reservations.filter(r => r.status === '使用中')
      const checkedIn = reservations.filter(r => ['使用中', '已完成'].includes(r.status))
      
      const checkInRate = reservations.length > 0
        ? Math.round(checkedIn.length / reservations.length * 100) + '%'
        : '0%'

      return {
        totalUsers: users.length || 1,
        totalRooms: rooms.length,
        totalSeats: rooms.reduce((sum, r) => sum + (r.totalSeats || 0), 0),
        totalReservations: reservations.length,
        todayReservations: todayReservations.length,
        activeReservations: activeReservations.length,
        checkInRate,
        blacklistedUsers: users.filter(u => u.isBlacklisted).length,
        totalPointsDistributed: users.reduce((sum, u) => sum + (u.points || 0), 0)
      }
    } catch (error) {
      console.error('Get admin stats error:', error)
      throw error
    }
  },

  // 获取用户列表
  async getUsers() {
    try {
      await delay()
      const users = getStorage('wanxiaotong_users', [])
      
      return users.map(u => ({
        id: u.id,
        name: u.name,
        studentId: u.studentId,
        phone: u.phone,
        school: u.school,
        violations: u.violations || 0,
        isBlacklisted: u.isBlacklisted || false,
        isAdmin: u.isAdmin || false,
        points: u.points || 0,
        checkIns: u.checkIns || 0,
        lastLogin: u.lastLogin || null
      }))
    } catch (error) {
      console.error('Get users error:', error)
      throw error
    }
  },

  // 获取所有预约记录
  async getReservations() {
    try {
      await delay()
      const reservations = getStorage('wanxiaotong_reservations', [])
      const users = getStorage('wanxiaotong_users', [])
      
      return reservations.map(r => {
        const user = users.find(u => u.id === r.userId)
        return {
          ...r,
          userName: user?.name || '未知用户',
          userStudentId: user?.studentId || '未知学号'
        }
      })
    } catch (error) {
      console.error('Get reservations error:', error)
      throw error
    }
  },

  // 拉黑/解禁用户
  async toggleBlacklist(userId, isBlacklisted) {
    try {
      validateParams({ userId, isBlacklisted }, ['userId', 'isBlacklisted'])
      await delay()
      
      const users = getStorage('wanxiaotong_users', [])
      const user = users.find(u => u.id === userId)
      if (!user) throw new Error('用户不存在')
      if (user.isAdmin) throw new Error('无法操作管理员账号')
      
      user.isBlacklisted = isBlacklisted
      setStorage('wanxiaotong_users', users)
      
      // 同步更新当前用户
      const currentUser = getStorage('wanxiaotong_current_user')
      if (currentUser && currentUser.id === userId) {
        currentUser.isBlacklisted = isBlacklisted
        setStorage('wanxiaotong_current_user', currentUser)
      }
      
      return { success: true, user }
    } catch (error) {
      console.error('Toggle blacklist error:', error)
      throw error
    }
  }
}

// 获取今日日期
function getToday() {
  const d = new Date()
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
}