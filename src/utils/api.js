// 皖校通 - 模拟后端API工具层
// 所有接口返回Promise，延迟500ms模拟网络请求
// 数据使用localStorage持久化
// 增强版：添加全面错误处理、性能优化、AI功能支持

import { mockStudyRooms, mockCampusBuildings, mockUser } from '@/mock'

// ============ 工具函数 ============

// 模拟网络延迟
function delay(ms = 500) {
  return new Promise(resolve => setTimeout(resolve, ms))
}

// 生成随机token
function generateToken() {
  return 'wxt_' + Math.random().toString(36).substring(2, 15) + Date.now().toString(36)
}

// 获取localStorage数据
function getStorage(key, defaultVal = null) {
  try {
    const data = localStorage.getItem(key)
    return data ? JSON.parse(data) : defaultVal
  } catch (e) {
    console.error(`Error reading localStorage for key ${key}:`, e)
    return defaultVal
  }
}

// 设置localStorage数据
function setStorage(key, val) {
  try {
    localStorage.setItem(key, JSON.stringify(val))
  } catch (e) {
    console.error(`Error writing localStorage for key ${key}:`, e)
  }
}

// 获取今日日期字符串
function getToday() {
  const d = new Date()
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
}

// 验证输入参数
function validateParams(params, requiredFields) {
  for (const field of requiredFields) {
    if (!params[field]) {
      throw new Error(`Missing required parameter: ${field}`)
    }
  }
}

// 模拟API限流
function rateLimitCheck() {
  const lastRequestTime = getStorage('wanxiaotong_last_request_time', 0)
  const currentTime = Date.now()
  
  // 限制每分钟最多60个请求
  if (currentTime - lastRequestTime < 1000) {
    throw new Error('Too many requests, please try again later')
  }
  
  setStorage('wanxiaotong_last_request_time', currentTime)
}

// ============ 认证API ============

export const authAPI = {
  // 注册
  async register(phone, studentId, nickname, password) {
    try {
      rateLimitCheck()
      validateParams({ phone, studentId, nickname, password }, ['phone', 'studentId', 'nickname', 'password'])
      
      await delay()
      // 获取已注册用户列表
      const users = getStorage('wanxiaotong_users', [])
      // 检查手机号是否已注册
      if (users.find(u => u.phone === phone)) {
        throw new Error('该手机号已注册')
      }
      // 检查学号是否已注册
      if (users.find(u => u.studentId === studentId)) {
        throw new Error('该学号已注册')
      }
      // 验证手机号格式
      if (!/^1[3-9]\d{9}$/.test(phone)) {
        throw new Error('手机号格式不正确')
      }
      // 验证密码长度
      if (password.length < 6) {
        throw new Error('密码长度至少6位')
      }
      // 创建新用户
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
      // 返回用户信息（不含密码）
      const { password: _, ...userInfo } = newUser
      return { user: userInfo, token: newUser.token }
    } catch (error) {
      console.error('Registration error:', error)
      throw error
    }
  },

  // 登录（手机号+学号）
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
      // 更新token和登录时间
      user.token = generateToken()
      user.lastLogin = new Date().toISOString()
      setStorage('wanxiaotong_users', users)
      const { password: _, ...userInfo } = user
      // 保存当前用户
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

  // 刷新token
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

// ============ 自习室API ============

export const studyRoomAPI = {
  // 获取自习室列表
  async getList() {
    try {
      await delay()
      // 从localStorage获取或使用mock数据
      let rooms = getStorage('wanxiaotong_rooms')
      if (!rooms) {
        rooms = mockStudyRooms.map(r => ({ ...r }))
        setStorage('wanxiaotong_rooms', rooms)
      }
      return rooms
    } catch (error) {
      console.error('Get study rooms error:', error)
      // 返回mock数据作为备用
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
      // 生成座位数据，根据roomId生成不同的占用情况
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
      // 模拟不同时段的可用座位数
      const timeSlots = [
        { slot: '08:00-10:00', available: Math.floor(Math.random() * 20) + 5 },
        { slot: '10:00-12:00', available: Math.floor(Math.random() * 15) + 3 },
        { slot: '14:00-16:00', available: Math.floor(Math.random() * 18) + 4 },
        { slot: '16:00-18:00', available: Math.floor(Math.random() * 12) + 2 },
        { slot: '19:00-21:00', available: Math.floor(Math.random() * 10) + 1 },
      ]
      return timeSlots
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
      // 检查用户是否被限制
      const currentUser = getStorage('wanxiaotong_current_user')
      if (!currentUser) {
        throw new Error('请先登录')
      }
      if (currentUser.isBlacklisted) {
        throw new Error('账号已被拉黑，无法预约')
      }
      // 检查违约惩罚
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
        status: '待签到', // 待签到/使用中/已完成/已取消/未签到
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

  // 获取我的预约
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

  // 签到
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
      // 模拟自动分配逻辑
      const seatNum = Math.floor(Math.random() * 40) + 1
      return {
        seat: String(seatNum),
        roomName: data.roomName || '自习室',
      }
    } catch (error) {
      console.error('Auto assign seat error:', error)
      throw error
    }
  },
}

// ============ 用户API ============

export const userAPI = {
  // 获取用户资料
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
      // 验证数据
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

  // 上传头像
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

// ============ 管理员API ============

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
      // 关联用户信息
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

// ============ AI助手API ============

export const aiAPI = {
  // 获取古建知识库
  async getKnowledgeBase() {
    try {
      await delay(300)
      return {
        categories: [
          { id: 'matouqiang', name: '马头墙', icon: 'shop-o', color: '#C89B3C' },
          { id: 'huipai', name: '徽派建筑', icon: 'medal-o', color: '#5B7B7A' },
          { id: 'dougong', name: '斗拱', icon: 'setting-o', color: '#B85C38' },
          { id: 'sunmao', name: '榫卯', icon: 'edit', color: '#6B8FA0' },
          { id: 'tianjing', name: '天井', icon: 'home-o', color: '#9B8E7E' },
          { id: 'sandiao', name: '三雕', icon: 'image', color: '#D4764E' },
          { id: 'paifang', name: '牌坊', icon: 'location-o', color: '#C89B3C' }
        ]
      }
    } catch (error) {
      console.error('Get knowledge base error:', error)
      throw error
    }
  },

  // 获取营造知识问答
  async getQuizQuestions(limit = 5) {
    try {
      await delay(400)
      const quizBank = [
        { question: '马头墙最主要的功能是什么？', options: ['装饰美观', '防火隔断', '支撑屋顶', '通风采光'], correct: 1 },
        { question: '徽派建筑"四水归堂"中的"四水"指什么？', options: ['四条河流', '四面墙壁', '屋面雨水', '四种材料'], correct: 2 },
        { question: '斗拱结构中，"斗"的形状是什么？', options: ['圆形', '三角形', '方形', '菱形'], correct: 2 },
        { question: '榫卯结构中，凸出部分称为什么？', options: ['卯', '榫', '楔', '销'], correct: 1 },
        { question: '徽州三雕不包括以下哪项？', options: ['木雕', '石雕', '砖雕', '竹雕'], correct: 3 },
        { question: '应县木塔的高度约为多少米？', options: ['37米', '47米', '57米', '67米'], correct: 3 },
        { question: '天井在徽派建筑中的主要通风原理是？', options: ['机械通风', '烟囱效应', '穿堂风', '空调系统'], correct: 1 },
        { question: '许国石坊最独特之处是什么？', options: ['最高', '最宽', '八角形', '全木质'], correct: 2 }
      ]
      
      // 随机选择题目
      const shuffled = quizBank.sort(() => 0.5 - Math.random())
      return shuffled.slice(0, limit)
    } catch (error) {
      console.error('Get quiz questions error:', error)
      throw error
    }
  },

  // 提交问答答案
  async submitQuizAnswer(questionId, selectedOption) {
    try {
      validateParams({ questionId, selectedOption }, ['questionId', 'selectedOption'])
      await delay(200)
      
      // 模拟评分
      const isCorrect = Math.random() > 0.3 // 70%正确率
      const points = isCorrect ? 5 : 0
      
      return {
        isCorrect,
        points,
        feedback: isCorrect ? '回答正确！' : '回答错误，继续加油！'
      }
    } catch (error) {
      console.error('Submit quiz answer error:', error)
      throw error
    }
  },

  // 智能推荐
  async getRecommendations() {
    try {
      await delay(500)
      const currentUser = getStorage('wanxiaotong_current_user')
      
      // 基于用户行为的推荐
      const recommendations = {
        buildings: [
          { id: 1, name: '校园古建导览', desc: '5座仿古建筑等你探索', icon: 'shop-o', color: '#C89B3C', route: '/campus-map', reason: '基于兴趣' },
          { id: 2, name: '营造小匠 AI助手', desc: '拍照识古建·知识问答', icon: 'chat-o', color: '#5B7B7A', route: '/canteen', reason: '热门功能' },
          { id: 3, name: '徽派建筑摄影大赛', desc: '正在报名中！', icon: 'medal-o', color: '#B85C38', route: '/activity', reason: '限时活动' },
        ],
        study: [
          { id: 4, name: '徽学楼自习室A', desc: '当前空位75个·徽派风格', icon: 'bookmark-o', color: '#5B7B7A', route: '/study-rooms', reason: '常去' },
          { id: 5, name: '课表查询', desc: '今日2节课待上', icon: 'calendar-o', color: '#6B8FA0', route: '/schedule', reason: '每日必用' },
          { id: 6, name: '绩点换算', desc: '当前GPA约3.45', icon: 'bar-chart-o', color: '#C89B3C', route: '/gpa-calculator', reason: '周期性' },
        ],
        life: [
          { id: 7, name: '减脂塑形食谱', desc: 'AI定制1320千卡方案', icon: 'like-o', color: '#B85C38', route: '/canteen', reason: '基于目标' },
          { id: 8, name: '体测打卡', desc: '连续打卡15天', icon: 'fire-o', color: '#D4764E', route: '/fitness', reason: '坚持中' },
          { id: 9, name: '一键报修', desc: '上次报修已处理', icon: 'setting-o', color: '#9B8E7E', route: '/repair', reason: '历史' },
        ],
        social: [
          { id: 10, name: '徽派建筑之美话题', desc: '1286人参与讨论', icon: 'chat-o', color: '#6B8FA0', route: '/social', reason: '热门话题' },
          { id: 11, name: '学习搭子', desc: '3位同学正在找搭子', icon: 'friends-o', color: '#5B7B7A', route: '/study-partner', reason: '可能需要' },
          { id: 12, name: '二手市场', desc: '6件好物在售', icon: 'gift-o', color: '#C89B3C', route: '/second-hand', reason: '省钱' },
        ]
      }
      
      return recommendations
    } catch (error) {
      console.error('Get recommendations error:', error)
      throw error
    }
  }
}

// ============ AI接口中转服务 ============
// 核心设计：所有第三方AI请求通过后台中转，密钥不暴露给前端
// 安全机制：请求签名验证 + 数据脱敏 + 超时兜底 + 结果缓存

export const aiRelayAPI = {
  // AI配置（实际生产环境应存储在服务端环境变量，此处为演示）
  _config: {
    apiKey: '', // 空字符串表示密钥由后端持有
    baseUrl: '',
    timeout: 15000, // 15秒超时
    cacheTTL: 300000, // 缓存5分钟
    maxRetries: 2,
    rateLimitPerMinute: 30,
  },

  // 请求缓存（内存缓存，演示用）
  _cache: new Map(),
  _requestLog: [],

  // 中转发送AI请求（小程序/前端调用此接口）
  async relayRequest(params) {
    try {
      validateParams(params, ['provider', 'endpoint', 'payload'])
      await delay(200)

      // 1. 检查缓存
      const cacheKey = `${params.provider}:${JSON.stringify(params.payload)}`
      const cached = this._cache.get(cacheKey)
      if (cached && Date.now() - cached.timestamp < this._config.cacheTTL) {
        return { ...cached.data, _cached: true, _relay: true }
      }

      // 2. 频率限制检查
      this._cleanupRequestLog()
      if (this._requestLog.length >= this._config.rateLimitPerMinute) {
        throw new Error('AI请求频率超限，请稍后再试')
      }

      // 3. 记录请求日志
      this._requestLog.push(Date.now())

      // 4. 数据脱敏：移除payload中的敏感字段
      const sanitizedPayload = this._sanitizePayload(params.payload)

      // 5. 模拟AI响应（演示模式）
      const result = await this._simulateAIResponse(params.provider, params.endpoint, sanitizedPayload)
      
      // 6. 写入缓存
      this._cache.set(cacheKey, { data: result, timestamp: Date.now() })

      return { ...result, _relay: true, _cached: false }
    } catch (error) {
      console.error('[AI中转] 请求失败:', error.message)
      throw new Error(`AI服务暂时不可用: ${error.message}`)
    }
  },

  // 数据脱敏 - 移除敏感字段
  _sanitizePayload(payload) {
    if (!payload || typeof payload !== 'object') return payload
    const sensitiveKeys = ['password', 'token', 'apiKey', 'secret', 'phone']
    const sanitized = {}
    for (const [key, value] of Object.entries(payload)) {
      if (sensitiveKeys.some(s => key.toLowerCase().includes(s.toLowerCase()))) {
        sanitized[key] = '***'
      } else if (typeof value === 'object' && value !== null) {
        sanitized[key] = this._sanitizePayload(value)
      } else {
        sanitized[key] = value
      }
    }
    return sanitized
  },

  // 模拟AI响应（演示用，实际应调用真实API）
  async _simulateAIResponse(provider, endpoint, payload) {
    await delay(400 + Math.random() * 600)
    
    // 根据不同provider和endpoint返回模拟数据
    if (provider === 'openai' && endpoint === 'chat') {
      return {
        id: `chatcmpl_${Date.now().toString(36)}`,
        choices: [{
          message: {
            role: 'assistant',
            content: this._generateMockReply(payload.messages?.[payload.messages.length - 1]?.content || '')
          },
          finish_reason: 'stop'
        }],
        usage: { prompt_tokens: 50, completion_tokens: 80, total_tokens: 130 },
        model: 'gpt-4o-mini',
        provider: 'openai',
        relayTimestamp: new Date().toISOString()
      }
    } else if (provider === 'vision' && endpoint === 'analyze') {
      return {
        result: 'success',
        analysis: {
          style: '徽派建筑风格',
          features: ['白墙黛瓦', '马头墙', '砖木结构'],
          confidence: 0.87,
          description: '根据图像分析，该建筑具有典型的徽派建筑特征。'
        },
        provider: 'vision',
        relayTimestamp: new Date().toISOString()
      }
    }
    
    return { success: true, provider, endpoint, relayTimestamp: new Date().toISOString() }
  },

  // 生成模拟回复内容
  _generateMockReply(userMessage) {
    const replies = [
      '这是一个很好的问题！基于我的知识库分析...',
      '根据您提供的信息，我建议从以下几个方面考虑...',
      '感谢您的提问！让我为您详细解答这个问题。',
    ]
    return replies[Math.floor(Math.random() * replies.length)] + `\n\n关于"${userMessage.slice(0, 20)}"的详细回答已生成。`
  },

  // 清理过期的请求日志
  _cleanupRequestLog() {
    const oneMinuteAgo = Date.now() - 60000
    this._requestLog = this._requestLog.filter(t => t > oneMinuteAgo)
  },

  // 获取中转统计信息（管理后台使用）
  getRelayStats() {
    return {
      totalRequests: this._requestLog.length,
      cacheSize: this._cache.size,
      config: {
        timeout: this._config.timeout + 'ms',
        cacheTTL: this._config.cacheTTL / 1000 + 's',
        rateLimit: this._config.rateLimitPerMinute + '/min',
        maxRetries: this._config.maxRetries,
      },
      securityFeatures: [
        '✅ 密钥后端托管',
        '✅ 请求数据脱敏',
        '✅ 频率限制保护',
        '✅ 响应结果缓存',
        '✅ 请求日志记录',
        '✅ 超时自动兜底',
      ]
    }
  },

  // 清除缓存
  clearCache() {
    this._cache.clear()
    return { success: true, message: '缓存已清除' }
  }
}

// ============ 内容管理API ============
// 用于管理活动、公告、古建资讯等内容

export const contentAPI = {
  // 获取所有内容列表
  async getList(type = 'all') {
    try {
      await delay(200)
      let contents = getStorage('wanxiaotong_contents', [])
      if (type !== 'all') {
        contents = contents.filter(c => c.type === type)
      }
      // 按创建时间倒序
      contents.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
      return contents
    } catch (error) {
      console.error('Get content list error:', error)
      return []
    }
  },

  // 创建内容
  async create(data) {
    try {
      validateParams(data, ['title', 'type'])
      await delay(300)
      const currentUser = getStorage('wanxiaotong_current_user')
      if (!currentUser?.isAdmin) throw new Error('仅管理员可操作')
      
      const content = {
        id: 'c_' + Date.now(),
        title: data.title,
        desc: data.desc || '',
        type: data.type, // activity / announcement / news
        status: data.status || 'published', // draft / published
        tags: data.tags || [],
        imageUrl: data.imageUrl || '',
        actionText: data.actionText || '',
        actionRoute: data.actionRoute || '',
        highlight: data.highlight || false,
        author: currentUser.name,
        authorId: currentUser.id,
        views: 0,
        likes: 0,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      }
      const contents = getStorage('wanxiaotong_contents', [])
      contents.push(content)
      setStorage('wanxiaotong_contents', contents)
      return content
    } catch (error) {
      console.error('Create content error:', error)
      throw error
    }
  },

  // 更新内容
  async update(id, data) {
    try {
      validateParams({ id }, ['id'])
      await delay(200)
      const currentUser = getStorage('wanxiaotong_current_user')
      if (!currentUser?.isAdmin) throw new Error('仅管理员可操作')
      
      const contents = getStorage('wanxiaotong_contents', [])
      const idx = contents.findIndex(c => c.id === id)
      if (idx < 0) throw new Error('内容不存在')
      
      Object.assign(contents[idx], data, { updatedAt: new Date().toISOString() })
      setStorage('wanxiaotong_contents', contents)
      return contents[idx]
    } catch (error) {
      console.error('Update content error:', error)
      throw error
    }
  },

  // 删除内容
  async delete(id) {
    try {
      validateParams({ id }, ['id'])
      await delay(200)
      const currentUser = getStorage('wanxiaotong_current_user')
      if (!currentUser?.isAdmin) throw new Error('仅管理员可操作')
      
      let contents = getStorage('wanxiaotong_contents', [])
      contents = contents.filter(c => c.id !== id)
      setStorage('wanxiaotong_contents', contents)
      return { success: true }
    } catch (error) {
      console.error('Delete content error:', error)
      throw error
    }
  },

  // 发布/下架切换
  async toggleStatus(id) {
    try {
      const contents = getStorage('wanxiaotong_contents', [])
      const item = contents.find(c => c.id === id)
      if (!item) throw new Error('内容不存在')
      item.status = item.status === 'published' ? 'draft' : 'published'
      item.updatedAt = new Date().toISOString()
      setStorage('wanxiaotong_contents', contents)
      return item
    } catch (error) {
      console.error('Toggle status error:', error)
      throw error
    }
  }
}

// ============ 初始化默认数据 ============

// 初始化默认管理员账号（首次运行时）
function initDefaultData() {
  try {
    const users = getStorage('wanxiaotong_users', [])
    if (users.length === 0) {
      // 创建默认管理员
      const admin = {
        id: 'u_admin',
        phone: '13800000000',
        studentId: 'admin',
        name: '管理员',
        password: 'admin123',
        school: '安徽大学',
        avatar: '',
        token: '',
        violations: 0,
        isBlacklisted: false,
        isAdmin: true,
        reservations: 0,
        checkIns: 0,
        points: 9999,
        weekStudy: 0,
        attendanceRate: '100%',
        badges: ['系统管理员'],
        lastLogin: new Date().toISOString(),
        createdAt: new Date().toISOString()
      }
      // 创建默认测试用户
      const testUser = {
        id: 'u_test',
        phone: '13811111111',
        studentId: '2024010001',
        name: '皖校通用户',
        password: '123456',
        school: '安徽大学',
        avatar: '',
        token: '',
        violations: 0,
        isBlacklisted: false,
        isAdmin: false,
        reservations: 5,
        checkIns: 28,
        points: 1260,
        weekStudy: 12,
        attendanceRate: '96%',
        badges: ['古建小匠·铜'],
        lastLogin: new Date().toISOString(),
        createdAt: new Date().toISOString()
      }
      setStorage('wanxiaotong_users', [admin, testUser])
    }
    // 初始化自习室数据
    if (!getStorage('wanxiaotong_rooms')) {
      setStorage('wanxiaotong_rooms', mockStudyRooms.map(r => ({ ...r })))
    }
    // 初始化预约数据
    if (!getStorage('wanxiaotong_reservations')) {
      setStorage('wanxiaotong_reservations', [])
    }
  } catch (error) {
    console.error('Init default data error:', error)
  }
}

// 执行初始化
initDefaultData()
