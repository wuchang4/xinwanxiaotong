// 皖校通 - Mock数据集中管理
// 所有页面的假数据统一在此定义
// 紧扣「中国古代建筑成就」大赛主题

// ============ 课表数据 ============
export const mockSchedule = [
  {
    id: 1,
    name: '高等数学A',
    type: '必修',
    teacher: '王教授',
    room: '徽学楼301',
    section: '1-2节',
    weeks: '1-16周',
    dayOfWeek: 1,
    color: '#5B7B7A',
    tag: '徽派建筑教室'
  },
  {
    id: 2,
    name: '大学英语',
    type: '必修',
    teacher: '李老师',
    room: '文心楼205',
    section: '3-4节',
    weeks: '1-16周',
    dayOfWeek: 1,
    color: '#B85C38',
    tag: ''
  },
  {
    id: 3,
    name: '徽州文化概论',
    type: '选修',
    teacher: '张教授',
    room: '马头墙学堂102',
    section: '5-6节',
    weeks: '1-12周',
    dayOfWeek: 2,
    color: '#C89B3C',
    tag: '古建文化课'
  },
  {
    id: 4,
    name: '数据结构',
    type: '必修',
    teacher: '陈教授',
    room: '程朱理学楼401',
    section: '1-2节',
    weeks: '1-16周',
    dayOfWeek: 3,
    color: '#5B7B7A',
    tag: ''
  },
  {
    id: 5,
    name: '中国建筑史',
    type: '选修',
    teacher: '刘教授',
    room: '斗拱讲堂203',
    section: '7-8节',
    weeks: '1-14周',
    dayOfWeek: 4,
    color: '#C89B3C',
    tag: '古建文化课'
  },
  {
    id: 6,
    name: '线性代数',
    type: '必修',
    teacher: '赵老师',
    room: '徽学楼502',
    section: '3-4节',
    weeks: '1-16周',
    dayOfWeek: 5,
    color: '#B85C38',
    tag: ''
  }
]

// ============ 今日待办 ============
export const mockTodos = [
  { id: 1, text: '提交高等数学作业', done: false, icon: 'edit' },
  { id: 2, text: '图书馆还书《徽州古建筑》', done: true, icon: 'bookmark-o' },
  { id: 3, text: '参加社团活动 - 徽文化研习', done: false, icon: 'friends-o' },
  { id: 4, text: '预约自习室', done: false, icon: 'clock-o' },
]

// ============ 校园公告 ============
export const mockAnnouncements = [
  { id: 1, title: '徽派建筑摄影大赛开始报名！', tag: '古建', tagType: 'gold', time: '2小时前', hasAction: true, actionText: '立即报名', actionRoute: '/activity' },
  { id: 2, title: '关于2026年春季学期注册的通知', tag: '教务', tagType: 'primary', time: '5小时前', hasAction: false },
  { id: 3, title: '校园春季运动会志愿者招募', tag: '活动', tagType: 'brick', time: '1天前', hasAction: false },
  { id: 4, title: '图书馆延长开放时间通知', tag: '教务', tagType: 'primary', time: '2天前', hasAction: false },
]

// ============ 快捷服务 ============
export const mockQuickServices = [
  { id: 1, name: '古建', icon: 'shop-o', color: '#C89B3C', route: '/campus-map', highlight: true },
  { id: 2, name: '课表', icon: 'calendar-o', color: '#5B7B7A', route: '/schedule' },
  { id: 3, name: '自习', icon: 'bookmark-o', color: '#6B8FA0', route: '/study-rooms' },
  { id: 4, name: '成绩', icon: 'bar-chart-o', color: '#B85C38', route: '/gpa-calculator' },
  { id: 5, name: '报修', icon: 'setting-o', color: '#7A6F62', route: '/repair' },
  { id: 6, name: '失物', icon: 'search', color: '#5B7B7A', route: '/lost-found' },
  { id: 7, name: '搭子', icon: 'friends-o', color: '#D4764E', route: '/study-partner' },
  { id: 8, name: '更多', icon: 'ellipsis', color: '#9B8E7E', route: '/services' },
]

// ============ 古建导览 ============
export const mockBuildings = [
  { id: 1, name: '徽学楼', era: '明代风格', image: '', desc: '仿明代徽派建筑风格教学楼' },
  { id: 2, name: '马头墙学堂', era: '清代风格', image: '', desc: '以马头墙为特色的现代教学楼' },
  { id: 3, name: '斗拱讲堂', era: '宋式风格', image: '', desc: '展示传统斗拱工艺的讲堂' },
  { id: 4, name: '程朱理学楼', era: '明清风格', image: '', desc: '融合程朱理学文化的综合楼' },
  { id: 5, name: '文心楼', era: '民国风格', image: '', desc: '中西合璧的文学教学楼' },
]

// ============ 服务分类 ============
export const mockServiceCategories = [
  {
    id: 1,
    name: '古建文化',
    icon: 'shop-o',
    color: '#C89B3C',
    highlight: true,
    services: [
      { name: '校园地图', route: '/campus-map' },
      { name: '古建导览', route: '/campus-map' },
      { name: '徽州文化', route: '/social' },
      { name: '建筑百科', route: '/social' },
      { name: '营造小匠 AI', route: '/canteen' },
      { name: '拍照识古建', route: '/canteen' },
    ]
  },
  {
    id: 2,
    name: '教务服务',
    icon: 'records',
    color: '#5B7B7A',
    services: [
      { name: '课表查询', route: '/schedule' },
      { name: '绩点换算', route: '/gpa-calculator' },
      { name: '考试安排', route: '/schedule' },
      { name: '成绩查询', route: '/gpa-calculator' },
    ]
  },
  {
    id: 3,
    name: '生活服务',
    icon: 'home-o',
    color: '#B85C38',
    services: [
      { name: '自习室预约', route: '/study-rooms' },
      { name: '一键报修', route: '/repair' },
      { name: '失物招领', route: '/lost-found' },
      { name: 'AI菜谱', route: '/canteen' },
    ]
  },
  {
    id: 4,
    name: '社区互动',
    icon: 'chat-o',
    color: '#6B8FA0',
    services: [
      { name: '二手市场', route: '/second-hand' },
      { name: '学习搭子', route: '/study-partner' },
      { name: '活动报名', route: '/activity' },
      { name: '体测打卡', route: '/fitness' },
    ]
  },
]

// ============ 社区帖子 ============
export const mockPosts = [
  {
    id: 1,
    user: { name: '徽州小匠', school: '安徽大学', avatar: '' },
    category: '古建文化',
    time: '2小时前',
    content: '今天参观了校内的徽派建筑群，马头墙的线条真的太美了！每一处细节都体现着古人的智慧。推荐大家去打卡~',
    tags: ['古建打卡', '徽派建筑'],
    images: [],
    likes: 42,
    comments: 8,
    shares: 3,
    isLiked: false,
    isCollected: false,
    checkIn: true,
    badge: '古建小匠·铜',
  },
  {
    id: 2,
    user: { name: '学海无涯', school: '合肥工业大学', avatar: '' },
    category: '学习干货',
    time: '5小时前',
    content: '分享一份高等数学复习笔记，涵盖极限、微分、积分三大模块，有需要的同学可以私信我~',
    tags: ['学习资料', '高数'],
    images: [],
    likes: 128,
    comments: 35,
    shares: 56,
    isLiked: true,
    isCollected: true,
    checkIn: false,
    badge: '',
  },
  {
    id: 3,
    user: { name: '运动达人', school: '安徽师范大学', avatar: '' },
    category: '校园生活',
    time: '1天前',
    content: '体测800米终于及格了！坚持打卡一个月的效果，分享一下我的训练计划，希望对大家有帮助。',
    tags: ['体测打卡', '运动'],
    images: [],
    likes: 67,
    comments: 12,
    shares: 8,
    isLiked: false,
    isCollected: false,
    checkIn: true,
    badge: '古建小匠·银',
  },
]

// ============ 热门话题 ============
export const mockTopics = [
  { id: 1, name: '徽派建筑之美', count: 1286, hot: true },
  { id: 2, name: '古建打卡挑战', count: 968, hot: true },
  { id: 3, name: '营造知识问答', count: 756, hot: true },
  { id: 4, name: '期末复习攻略', count: 654, hot: false },
  { id: 5, name: '校园美食推荐', count: 432, hot: false },
]

// ============ 自习室数据 ============
export const mockStudyRooms = [
  {
    id: 1,
    name: '徽学楼自习室A',
    tag: '徽派风格',
    location: '徽学楼1层',
    status: '空闲',
    rating: 4.8,
    facilities: ['WiFi', '空调', '插座'],
    totalSeats: 120,
    usedSeats: 45,
    openTime: '07:00-22:00',
  },
  {
    id: 2,
    name: '文心楼自习室',
    tag: '民国风格',
    location: '文心楼3层',
    status: '紧张',
    rating: 4.5,
    facilities: ['WiFi', '空调'],
    totalSeats: 80,
    usedSeats: 65,
    openTime: '07:00-22:00',
  },
  {
    id: 3,
    name: '程朱理学楼自习室',
    tag: '明清风格',
    location: '程朱理学楼2层',
    status: '已满',
    rating: 4.6,
    facilities: ['WiFi', '空调', '插座', '台灯'],
    totalSeats: 60,
    usedSeats: 60,
    openTime: '08:00-21:30',
  },
  {
    id: 4,
    name: '斗拱讲堂自习区',
    tag: '宋式风格',
    location: '斗拱讲堂1层',
    status: '空闲',
    rating: 4.9,
    facilities: ['WiFi', '空调', '插座', '台灯', '饮水机'],
    totalSeats: 100,
    usedSeats: 30,
    openTime: '07:00-23:00',
  },
]

// ============ 校园建筑 ============
export const mockCampusBuildings = [
  { id: 1, name: '徽学楼', enName: 'Huixue Building', floors: 5, status: '开放', seats: 120, x: 30, y: 25, color: '#5B7B7A' },
  { id: 2, name: '文心楼', enName: 'Wenxin Building', floors: 4, status: '开放', seats: 80, x: 55, y: 20, color: '#B85C38' },
  { id: 3, name: '马头墙学堂', enName: 'Matouqiang Hall', floors: 3, status: '开放', seats: 60, x: 75, y: 35, color: '#C89B3C' },
  { id: 4, name: '程朱理学楼', enName: 'Chengzhu Building', floors: 6, status: '开放', seats: 100, x: 40, y: 55, color: '#6B8FA0' },
  { id: 5, name: '斗拱讲堂', enName: 'Dougong Hall', floors: 3, status: '维修中', seats: 0, x: 65, y: 60, color: '#9B8E7E' },
  { id: 6, name: '图书馆', enName: 'Library', floors: 5, status: '开放', seats: 200, x: 20, y: 45, color: '#5B7B7A' },
]

// ============ AI菜谱数据 ============
export const mockCanteenGoals = [
  { id: 1, name: '减脂塑形', icon: 'fire-o', desc: '控制热量摄入，科学减脂', color: '#B85C38' },
  { id: 2, name: '增肌增重', icon: 'strength', desc: '高蛋白饮食，助力增肌', color: '#5B7B7A' },
  { id: 3, name: '体测达标', icon: 'medal-o', desc: '针对体测项目营养搭配', color: '#C89B3C' },
  { id: 4, name: '维持健康', icon: 'like-o', desc: '均衡营养，保持健康', color: '#6B8FA0' },
]

export const mockAIRecommendation = `根据您的减脂目标和今日运动情况（跑步3公里，消耗约280千卡），为您推荐以下食谱：

早餐：燕麦粥（150g）+ 水煮蛋2个 + 脱脂牛奶250ml
  热量约420千卡 | 蛋白质28g

午餐：糙米饭（100g）+ 清蒸鲈鱼（150g）+ 西兰花（100g）
  热量约520千卡 | 蛋白质35g

晚餐：紫薯（100g）+ 鸡胸肉沙拉（150g）+ 番茄蛋汤
  热量约380千卡 | 蛋白质30g

全天总热量：约1320千卡
蛋白质：93g | 碳水：145g | 脂肪：35g
符合减脂期营养配比，建议配合每日30分钟有氧运动。`

// ============ 体测打卡数据 ============
export const mockFitnessStats = {
  streakDays: 15,
  weekCalories: 2100,
  todayCalories: 380,
}

export const mockExercises = [
  { id: 1, name: '跑步', icon: 'fire-o', distance: '3.2km', calories: 280, progress: 75, color: '#B85C38' },
  { id: 2, name: '步行', icon: 'guide-o', distance: '5.6km', calories: 180, progress: 90, color: '#5B7B7A' },
  { id: 3, name: '健身', icon: 'strength', distance: '', calories: 220, progress: 60, color: '#C89B3C' },
]

export const mockRanking = [
  { rank: 1, name: '运动达人', school: '安徽大学', calories: 3200, avatar: '' },
  { rank: 2, name: '健身小王', school: '合肥工大', calories: 2800, avatar: '' },
  { rank: 3, name: '跑步爱好者', school: '安师大', calories: 2500, avatar: '' },
  { rank: 4, name: '我', school: '安徽大学', calories: 2100, avatar: '' },
  { rank: 5, name: '瑜伽女孩', school: '安农大', calories: 1900, avatar: '' },
]

// ============ 失物招领数据 ============
export const mockLostItems = [
  { id: 1, type: 'lost', title: '丢失蓝色水杯', status: '寻找中', location: '徽学楼301', time: '今天 10:30', contact: '138****5678', icon: 'https://img.yzcdn.cn/vant/custom-icon-fire.png' },
  { id: 2, type: 'found', title: '捡到校园卡一张', status: '待认领', location: '图书馆2楼', time: '今天 09:15', contact: '139****1234', icon: 'https://img.yzcdn.cn/vant/custom-icon-fire.png' },
  { id: 3, type: 'lost', title: '丢失黑色双肩包', status: '寻找中', location: '操场', time: '昨天 16:00', contact: '137****9876', icon: 'https://img.yzcdn.cn/vant/custom-icon-fire.png' },
  { id: 4, type: 'found', title: '捡到钥匙一串', status: '待认领', location: '食堂门口', time: '昨天 12:30', contact: '136****5432', icon: 'https://img.yzcdn.cn/vant/custom-icon-fire.png' },
  { id: 5, type: 'lost', title: '丢失AirPods耳机', status: '寻找中', location: '文心楼205', time: '3天前', contact: '135****6789', icon: 'https://img.yzcdn.cn/vant/custom-icon-fire.png' },
]

// ============ 报修数据 ============
export const mockRepairTypes = [
  { id: 1, name: '水电维修', icon: 'bulb-o', color: '#C89B3C' },
  { id: 2, name: '家具损坏', icon: 'shop-o', color: '#5B7B7A' },
  { id: 3, name: '网络故障', icon: 'wifi', color: '#6B8FA0' },
  { id: 4, name: '门窗问题', icon: 'closed-eye', color: '#B85C38' },
  { id: 5, name: '空调暖气', icon: 'fire-o', color: '#D4764E' },
  { id: 6, name: '其他问题', icon: 'ellipsis', color: '#9B8E7E' },
]

export const mockRepairRecords = [
  { id: 1, title: '宿舍灯泡不亮', type: '水电维修', status: '已处理', time: '2026-04-08', result: '已更换灯泡' },
  { id: 2, title: '椅子腿松动', type: '家具损坏', status: '处理中', time: '2026-04-10', result: '' },
]

// ============ 二手市场数据 ============
export const mockSecondHandCategories = ['全部', '教材', '电子', '生活', '服饰', '其他']

export const mockProducts = [
  { id: 1, title: '高等数学教材（第七版）', price: 15, originalPrice: 48, condition: '九成新', category: '教材', isCollected: false, image: '' },
  { id: 2, title: '小米充电宝20000mAh', price: 45, originalPrice: 129, condition: '八成新', category: '电子', isCollected: true, image: '' },
  { id: 3, title: '台灯 LED护眼灯', price: 25, originalPrice: 89, condition: '九成新', category: '生活', isCollected: false, image: '' },
  { id: 4, title: '大学英语四级词汇书', price: 8, originalPrice: 35, condition: '七成新', category: '教材', isCollected: false, image: '' },
  { id: 5, title: '运动鞋 Nike 42码', price: 120, originalPrice: 599, condition: '八成新', category: '服饰', isCollected: false, image: '' },
  { id: 6, title: 'iPad Air 4 64G', price: 2800, originalPrice: 4799, condition: '九成新', category: '电子', isCollected: true, image: '' },
]

// ============ 学习搭子数据 ============
export const mockPartnerTags = ['全部', '考研', '四六级', '期末复习', '编程', '高数', '英语', '论文']

export const mockPartners = [
  {
    id: 1,
    name: '学霸小李',
    school: '安徽大学',
    avatar: '',
    time: '3小时前',
    goal: '考研',
    subject: '数学一',
    desc: '寻找一起考研的搭子，每天图书馆打卡，互相监督，目标985！',
    schedule: '每天 8:00-22:00',
    location: '徽学楼自习室',
    tags: ['考研', '数学', '自律'],
    views: 256,
    comments: 18,
  },
  {
    id: 2,
    name: '英语小达人',
    school: '合肥工业大学',
    avatar: '',
    time: '5小时前',
    goal: '四六级',
    subject: '英语六级',
    desc: '六级冲刺中，想找小伙伴一起练口语和刷题，每周三次线上打卡~',
    schedule: '每周一三五 19:00-21:00',
    location: '线上',
    tags: ['四六级', '英语', '口语'],
    views: 189,
    comments: 12,
  },
  {
    id: 3,
    name: '代码小王子',
    school: '安徽大学',
    avatar: '',
    time: '1天前',
    goal: '编程',
    subject: '数据结构',
    desc: '数据结构课程设计需要组队，有没有同学一起？可以一起讨论算法和编码。',
    schedule: '周末全天',
    location: '程朱理学楼机房',
    tags: ['编程', '数据结构', '算法'],
    views: 134,
    comments: 8,
  },
]

// ============ 绩点换算数据 ============
export const mockGPACourses = [
  { id: 1, name: '高等数学A', credit: 5, score: 88, grade: '' },
  { id: 2, name: '大学英语', credit: 4, score: 82, grade: '' },
  { id: 3, name: '数据结构', credit: 3, score: 91, grade: '' },
  { id: 4, name: '线性代数', credit: 3, score: 76, grade: '' },
]

export const mockGPATable = [
  { grade: 'A+', gpa: '4.0', score: '95-100' },
  { grade: 'A', gpa: '3.8', score: '90-94' },
  { grade: 'A-', gpa: '3.6', score: '85-89' },
  { grade: 'B+', gpa: '3.3', score: '82-84' },
  { grade: 'B', gpa: '3.0', score: '78-81' },
  { grade: 'B-', gpa: '2.7', score: '75-77' },
  { grade: 'C+', gpa: '2.3', score: '72-74' },
  { grade: 'C', gpa: '2.0', score: '68-71' },
  { grade: 'C-', gpa: '1.5', score: '64-67' },
  { grade: 'D', gpa: '1.0', score: '60-63' },
  { grade: 'F', gpa: '0', score: '<60' },
]

// ============ 用户数据 ============
export const mockUser = {
  id: '1',
  name: '皖校通用户',
  phone: '138****5678',
  studentId: '2024010001',
  school: '安徽大学',
  avatar: '',
  reservations: 5,
  checkIns: 28,
  points: 1260,
  weekStudy: 12,
  attendanceRate: '96%',
  violations: 0,
  badges: [
    { id: 1, name: '古建小匠·铜', icon: 'shop-o', color: '#C89B3C', desc: '完成3次古建打卡' },
    { id: 2, name: '徽派达人', icon: 'medal-o', color: '#5B7B7A', desc: '发布5篇古建内容' },
    { id: 3, name: '营造学徒', icon: 'fire-o', color: '#B85C38', desc: '完成营造知识问答' },
  ],
}

// ============ 活动数据 ============
export const mockActivities = [
  { id: 1, title: '徽派建筑摄影大赛', time: '2026-04-15 09:00', location: '校园内', enrolled: 86, max: 200, status: '报名中', tag: '古建文化' },
  { id: 2, title: '春季校园马拉松', time: '2026-04-20 07:00', location: '操场', enrolled: 150, max: 300, status: '报名中', tag: '体育' },
  { id: 3, title: '徽州文化讲座', time: '2026-04-18 14:00', location: '马头墙学堂', enrolled: 45, max: 60, status: '即将满员', tag: '文化' },
]

// ============ 预约数据 ============
export const mockReservations = [
  { id: 1, room: '徽学楼自习室A', seat: 'A12', date: '2026-04-11', time: '08:00-12:00', status: '进行中' },
  { id: 2, room: '斗拱讲堂自习区', seat: 'B05', date: '2026-04-12', time: '14:00-18:00', status: '待使用' },
  { id: 3, room: '文心楼自习室', seat: 'C08', date: '2026-04-09', time: '09:00-12:00', status: '已完成' },
]

// ============ 租房数据 ============
export const mockRentals = [
  { id: 1, title: '大学城精装一室', price: 1200, area: '35㎡', location: '大学城A区', tags: ['近地铁', '精装修'] },
  { id: 2, title: '合租单间 女生优先', price: 600, area: '15㎡', location: '学校南门', tags: ['女生', '近校'] },
  { id: 3, title: '整租两室一厅', price: 1800, area: '65㎡', location: '翡翠路', tags: ['可做饭', '拎包入住'] },
]

// ============ 管理员统计数据 ============
export const mockAdminStats = {
  totalUsers: 156,
  totalRooms: 4,
  totalSeats: 360,
  totalReservations: 892,
  todayReservations: 34,
  activeReservations: 12,
  checkInRate: '87%',
}

// ============ 管理员用户列表 ============
export const mockAdminUsers = [
  { id: 'u_1', name: '皖校通用户', studentId: '2024010001', phone: '138****5678', school: '安徽大学', violations: 0, isBlacklisted: false },
  { id: 'u_2', name: '学霸小李', studentId: '2024010002', phone: '139****1234', school: '安徽大学', violations: 1, isBlacklisted: false },
  { id: 'u_3', name: '学海无涯', studentId: '2024010003', phone: '137****9876', school: '合肥工业大学', violations: 3, isBlacklisted: false },
  { id: 'u_4', name: '运动达人', studentId: '2024010004', phone: '136****5432', school: '安徽师范大学', violations: 5, isBlacklisted: false },
  { id: 'u_5', name: '违约大王', studentId: '2024010005', phone: '135****6789', school: '安徽大学', violations: 7, isBlacklisted: true },
]

// ============ 楼层平面图数据 ============
export const mockFloors = [
  {
    id: 1,
    name: '1层',
    rooms: [
      { id: 1, name: '徽学楼自习室A', area: 'A区', totalSeats: 120, usedSeats: 45, utilizationRate: 38 },
      { id: 5, name: '徽学楼自习室B', area: 'B区', totalSeats: 80, usedSeats: 60, utilizationRate: 75 },
    ]
  },
  {
    id: 2,
    name: '2层',
    rooms: [
      { id: 6, name: '徽学楼自习室C', area: 'C区', totalSeats: 60, usedSeats: 50, utilizationRate: 83 },
    ]
  },
  {
    id: 3,
    name: '3层',
    rooms: [
      { id: 7, name: '徽学楼自习室D', area: 'D区', totalSeats: 50, usedSeats: 20, utilizationRate: 40 },
    ]
  },
  {
    id: 4,
    name: '4层',
    rooms: [
      { id: 8, name: '徽学楼自习室E', area: 'E区', totalSeats: 40, usedSeats: 35, utilizationRate: 88 },
    ]
  },
  {
    id: 5,
    name: '5层',
    rooms: []
  },
]

// ============ 古建徽章数据 ============
export const mockBadgeList = [
  { id: 1, name: '古建小匠·铜', icon: 'shop-o', color: '#C89B3C', desc: '完成3次古建打卡', unlocked: true },
  { id: 2, name: '古建小匠·银', icon: 'shop-o', color: '#9B8E7E', desc: '完成10次古建打卡', unlocked: true },
  { id: 3, name: '古建小匠·金', icon: 'shop-o', color: '#D4B060', desc: '完成30次古建打卡', unlocked: false },
  { id: 4, name: '徽派达人', icon: 'medal-o', color: '#5B7B7A', desc: '发布5篇古建内容', unlocked: true },
  { id: 5, name: '营造学徒', icon: 'fire-o', color: '#B85C38', desc: '完成营造知识问答', unlocked: true },
  { id: 6, name: '营造大师', icon: 'fire-o', color: '#D4764E', desc: '通关全部营造知识', unlocked: false },
  { id: 7, name: '瓦当收藏家', icon: 'star-o', color: '#C89B3C', desc: '收藏10个古建内容', unlocked: false },
  { id: 8, name: '榫卯匠人', icon: 'setting-o', color: '#6B8FA0', desc: '完成榫卯结构挑战', unlocked: false },
]
