// 皖校通 - 验证工具函数
// 提供表单验证、数据校验等功能

/**
 * 验证手机号
 * @param {string} phone - 手机号
 * @returns {boolean} 是否有效
 */
export function isValidPhone(phone) {
  return /^1[3-9]\d{9}$/.test(phone)
}

/**
 * 验证学号
 * @param {string} studentId - 学号
 * @returns {boolean} 是否有效
 */
export function isValidStudentId(studentId) {
  // 学号为5-20位字母或数字组合（管理员学号除外）
  if (['admin', 'emergency-admin'].includes(studentId)) return true
  return /^[a-zA-Z0-9]{5,20}$/.test(studentId)
}

/**
 * 验证密码强度
 * @param {string} password - 密码
 * @returns {object} 验证结果：{ valid, strength, message }
 */
export function validatePassword(password) {
  if (!password || password.length < 6) {
    return {
      valid: false,
      strength: 'weak',
      message: '密码长度至少6位'
    }
  }
  
  let score = 0
  
  // 长度检查
  if (password.length >= 8) score++
  if (password.length >= 12) score++
  
  // 复杂度检查
  if (/[a-z]/.test(password)) score++
  if (/[A-Z]/.test(password)) score++
  if (/\d/.test(password)) score++
  if (/[^a-zA-Z\d]/.test(password)) score++
  
  let strength = 'weak'
  let message = '密码强度：弱'
  
  if (score >= 5) {
    strength = 'strong'
    message = '密码强度：强'
  } else if (score >= 3) {
    strength = 'medium'
    message = '密码强度：中'
  }
  
  return {
    valid: true,
    strength,
    message
  }
}

/**
 * 验证邮箱
 * @param {string} email - 邮箱地址
 * @returns {boolean} 是否有效
 */
export function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
}

/**
 * 验证URL
 * @param {string} url - URL地址
 * @returns {boolean} 是否有效
 */
export function isValidUrl(url) {
  try {
    new URL(url)
    return true
  } catch {
    return false
  }
}

/**
 * 检查是否为空值
 * @param {*} value - 要检查的值
 * @returns {boolean} 是否为空
 */
export function isEmpty(value) {
  if (value === null || value === undefined) return true
  if (typeof value === 'string') return value.trim() === ''
  if (Array.isArray(value)) return value.length === 0
  if (typeof value === 'object') return Object.keys(value).length === 0
  return false
}

/**
 * 验证对象中的必填字段
 * @param {object} data - 数据对象
 * @param {string[]} requiredFields - 必填字段列表
 * @returns {object} 验证结果：{ valid, missingFields, message }
 */
export function validateRequired(data, requiredFields) {
  const missingFields = requiredFields.filter(field => isEmpty(data[field]))
  
  return {
    valid: missingFields.length === 0,
    missingFields,
    message: missingFields.length > 0 
      ? `缺少必填字段：${missingFields.join('、')}`
      : ''
  }
}