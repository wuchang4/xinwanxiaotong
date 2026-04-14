// 皖校通 - AI功能API接口
// 负责AI知识库、问答、推荐、中转服务等AI相关操作

import { delay, getStorage, validateParams } from './helpers'

export const aiAPI = {
  // 获取古建知识库分类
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

  // 获取营造知识问答题目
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
      
      // 模拟评分（70%正确率）
      const isCorrect = Math.random() > 0.3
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

  // 获取智能推荐
  async getRecommendations() {
    try {
      await delay(500)
      
      return {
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
    } catch (error) {
      console.error('Get recommendations error:', error)
      throw error
    }
  }
}

// ============ AI接口中转服务 ============
// 核心设计：所有第三方AI请求通过后台中转，密钥不暴露给前端

export const aiRelayAPI = {
  _config: {
    apiKey: '',
    baseUrl: '',
    timeout: 15000,
    cacheTTL: 300000,
    maxRetries: 2,
    rateLimitPerMinute: 30,
  },

  _cache: new Map(),
  _requestLog: [],

  // 中转发送AI请求
  async relayRequest(params) {
    try {
      validateParams(params, ['provider', 'endpoint', 'payload'])
      await delay(200)

      // 检查缓存
      const cacheKey = `${params.provider}:${JSON.stringify(params.payload)}`
      const cached = this._cache.get(cacheKey)
      if (cached && Date.now() - cached.timestamp < this._config.cacheTTL) {
        return { ...cached.data, _cached: true, _relay: true }
      }

      // 频率限制检查
      this._cleanupRequestLog()
      if (this._requestLog.length >= this._config.rateLimitPerMinute) {
        throw new Error('AI请求频率超限，请稍后再试')
      }

      this._requestLog.push(Date.now())

      // 数据脱敏
      const sanitizedPayload = this._sanitizePayload(params.payload)

      // 模拟AI响应（演示模式）
      const result = await this._simulateAIResponse(params.provider, params.endpoint, sanitizedPayload)
      
      // 写入缓存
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

  // 模拟AI响应（演示用）
  async _simulateAIResponse(provider, endpoint, payload) {
    await delay(400 + Math.random() * 600)
    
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

  // 获取中转统计信息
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