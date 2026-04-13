// 皖校通 - 应用入口
import { createApp } from 'vue'
import { createPinia } from 'pinia'
import App from './App.vue'
import router from './router'

// 导入Vant基础样式
import 'vant/lib/index.css'
// 导入全局主题样式
import './styles/theme.css'

// 创建Vue应用实例
const app = createApp(App)

// 注册Pinia状态管理
app.use(createPinia())
// 注册路由
app.use(router)

// 挂载应用
app.mount('#app')
