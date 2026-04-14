// 皖校通 - API工具函数
// 提供通用的工具函数供各个API模块使用

// 模拟网络延迟
export function delay(ms = 500) {
  return new Promise(resolve => setTimeout(resolve, ms))
}

// 生成随机token
export function generateToken() {
  return 'wxt_' + Math.random().toString(36).substring(2, 15) + Date.now().toString(36)
}

// 获取localStorage数据
export function getStorage(key, defaultVal = null) {
  try {
    const data = localStorage.getItem(key)
    return data ? JSON.parse(data) : defaultVal
  } catch (e) {
    console.error(`Error reading localStorage for key ${key}:`, e)
    return defaultVal
  }
}

// 设置localStorage数据
export function setStorage(key, val) {
  try {
    localStorage.setItem(key, JSON.stringify(val))
  } catch (e) {
    console.error(`Error writing localStorage for key ${key}:`, e)
  }
}

// 获取今日日期字符串
export function getToday() {
  const d = new Date()
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
}

// 验证输入参数
export function validateParams(params, requiredFields) {
  for (const field of requiredFields) {
    if (!params[field]) {
      throw new Error(`Missing required parameter: ${field}`)
    }
  }
}

// 模拟API限流
export function rateLimitCheck() {
  const lastRequestTime = getStorage('wanxiaotong_last_request_time', 0)
  const currentTime = Date.now()
  
  if (currentTime - lastRequestTime < 1000) {
    throw new Error('Too many requests, please try again later')
  }
  
  setStorage('wanxiaotong_last_request_time', currentTime)
}