// 皖校通 - API接口层入口
// 统一导出所有API模块，提供统一的访问入口

export { authAPI } from './auth'
export { userAPI } from './user'
export { studyRoomAPI } from './studyRoom'
export { adminAPI } from './admin'
export { aiAPI, aiRelayAPI } from './ai'
export { contentAPI } from './content'

// 初始化默认数据（首次运行时）
import { getStorage, setStorage } from './helpers'
import { mockStudyRooms, mockUser } from '@/mock'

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