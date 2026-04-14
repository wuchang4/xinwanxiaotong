// 皖校通 - 自习室API接口
// 负责自习室预约、座位管理、签到等操作

import { delay, getStorage, setStorage, validateParams } from './helpers'
import { mockStudyRooms } from '@/mock'

export const studyRoomAPI = {
  // 获取自习室列表
  async getList() {
    try {
      await delay()
      let rooms = getStorage('wanxiaotong_rooms')
      if (!rooms) {
        rooms = mockStudyRooms.map(r => ({ ...r }))
        setStorage('wanxiaotong_rooms', rooms)
      }
      return rooms
    } catch (error) {
      console.error('Get study rooms error:', error)
      return mockStudyRooms.map(r => ({ ...r }))
    }
  },

  // 获取自习室详情
  async getDetail(id) {
    try {
      validateParams({ id }, ['id'])
      await delay()
      const rooms = getStorage('wanxiaotong_rooms', mockStudyRooms)
      const room = rooms.find(r => r.id === id)
      if (!room) throw new Error('自习室不存在')
      return room
    } catch (error) {
      console.error('Get study room detail error:', error)
      throw error
    }
  },

  // 获取座位列表
  async getSeats(roomId) {
    try {
      validateParams({ roomId }, ['roomId'])
      await delay()
      
      const seats = []
      const totalSeats = 40
      
      for (let i = 1; i <= totalSeats; i++) {
        const rand = Math.random()
        let status = 'free'
        if (rand < 0.35) status = 'occupied'
        else if (rand < 0.4) status = 'disabled'
        seats.push({ id: i, roomId, status })
      }
      
      return seats
    } catch (error) {
      console.error('Get seats error:', error)
      throw error
    }
  },

  // 获取某日某自习室可用性
  async getAvailability(roomId, date) {
    try {
      validateParams({ roomId, date }, ['roomId', 'date'])
      await delay()
      
      return [
        { slot: '08:00-10:00', available: Math.floor(Math.random() * 20) + 5 },
        { slot: '10:00-12:00', available: Math.floor(Math.random() * 15) + 3 },
        { slot: '14:00-16:00', available: Math.floor(Math.random() * 18) + 4 },
        { slot: '16:00-18:00', available: Math.floor(Math.random() * 12) + 2 },
        { slot: '19:00-21:00', available: Math.floor(Math.random() * 10) + 1 },
      ]
    } catch (error) {
      console.error('Get availability error:', error)
      throw error
    }
  },

  // 创建预约
  async createReservation(data) {
    try {
      validateParams(data, ['roomId', 'seat', 'timeSlot'])
      await delay()
      
      const currentUser = getStorage('wanxiaotong_current_user')
      if (!currentUser) throw new Error('请先登录')
      if (currentUser.isBlacklisted) throw new Error('账号已被拉黑，无法预约')
      
      // 检查违约限制
      if (currentUser.restrictionEnd) {
        const endDate = new Date(currentUser.restrictionEnd)
        if (new Date() < endDate) {
          throw new Error(`因违约限制，${currentUser.restrictionEnd}前无法预约`)
        }
      }
      
      // 检查当日预约次数（最多3次）
      const reservations = getStorage('wanxiaotong_reservations', [])
      const today = getToday()
      const todayReservations = reservations.filter(r => 
        r.userId === currentUser.id && r.date === today
      )
      if (todayReservations.length >= 3) {
        throw new Error('每日最多可预约3次')
      }
      
      // 创建预约记录
      const reservation = {
        id: 'r_' + Date.now(),
        userId: currentUser.id,
        roomId: data.roomId,
        roomName: data.roomName || '自习室',
        seat: data.seat,
        date: data.date || getToday(),
        timeSlot: data.timeSlot,
        status: '待签到',
        createdAt: new Date().toISOString(),
        checkinAt: null,
        cancelAt: null,
      }
      
      // 保存预约
      reservations.push(reservation)
      setStorage('wanxiaotong_reservations', reservations)
      
      // 更新自习室座位数
      const rooms = getStorage('wanxiaotong_rooms', mockStudyRooms)
      const room = rooms.find(r => r.id === data.roomId)
      if (room && room.usedSeats < room.totalSeats) {
        room.usedSeats += 1
        setStorage('wanxiaotong_rooms', rooms)
      }
      
      // 更新用户预约数
      currentUser.reservations = (currentUser.reservations || 0) + 1
      setStorage('wanxiaotong_current_user', currentUser)
      
      // 同步更新用户列表
      const users = getStorage('wanxiaotong_users', [])
      const userInList = users.find(u => u.id === currentUser.id)
      if (userInList) {
        userInList.reservations = currentUser.reservations
        setStorage('wanxiaotong_users', users)
      }
      
      return reservation
    } catch (error) {
      console.error('Create reservation error:', error)
      throw error
    }
  },

  // 获取我的预约列表
  async getMyReservations() {
    try {
      await delay()
      const currentUser = getStorage('wanxiaotong_current_user')
      if (!currentUser) return []
      
      const reservations = getStorage('wanxiaotong_reservations', [])
      return reservations.filter(r => r.userId === currentUser.id)
    } catch (error) {
      console.error('Get my reservations error:', error)
      return []
    }
  },

  // 预约签到
  async checkin(reservationId) {
    try {
      validateParams({ reservationId }, ['reservationId'])
      await delay()
      
      const reservations = getStorage('wanxiaotong_reservations', [])
      const reservation = reservations.find(r => r.id === reservationId)
      if (!reservation) throw new Error('预约不存在')
      if (reservation.status !== '待签到') throw new Error('当前状态无法签到')
      
      // 更新状态为使用中
      reservation.status = '使用中'
      reservation.checkinAt = new Date().toISOString()
      setStorage('wanxiaotong_reservations', reservations)
      
      // 更新用户打卡数和积分
      const currentUser = getStorage('wanxiaotong_current_user')
      if (currentUser) {
        currentUser.checkIns = (currentUser.checkIns || 0) + 1
        currentUser.points = (currentUser.points || 0) + 10
        
        // 检查是否获得新徽章
        if (currentUser.checkIns === 10) {
          currentUser.badges = [...(currentUser.badges || []), '古建小匠·铜']
        } else if (currentUser.checkIns === 50) {
          currentUser.badges = [...(currentUser.badges || []), '古建小匠·银']
        } else if (currentUser.checkIns === 100) {
          currentUser.badges = [...(currentUser.badges || []), '古建小匠·金']
        }
        
        setStorage('wanxiaotong_current_user', currentUser)
        
        // 同步更新用户列表
        const users = getStorage('wanxiaotong_users', [])
        const userInList = users.find(u => u.id === currentUser.id)
        if (userInList) {
          userInList.checkIns = currentUser.checkIns
          userInList.points = currentUser.points
          userInList.badges = currentUser.badges
          setStorage('wanxiaotong_users', users)
        }
      }
      
      return reservation
    } catch (error) {
      console.error('Checkin error:', error)
      throw error
    }
  },

  // 取消预约
  async cancelReservation(reservationId) {
    try {
      validateParams({ reservationId }, ['reservationId'])
      await delay()
      
      const reservations = getStorage('wanxiaotong_reservations', [])
      const reservation = reservations.find(r => r.id === reservationId)
      if (!reservation) throw new Error('预约不存在')
      if (reservation.status !== '待签到') throw new Error('当前状态无法取消')
      
      // 更新状态
      reservation.status = '已取消'
      reservation.cancelAt = new Date().toISOString()
      setStorage('wanxiaotong_reservations', reservations)
      
      // 释放座位
      const rooms = getStorage('wanxiaotong_rooms', mockStudyRooms)
      const room = rooms.find(r => r.id === reservation.roomId)
      if (room && room.usedSeats > 0) {
        room.usedSeats -= 1
        setStorage('wanxiaotong_rooms', rooms)
      }
      
      return reservation
    } catch (error) {
      console.error('Cancel reservation error:', error)
      throw error
    }
  },

  // 自动分配座位
  async autoAssignSeat(data) {
    try {
      validateParams(data, ['roomId'])
      await delay()
      
      const seatNum = Math.floor(Math.random() * 40) + 1
      return {
        seat: String(seatNum),
        roomName: data.roomName || '自习室',
      }
    } catch (error) {
      console.error('Auto assign seat error:', error)
      throw error
    }
  }
}

// 导入getToday函数（避免循环依赖）
function getToday() {
  const d = new Date()
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
}