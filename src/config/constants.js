// 皖校通 - 应用常量配置
// 集中管理应用中的常量、配置项、枚举值

// ============ 应用信息 ============
export const APP_CONFIG = {
  name: '皖校通',
  version: '1.0.0',
  description: '智能校园服务平台',
  author: '皖校通团队'
}

// ============ 存储键名 ============
export const STORAGE_KEYS = {
  CURRENT_USER: 'wanxiaotong_current_user',
  USERS: 'wanxiaotong_users',
  ROOMS: 'wanxiaotong_rooms',
  RESERVATIONS: 'wanxiaotong_reservations',
  CONTENTS: 'wanxiaotong_contents',
  LAST_REQUEST_TIME: 'wanxiaotong_last_request_time'
}

// ============ 预约状态 ============
export const RESERVATION_STATUS = {
  PENDING: '待签到',
  IN_PROGRESS: '使用中',
  COMPLETED: '已完成',
  CANCELLED: '已取消',
  NO_SHOW: '未签到'
}

// ============ 座位状态 ============
export const SEAT_STATUS = {
  FREE: 'free',
  OCCUPIED: 'occupied',
  DISABLED: 'disabled'
}

// ============ 内容类型 ============
export const CONTENT_TYPE = {
  ACTIVITY: 'activity',
  ANNOUNCEMENT: 'announcement',
  NEWS: 'news'
}

// ============ 内容状态 ============
export const CONTENT_STATUS = {
  DRAFT: 'draft',
  PUBLISHED: 'published'
}

// ============ 用户徽章 ============
export const USER_BADGES = {
  BRONZE: '古建小匠·铜',
  SILVER: '古建小匠·银',
  GOLD: '古建小匠·金',
  ADMIN: '系统管理员'
}

// ============ API配置 ============
export const API_CONFIG = {
  DEFAULT_DELAY: 500,
  REQUEST_TIMEOUT: 15000,
  CACHE_TTL: 300000,
  MAX_RETRIES: 2,
  RATE_LIMIT_PER_MINUTE: 30
}

// ============ 分页配置 ============
export const PAGINATION = {
  DEFAULT_PAGE_SIZE: 20,
  MAX_PAGE_SIZE: 100
}

// ============ 文件上传限制 ============
export const UPLOAD_LIMITS = {
  AVATAR_MAX_SIZE: 2 * 1024 * 1024, // 2MB
  AVATAR_ALLOWED_TYPES: ['image/jpeg', 'image/png', 'image/gif'],
  IMAGE_MAX_SIZE: 5 * 1024 * 1024, // 5MB
  IMAGE_ALLOWED_TYPES: ['image/jpeg', 'image/png', 'image/gif', 'image/webp']
}

// ============ 时间段配置 ============
export const TIME_SLOTS = [
  '08:00-10:00',
  '10:00-12:00',
  '14:00-16:00',
  '16:00-18:00',
  '19:00-21:00'
]

// ============ 主题颜色 ============
export const THEME_COLORS = {
  PRIMARY: '#C89B3C',
  SECONDARY: '#5B7B7A',
  SUCCESS: '#5B7B7A',
  WARNING: '#B85C38',
  DANGER: '#D4764E',
  INFO: '#6B8FA0',
  TEXT_PRIMARY: '#3D3229',
  TEXT_SECONDARY: '#9B8E7E',
  BACKGROUND: '#F7F3EE',
  WHITE: '#FFFFFF'
}

// ============ 路由路径 ============
export const ROUTE_PATHS = {
  HOME: '/',
  LOGIN: '/login',
  REGISTER: '/register',
  SERVICES: '/services',
  SOCIAL: '/social',
  PROFILE: '/profile',
  SCHEDULE: '/schedule',
  STUDY_ROOMS: '/study-rooms',
  SEAT_MAP: '/seat-map',
  CAMPUS_MAP: '/campus-map',
  CANTEEN: '/canteen',
  AI_KNOWLEDGE: '/ai-knowledge',
  FITNESS: '/fitness',
  FITNESS_PLAN: '/fitness-plan',
  LOST_FOUND: '/lost-found',
  REPAIR: '/repair',
  SECOND_HAND: '/second-hand',
  STUDY_PARTNER: '/study-partner',
  GPA_CALCULATOR: '/gpa-calculator',
  MY_RESERVATIONS: '/my-reservations',
  PROFILE_EDIT: '/profile-edit',
  ACTIVITY: '/activity',
  ANNOUNCEMENT: '/announcement',
  AI_RECOMMEND: '/ai-recommend',
  RENTAL: '/rental',
  ADMIN_DASHBOARD: '/admin-dashboard',
  FLOOR_PLAN: '/floor-plan'
}