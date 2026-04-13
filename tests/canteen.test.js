// 皖校通 - 营造小匠 AI助手 单元测试
// 测试AI助手的核心功能和错误处理

import { mount } from '@vue/test-utils'
import { createPinia, setActivePinia } from 'pinia'
import Canteen from '@/views/Canteen.vue'
import { useAuthStore } from '@/stores/auth'

// 模拟Vant组件
vi.mock('vant', () => ({
  showToast: vi.fn(),
  Toast: {
    show: vi.fn()
  },
  vanIcon: {}
}))

// 模拟AI API
vi.mock('@/utils/api', () => ({
  aiAPI: {
    getKnowledgeBase: vi.fn().mockResolvedValue({
      categories: [
        { id: 'matouqiang', name: '马头墙', icon: 'shop-o', color: '#C89B3C' }
      ]
    }),
    getQuizQuestions: vi.fn().mockResolvedValue([
      {
        question: '测试问题',
        options: ['选项1', '选项2', '选项3', '选项4'],
        correct: 0
      }
    ]),
    submitQuizAnswer: vi.fn().mockResolvedValue({
      isCorrect: true,
      points: 5,
      feedback: '回答正确！'
    }),
    getRecommendations: vi.fn().mockResolvedValue({
      buildings: [],
      study: [],
      life: [],
      social: []
    })
  }
}))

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

Object.defineProperty(window, 'localStorage', {
  value: mockLocalStorage
})

describe('Canteen (AI Assistant) Component', () => {
  beforeEach(() => {
    // 初始化Pinia
    const pinia = createPinia()
    setActivePinia(pinia)
    
    // 设置认证状态
    const authStore = useAuthStore()
    authStore.user = {
      id: 'u_test',
      name: '测试用户',
      phone: '13811111111',
      studentId: '2024010001'
    }
    
    // 清理localStorage
    mockLocalStorage.clear()
  })

  test('should render welcome message when no messages', () => {
    const wrapper = mount(Canteen)
    expect(wrapper.find('.ai-assistant__welcome').exists()).toBe(true)
    expect(wrapper.find('.ai-assistant__welcome-title').text()).toBe('你好，我是营造小匠')
  })

  test('should send message when input is submitted', async () => {
    const wrapper = mount(Canteen)
    const input = wrapper.find('.ai-assistant__input')
    const sendButton = wrapper.find('.van-button:last-child')
    
    await input.setValue('马头墙有什么特点？')
    await sendButton.trigger('click')
    
    // 应该添加用户消息
    expect(wrapper.findAll('.ai-assistant__msg').length).toBeGreaterThan(0)
  })

  test('should handle quick actions', async () => {
    const wrapper = mount(Canteen)
    const quickItems = wrapper.findAll('.ai-assistant__quick-item')
    
    // 点击古建百科
    await quickItems[1].trigger('click')
    
    // 应该发送消息
    expect(wrapper.findAll('.ai-assistant__msg').length).toBeGreaterThan(0)
  })

  test('should handle photo upload', async () => {
    const wrapper = mount(Canteen)
    const photoButton = wrapper.find('.van-button:first-child')
    
    // 模拟文件选择
    const fileInput = wrapper.find('input[type="file"]')
    const mockFile = new File(['test'], 'test.jpg', { type: 'image/jpeg' })
    
    // 触发文件选择
    await fileInput.trigger('change', { target: { files: [mockFile] } })
    
    // 应该处理文件上传
    expect(wrapper.vm.messages.length).toBeGreaterThan(0)
  })

  test('should handle quiz answers', async () => {
    const wrapper = mount(Canteen)
    
    // 触发问答
    const quickItems = wrapper.findAll('.ai-assistant__quick-item')
    await quickItems[2].trigger('click')
    
    // 等待消息加载
    await new Promise(resolve => setTimeout(resolve, 1000))
    
    // 回答问题
    const quizOptions = wrapper.findAll('.ai-assistant__quiz-option')
    if (quizOptions.length > 0) {
      await quizOptions[0].trigger('click')
      // 应该标记为已回答
      expect(wrapper.find('.ai-assistant__quiz-option--selected').exists()).toBe(true)
    }
  })

  test('should handle loading state', async () => {
    const wrapper = mount(Canteen)
    const input = wrapper.find('.ai-assistant__input')
    const sendButton = wrapper.find('.van-button:last-child')
    
    await input.setValue('测试消息')
    await sendButton.trigger('click')
    
    // 应该显示加载状态
    expect(wrapper.find('.ai-assistant__typing').exists()).toBe(true)
  })

  test('should handle error states', async () => {
    const wrapper = mount(Canteen)
    
    // 模拟错误情况
    wrapper.vm.showError('测试错误')
    
    // 应该显示错误提示
    expect(wrapper.vm.errorToast.show).toBe(true)
    expect(wrapper.vm.errorToast.message).toBe('测试错误')
  })

  test('should handle retry functionality', async () => {
    const wrapper = mount(Canteen)
    
    // 模拟上次操作
    wrapper.vm.lastAction = { type: 'message', content: '测试重试' }
    
    // 触发重试
    wrapper.vm.retryLastAction()
    
    // 应该重新发送消息
    expect(wrapper.vm.messages.length).toBeGreaterThan(0)
  })

  test('should validate photo file size', async () => {
    const wrapper = mount(Canteen)
    
    // 模拟大文件
    const mockLargeFile = new File(['a'.repeat(6 * 1024 * 1024)], 'large.jpg', { type: 'image/jpeg' })
    const fileInput = wrapper.find('input[type="file"]')
    
    await fileInput.trigger('change', { target: { files: [mockLargeFile] } })
    
    // 应该显示错误
    expect(wrapper.vm.errorToast.show).toBe(true)
    expect(wrapper.vm.errorToast.message).toBe('图片大小不能超过5MB')
  })

  test('should validate photo file type', async () => {
    const wrapper = mount(Canteen)
    
    // 模拟非图片文件
    const mockNonImageFile = new File(['test'], 'test.txt', { type: 'text/plain' })
    const fileInput = wrapper.find('input[type="file"]')
    
    await fileInput.trigger('change', { target: { files: [mockNonImageFile] } })
    
    // 应该显示错误
    expect(wrapper.vm.errorToast.show).toBe(true)
    expect(wrapper.vm.errorToast.message).toBe('请选择图片文件')
  })

  test('should handle disabled state during loading', async () => {
    const wrapper = mount(Canteen)
    
    // 设置加载状态
    wrapper.vm.isLoading = true
    await wrapper.vm.$nextTick()
    
    // 输入框应该被禁用
    const input = wrapper.find('.ai-assistant__input')
    expect(input.attributes('disabled')).toBe('')
    
    // 按钮应该被禁用
    const sendButton = wrapper.find('.van-button:last-child')
    expect(sendButton.attributes('disabled')).toBe('')
  })

  test('should scroll to bottom when new messages are added', async () => {
    const wrapper = mount(Canteen)
    const chatContainer = wrapper.find('.ai-assistant__chat')
    const scrollTopSpy = vi.spyOn(chatContainer.element, 'scrollTop', 'set')
    
    // 发送消息
    const input = wrapper.find('.ai-assistant__input')
    const sendButton = wrapper.find('.van-button:last-child')
    
    await input.setValue('测试消息')
    await sendButton.trigger('click')
    
    // 应该滚动到底部
    expect(scrollTopSpy).toHaveBeenCalled()
  })
})
