// 皖校通 - 内容管理API接口
// 负责活动、公告、古建资讯等内容管理操作

import { delay, getStorage, setStorage, validateParams } from './helpers'

export const contentAPI = {
  // 获取内容列表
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
        type: data.type,
        status: data.status || 'published',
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