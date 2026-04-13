// 皖校通 - API 单元测试
// 测试核心API功能和错误处理

import { authAPI, studyRoomAPI, userAPI, adminAPI, aiAPI } from '@/utils/api'

// 模拟localStorage
const mockLocalStorage = {
  store: {},
  getItem(key) {
    return this.store[key] || null
  },
  setItem(key, value) {
    this.store[key] = value
  },
  removeItem(key) {
    delete this.store[key]
  },
  clear() {
    this.store = {}
  }
}

// 替换localStorage
Object.defineProperty(window, 'localStorage', {
  value: mockLocalStorage
})

// 测试套件
describe('API Tests', () => {
  beforeEach(() => {
    // 清理localStorage
    mockLocalStorage.clear()
    // 初始化默认数据
    const users = [
      {
        id: 'u_test',
        phone: '13811111111',
        studentId: '2024010001',
        name: '测试用户',
        password: '123456',
        isAdmin: false
      }
    ]
    mockLocalStorage.setItem('wanxiaotong_users', JSON.stringify(users))
  })

  // 认证API测试
  describe('authAPI', () => {
    test('should register a new user successfully', async () => {
      const result = await authAPI.register('13822222222', '2024010002', '新用户', '123456')
      expect(result.user).toBeDefined()
      expect(result.token).toBeDefined()
      expect(result.user.name).toBe('新用户')
    })

    test('should throw error for existing phone', async () => {
      await expect(authAPI.register('13811111111', '2024010002', '重复用户', '123456')).rejects.toThrow('该手机号已注册')
    })

    test('should throw error for invalid phone format', async () => {
      await expect(authAPI.register('1234567890', '2024010003', '无效手机', '123456')).rejects.toThrow('手机号格式不正确')
    })

    test('should login successfully', async () => {
      const result = await authAPI.login('13811111111', '2024010001')
      expect(result.user).toBeDefined()
      expect(result.token).toBeDefined()
    })

    test('should throw error for invalid credentials', async () => {
      await expect(authAPI.login('13899999999', '9999999999')).rejects.toThrow('手机号或学号错误')
    })
  })

  // 自习室API测试
  describe('studyRoomAPI', () => {
    test('should get study rooms list', async () => {
      const rooms = await studyRoomAPI.getList()
      expect(Array.isArray(rooms)).toBe(true)
    })

    test('should get seats for room', async () => {
      const seats = await studyRoomAPI.getSeats('room1')
      expect(Array.isArray(seats)).toBe(true)
      expect(seats.length).toBeGreaterThan(0)
    })

    test('should get availability for room', async () => {
      const availability = await studyRoomAPI.getAvailability('room1', '2024-01-01')
      expect(Array.isArray(availability)).toBe(true)
      expect(availability.length).toBeGreaterThan(0)
    })
  })

  // 用户API测试
  describe('userAPI', () => {
    test('should get user profile', async () => {
      // 先登录
      await authAPI.login('13811111111', '2024010001')
      const profile = await userAPI.getProfile()
      expect(profile).toBeDefined()
      expect(profile.name).toBe('测试用户')
    })

    test('should update user profile', async () => {
      // 先登录
      await authAPI.login('13811111111', '2024010001')
      const updated = await userAPI.updateProfile({ name: '更新用户' })
      expect(updated.name).toBe('更新用户')
    })
  })

  // 管理员API测试
  describe('adminAPI', () => {
    test('should get admin stats', async () => {
      const stats = await adminAPI.getStats()
      expect(stats.totalUsers).toBeGreaterThan(0)
    })

    test('should get users list', async () => {
      const users = await adminAPI.getUsers()
      expect(Array.isArray(users)).toBe(true)
    })
  })

  // AI助手API测试
  describe('aiAPI', () => {
    test('should get knowledge base', async () => {
      const knowledge = await aiAPI.getKnowledgeBase()
      expect(knowledge.categories).toBeDefined()
      expect(Array.isArray(knowledge.categories)).toBe(true)
    })

    test('should get quiz questions', async () => {
      const questions = await aiAPI.getQuizQuestions(3)
      expect(Array.isArray(questions)).toBe(true)
      expect(questions.length).toBe(3)
    })

    test('should submit quiz answer', async () => {
      const result = await aiAPI.submitQuizAnswer('q1', 0)
      expect(result.isCorrect).toBeDefined()
      expect(result.points).toBeDefined()
    })

    test('should get recommendations', async () => {
      const recommendations = await aiAPI.getRecommendations()
      expect(recommendations.buildings).toBeDefined()
      expect(recommendations.study).toBeDefined()
      expect(recommendations.life).toBeDefined()
      expect(recommendations.social).toBeDefined()
    })
  })

  // 错误处理测试
  describe('Error Handling', () => {
    test('should handle localStorage errors gracefully', async () => {
      // 模拟localStorage错误
      const originalGetItem = mockLocalStorage.getItem
      mockLocalStorage.getItem = () => {
        throw new Error('localStorage error')
      }

      // 应该优雅处理错误并返回默认值
      const rooms = await studyRoomAPI.getList()
      expect(Array.isArray(rooms)).toBe(true)

      // 恢复正常
      mockLocalStorage.getItem = originalGetItem
    })

    test('should handle API rate limit', async () => {
      // 连续调用多次触发限流
      await authAPI.login('13811111111', '2024010001')
      // 第二次调用应该触发限流
      await expect(authAPI.login('13811111111', '2024010001')).rejects.toThrow('Too many requests')
    })
  })
})
