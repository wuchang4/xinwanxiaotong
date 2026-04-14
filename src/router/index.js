// 皖校通 - 路由配置
// 采用懒加载优化性能，增强强制登录机制
import { createRouter, createWebHashHistory } from 'vue-router'
import { useAuthStore } from '@/stores/auth'
import { validateApiRequest, handleApiError } from '@/utils/auth'

// Tab页面 - 懒加载
const Home = () => import('@/views/Home.vue')
const Services = () => import('@/views/Services.vue')
const Social = () => import('@/views/Social.vue')
const Profile = () => import('@/views/Profile.vue')

// 子页面 - 懒加载
const Login = () => import('@/views/Login.vue')
const Register = () => import('@/views/Register.vue')
const Schedule = () => import('@/views/Schedule.vue')
const StudyRooms = () => import('@/views/StudyRooms.vue')
const SeatMap = () => import('@/views/SeatMap.vue')
const CampusMap = () => import('@/views/CampusMap.vue')
const Canteen = () => import('@/views/Canteen.vue')
const Fitness = () => import('@/views/Fitness.vue')
const FitnessPlan = () => import('@/views/FitnessPlan.vue')
const LostFound = () => import('@/views/LostFound.vue')
const Repair = () => import('@/views/Repair.vue')
const SecondHand = () => import('@/views/SecondHand.vue')
const StudyPartner = () => import('@/views/StudyPartner.vue')
const GPACalculator = () => import('@/views/GPACalculator.vue')
const MyReservations = () => import('@/views/MyReservations.vue')
const ProfileEdit = () => import('@/views/ProfileEdit.vue')
const Activity = () => import('@/views/Activity.vue')
const Announcement = () => import('@/views/Announcement.vue')
const AIRecommend = () => import('@/views/AIRecommend.vue')
const Rental = () => import('@/views/Rental.vue')
// 新增页面
const AdminDashboard = () => import('@/views/AdminDashboard.vue')
const FloorPlan = () => import('@/views/FloorPlan.vue')
const NotFound = () => import('@/views/NotFound.vue')
const AIKnowledge = () => import('@/views/AIKnowledge.vue')

// Tab布局组件
const TabLayout = () => import('@/components/TabLayout.vue')

const routes = [
  // Tab页面 - 使用TabLayout包含底部导航（全部需要认证）
  {
    path: '/',
    component: TabLayout,
    children: [
      { path: '', name: 'Home', component: Home, meta: { title: '首页', requiresAuth: true } },
      { path: 'services', name: 'Services', component: Services, meta: { title: '服务', requiresAuth: true } },
      { path: 'social', name: 'Social', component: Social, meta: { title: '皖韵', requiresAuth: true } },
      { path: 'profile', name: 'Profile', component: Profile, meta: { title: '我的', requiresAuth: true } },
    ]
  },
  
  // 公开页面 - 不需要认证（白名单）
  { 
    path: '/login', 
    name: 'Login', 
    component: Login, 
    meta: { title: '登录', requiresAuth: false, isPublic: true } 
  },
  { 
    path: '/register', 
    name: 'Register', 
    component: Register, 
    meta: { title: '注册', requiresAuth: false, isPublic: true } 
  },
  
  // 受保护页面 - 需要认证才能访问
  { path: '/schedule', name: 'Schedule', component: Schedule, meta: { title: '课表查询', requiresAuth: true } },
  { path: '/study-rooms', name: 'StudyRooms', component: StudyRooms, meta: { title: '自习室预约', requiresAuth: true } },
  { path: '/seat-map', name: 'SeatMap', component: SeatMap, meta: { title: '座位选择', requiresAuth: true } },
  { path: '/campus-map', name: 'CampusMap', component: CampusMap, meta: { title: '校园地图', requiresAuth: true } },
  { path: '/canteen', name: 'Canteen', component: Canteen, meta: { title: '营造小匠 AI助手', requiresAuth: true } },
  { path: '/ai-knowledge', name: 'AIKnowledge', component: AIKnowledge, meta: { title: 'AI前端实验室', requiresAuth: true } },
  { path: '/fitness', name: 'Fitness', component: Fitness, meta: { title: '体测打卡', requiresAuth: true } },
  { path: '/fitness-plan', name: 'FitnessPlan', component: FitnessPlan, meta: { title: 'AI健身计划', requiresAuth: true } },
  { path: '/lost-found', name: 'LostFound', component: LostFound, meta: { title: '失物招领', requiresAuth: true } },
  { path: '/repair', name: 'Repair', component: Repair, meta: { title: '一键报修', requiresAuth: true } },
  { path: '/second-hand', name: 'SecondHand', component: SecondHand, meta: { title: '二手市场', requiresAuth: true } },
  { path: '/study-partner', name: 'StudyPartner', component: StudyPartner, meta: { title: '学习搭子', requiresAuth: true } },
  { path: '/gpa-calculator', name: 'GPACalculator', component: GPACalculator, meta: { title: '绩点换算', requiresAuth: true } },
  { path: '/my-reservations', name: 'MyReservations', component: MyReservations, meta: { title: '我的预约', requiresAuth: true } },
  { path: '/profile-edit', name: 'ProfileEdit', component: ProfileEdit, meta: { title: '编辑资料', requiresAuth: true } },
  { path: '/activity', name: 'Activity', component: Activity, meta: { title: '活动报名', requiresAuth: true } },
  { path: '/announcement', name: 'Announcement', component: Announcement, meta: { title: '公告详情', requiresAuth: true } },
  { path: '/ai-recommend', name: 'AIRecommend', component: AIRecommend, meta: { title: 'AI智能推荐', requiresAuth: true } },
  { path: '/rental', name: 'Rental', component: Rental, meta: { title: '毕业租房', requiresAuth: true } },
  
  // 管理员专属页面 - 需要认证 + 管理员权限
  { 
    path: '/admin-dashboard', 
    name: 'AdminDashboard', 
    component: AdminDashboard, 
    meta: { title: '管理员后台', requiresAuth: true, requiresAdmin: true } 
  },
  { 
    path: '/floor-plan', 
    name: 'FloorPlan', 
    component: FloorPlan, 
    meta: { title: '楼层平面图', requiresAuth: true, requiresAdmin: true } 
  },
  
  // 404页面
  { 
    path: '/:pathMatch(.*)*', 
    name: 'NotFound', 
    component: NotFound, 
    meta: { title: '页面不存在' }
  }
]

const router = createRouter({
  history: createWebHashHistory(),
  routes,
  scrollBehavior(to, from, savedPosition) {
    if (savedPosition) {
      return savedPosition
    } else {
      return { top: 0 }
    }
  }
})

// ============ 路由守卫 - 强制登录机制核心 ============
router.beforeEach((to, from, next) => {
  // 设置页面标题
  if (to.meta.title) {
    document.title = `${to.meta.title} - 皖校通`
  }
  
  const authStore = useAuthStore()
  const requiresAuth = to.meta.requiresAuth !== false // 默认需要认证
  const requiresAdmin = to.meta.requiresAdmin
  const isPublic = to.meta.isPublic
  
  console.log(`[Router Guard] 导航到 ${to.path}, 需要认证: ${requiresAuth}, 需要管理员: ${requiresAdmin}`)
  
  // ========== 场景1：公开页面（登录页、注册页）==========
  if (isPublic || !requiresAuth) {
    if (to.path === '/login') {
      // 已登录用户访问登录页 → 重定向到首页
      if (authStore.isLoggedIn) {
        console.log('[Router Guard] 已登录用户访问登录页，重定向到首页')
        next('/')
        return
      }
    }
    
    // 公开页面直接放行
    console.log(`[Router Guard] 公开页面 ${to.path} 放行`)
    next()
    return
  }
  
  // ========== 场景2：需要认证的页面 ==========
  if (requiresAuth) {
    // 执行严格的登录状态检查（包括token有效性）
    const loginStatus = authStore.checkLoginStatus()
    
    if (!loginStatus.valid) {
      // 未登录或token无效
      console.log(`[Router Guard] 认证失败: ${loginStatus.reason}`)
      
      // 保存当前路径用于登录后跳转
      if (to.path !== '/login' && to.path !== '/register') {
        localStorage.setItem('wanxiaotong_redirect_path', to.fullPath)
        console.log(`[Router Guard] 保存重定向路径: ${to.fullPath}`)
      }
      
      // 重定向到登录页
      next('/login')
      return
    }
    
    // 登录有效，检查是否需要管理员权限
    if (requiresAdmin && !authStore.isAdmin) {
      console.log('[Router Guard] 权限不足，非管理员用户')
      showToast('您没有权限访问此页面')
      next('/')
      return
    }
    
    // 所有检查通过，允许访问
    console.log(`[Router Guard] 认证通过，会话剩余${loginStatus.remainingHours?.toFixed(1)}小时`)
    next()
    return
  }
  
  // 兜底：其他情况直接放行
  next()
})

// 路由后置钩子 - 用于日志记录和统计
router.afterEach((to, from) => {
  if (process.env.NODE_ENV === 'development') {
    console.log(`[Router] ${from.path} → ${to.path} 完成`)
  }
})

export default router

// 注入showToast函数（避免循环依赖）
import { showToast as vantShowToast } from 'vant'
function showToast(message) {
  vantShowToast(message)
}