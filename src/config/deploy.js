// 皖校通 - 部署配置文件
// 根据部署环境自动切换配置

// 部署目标配置
const deployConfig = {
  // 本地开发环境
  local: {
    baseUrl: '/',
    apiBaseUrl: '',
    isCloud: false
  },
  // 云端生产环境
  cloud: {
    baseUrl: 'http://152.136.98.12/',
    apiBaseUrl: 'http://152.136.98.12/api',
    isCloud: true
  }
}

// 当前部署环境（通过构建时变量设置）
const currentEnv = import.meta.env.VITE_DEPLOY_ENV || 'local'

// 导出配置
export const config = {
  ...deployConfig[currentEnv],
  // 应用信息
  appName: '皖校通',
  version: '1.0.0',
  // 云端IP配置
  cloudIp: '152.136.98.12',
  cloudPort: 80,
  // 获取完整的云端访问地址
  getCloudUrl: function(path = '') {
    return `http://${this.cloudIp}${path}`
  }
}

export default config
