<!-- 皖校通 - 首页 -->
<!-- 包含：Hero区、今日课表、今日待办、校园公告、快捷服务、学习数据、自习室状态、热门活动、社区话题、古建导览 -->
<template>
  <div class="home page-content">
    <!-- Hero区 -->
    <div class="home__hero">
      <div class="home__hero-bg"></div>
      <div class="home__hero-content">
        <!-- 顶部导航 -->
        <div class="home__hero-top">
          <div class="home__logo">
            <span class="home__logo-text">皖</span>
            <span class="home__brand">皖校通</span>
          </div>
          <div class="home__hero-actions">
            <!-- 管理员入口：仅管理员可见，金色盾牌图标 -->
            <van-icon v-if="isAdmin" name="shield-o" size="20" color="#C89B3C" @click="$router.push('/admin-dashboard')" style="margin-right:12px" />
            <van-icon name="chat-o" size="20" color="#fff" @click="$router.push('/social')" style="margin-right:12px" />
            <van-badge :content="3" max="9">
              <van-icon name="bell" size="20" color="#fff" @click="onNotify" />
            </van-badge>
          </div>
        </div>
        <!-- 今日概览 -->
        <div class="home__overview">
          <div class="home__overview-date">
            <span class="home__weekday">{{ weekDay }}</span>
            <span class="home__date-str">{{ dateStr }}</span>
            <span class="home__realtime">{{ realTime }}</span>
          </div>
          <div class="home__overview-stats">
            <div class="home__stat" @click="$router.push('/schedule')">
              <span class="home__stat-num">{{ todayCourses }}</span>
              <span class="home__stat-label">节课</span>
            </div>
            <div class="home__stat-divider"></div>
            <div class="home__stat" @click="scrollToTodo">
              <span class="home__stat-num">{{ pendingTodos }}</span>
              <span class="home__stat-label">待办</span>
            </div>
            <div class="home__stat-divider"></div>
            <div class="home__stat" @click="$router.push('/study-rooms')">
              <span class="home__stat-num">{{ availableSeats }}</span>
              <span class="home__stat-label">空座</span>
            </div>
          </div>
          <van-button size="small" round @click="$router.push('/schedule')" style="background:rgba(255,255,255,0.2);border:1px solid rgba(255,255,255,0.5);color:#fff">
            查看课表
          </van-button>
        </div>
      </div>
    </div>

    <!-- 今日课表 -->
    <div class="hui-card">
      <div class="home__section-header" @click="scheduleExpanded = !scheduleExpanded">
        <div class="home__section-title">
          <span class="home__section-dot" style="background:#5B7B7A"></span>
          今日课表
          <span class="home__section-count">{{ todayCoursesList.length }}节</span>
        </div>
        <van-icon :name="scheduleExpanded ? 'arrow-up' : 'arrow-down'" size="14" color="#9B8E7E" />
      </div>
      <div v-if="scheduleExpanded" class="home__schedule-list">
        <div
          v-for="course in todayCoursesList"
          :key="course.id"
          class="home__course-item hui-lattice-card"
          @click="$router.push('/schedule')"
        >
          <div class="home__course-left" :style="{ background: course.color }"></div>
          <div class="home__course-info">
            <div class="home__course-name">
              {{ course.name }}
              <span v-if="course.tag" class="hui-tag hui-tag--gold" style="margin-left:6px">{{ course.tag }}</span>
              <span class="hui-tag hui-tag--primary" style="margin-left:4px">{{ course.type }}</span>
            </div>
            <div class="home__course-detail">
              {{ course.section }} · {{ course.room }} · {{ course.teacher }}
            </div>
          </div>
        </div>
        <div v-if="todayCoursesList.length === 0" class="home__empty-tip">今日无课，可赴古建之约～</div>
      </div>
    </div>

    <!-- 今日待办 -->
    <div class="hui-card">
      <div class="home__section-header">
        <div class="home__section-title">
          <span class="home__section-dot" style="background:#C89B3C"></span>
          今日待办
        </div>
        <span class="home__todo-progress">{{ doneTodos }}/{{ todos.length }} 完成</span>
      </div>
      <!-- 进度条 -->
      <div class="home__todo-bar">
        <div class="home__todo-bar-fill home__bar--maotou" :style="{ width: todoPercent + '%' }"></div>
      </div>
      <div class="home__todo-list">
        <div v-for="item in todos" :key="item.id" class="home__todo-item" @click="toggleTodo(item)">
          <van-icon :name="item.done ? 'checked' : 'circle'" :color="item.done ? '#5B7B7A' : '#D4C8B8'" size="18" :class="{ 'home__todo-sunmao': item.done }" />
          <van-icon :name="item.icon" size="14" color="#9B8E7E" />
          <span :class="['home__todo-text', { 'home__todo-done': item.done }]">{{ item.text }}</span>
        </div>
      </div>
    </div>

    <!-- 校园公告 -->
    <div class="hui-card">
      <div class="home__section-header">
        <div class="home__section-title">
          <span class="home__section-dot" style="background:#B85C38"></span>
          校园公告
        </div>
        <span class="home__more" @click="$router.push('/announcement')">更多</span>
      </div>
      <div class="home__announcement" @click="onAnnouncement(announcements[currentAnnouncement])">
        <span :class="['hui-tag', `hui-tag--${announcements[currentAnnouncement]?.tagType}`]">
          {{ announcements[currentAnnouncement]?.tag }}
        </span>
        <span class="home__announcement-text">{{ announcements[currentAnnouncement]?.title }}</span>
        <span class="home__announcement-time">{{ announcements[currentAnnouncement]?.time }}</span>
        <van-button v-if="announcements[currentAnnouncement]?.hasAction" size="mini" round type="primary" @click.stop="$router.push(announcements[currentAnnouncement]?.actionRoute || '/activity')" style="flex-shrink:0">{{ announcements[currentAnnouncement]?.actionText }}</van-button>
      </div>
      <div class="home__announcement-dots">
        <span
          v-for="(_, i) in announcements"
          :key="i"
          :class="['home__dot', { 'home__dot--active': i === currentAnnouncement }]"
        ></span>
      </div>
    </div>

    <!-- 快捷服务 -->
    <div class="hui-card">
      <div class="home__section-header">
        <div class="home__section-title">
          <span class="home__section-dot" style="background:#6B8FA0"></span>
          快捷服务
        </div>
        <span class="home__more" @click="$router.push('/services')">全部</span>
      </div>
      <div class="home__quick-services">
        <div
          v-for="svc in quickServices"
          :key="svc.id"
          class="home__service-item"
          @click="$router.push(svc.route)"
        >
          <div :class="['home__service-icon', { 'home__service-icon--highlight': svc.highlight }]" :style="{ background: svc.highlight ? svc.color + '22' : svc.color + '14' }">
            <van-icon :name="svc.icon" size="22" :color="svc.color" />
          </div>
          <span class="home__service-name">{{ svc.name }}</span>
        </div>
      </div>
    </div>

    <!-- 学习数据概览 -->
    <div class="hui-card">
      <div class="home__section-header">
        <div class="home__section-title">
          <span class="home__section-dot" style="background:#5B7B7A"></span>
          学习数据
        </div>
        <span class="home__more" @click="$router.push('/profile')">详情</span>
      </div>
      <div class="home__study-grid">
        <div class="home__study-item" @click="$router.push('/study-rooms')">
          <div class="home__study-num">12</div>
          <div class="home__study-label">本周自习(h)</div>
          <div class="home__study-trend up">↑8%</div>
        </div>
        <div class="home__study-item" @click="$router.push('/fitness')">
          <div class="home__study-num">96%</div>
          <div class="home__study-label">出勤率</div>
          <div class="home__study-trend up">↑2%</div>
        </div>
        <div class="home__study-item" @click="$router.push('/my-reservations')">
          <div class="home__study-num">0</div>
          <div class="home__study-label">违约次数</div>
          <div class="home__study-trend">--</div>
        </div>
      </div>
    </div>

    <!-- 自习室实时状态 -->
    <div class="hui-card">
      <div class="home__section-header">
        <div class="home__section-title">
          <span class="home__section-dot" style="background:#5B7B7A"></span>
          自习室状态
        </div>
        <span class="home__more" @click="$router.push('/study-rooms')">全部</span>
      </div>
      <div class="home__room-list">
        <div v-for="room in studyRooms" :key="room.id" class="home__room-item" @click="$router.push('/study-rooms')">
          <div class="home__room-info">
            <div class="home__room-name">{{ room.name }}</div>
            <div class="home__room-location">{{ room.location }}</div>
          </div>
          <div class="home__room-seats">
            <div class="home__room-avail">{{ room.totalSeats - room.usedSeats }}<span>空</span></div>
            <div class="home__room-total">/{{ room.totalSeats }}座</div>
          </div>
          <div class="home__room-progress">
            <div class="home__room-progress-fill" :style="{ width: (room.usedSeats / room.totalSeats * 100) + '%', background: getRoomColor(room) }"></div>
          </div>
        </div>
      </div>
    </div>

    <!-- 热门活动 -->
    <div class="hui-card">
      <div class="home__section-header">
        <div class="home__section-title">
          <span class="home__section-dot" style="background:#B85C38"></span>
          热门活动
        </div>
        <span class="home__more" @click="$router.push('/activity')">更多</span>
      </div>
      <div class="hui-scroll-x home__activity-scroll">
        <div v-for="act in activities" :key="act.id" class="home__activity-card" @click="$router.push('/activity')">
          <div class="home__activity-img" :style="{ background: getActivityBg(act.tag) }">
            <van-icon :name="act.tag === '古建文化' ? 'shop-o' : act.tag === '体育' ? 'fire-o' : 'calendar-o'" size="28" color="rgba(255,255,255,0.7)" />
          </div>
          <div class="home__activity-info">
            <div class="home__activity-title">{{ act.title }}</div>
            <div class="home__activity-meta">
              <span class="home__activity-tag">{{ act.tag }}</span>
              <span>{{ act.enrolled }}/{{ act.max }}人</span>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- 社区热门话题 -->
    <div class="hui-card">
      <div class="home__section-header">
        <div class="home__section-title">
          <span class="home__section-dot" style="background:#6B8FA0"></span>
          热门话题
        </div>
        <span class="home__more" @click="$router.push('/social')">进入社区</span>
      </div>
      <div class="home__topic-list">
        <div v-for="(topic, i) in topics" :key="topic.id" class="home__topic-item" @click="$router.push('/social')">
          <span :class="['home__topic-rank', { 'home__topic-rank--top': i < 3 }]">{{ i + 1 }}</span>
          <span class="home__topic-name">{{ topic.name }}</span>
          <span v-if="topic.hot" class="home__topic-hot">热</span>
          <span class="home__topic-count">{{ topic.count }}讨论</span>
        </div>
      </div>
    </div>

    <!-- AI推荐入口 -->
    <div class="home__ai-card" @click="$router.push('/ai-recommend')">
      <div class="home__ai-icon">
        <van-icon name="fire-o" size="24" color="#fff" />
      </div>
      <div class="home__ai-info">
        <div class="home__ai-title">营造小匠 AI助手</div>
        <div class="home__ai-desc">拍照识古建 · 古建知识问答 · 个性化推荐</div>
      </div>
      <van-icon name="arrow" size="16" color="#9B8E7E" />
    </div>

    <!-- 古建校园导览 -->
    <div class="hui-card">
      <div class="home__section-header">
        <div class="home__section-title">
          <span class="home__section-dot" style="background:#C89B3C"></span>
          古建校园导览
        </div>
        <span class="home__more" @click="$router.push('/campus-map')">查看全部</span>
      </div>
      <div class="hui-scroll-x home__building-scroll">
        <div v-for="b in buildings" :key="b.id" class="home__building-card" @click="$router.push('/campus-map')">
          <div class="home__building-img" :style="{ background: getBuildingBg(b.era) }">
            <van-icon name="shop-o" size="32" color="rgba(255,255,255,0.6)" />
          </div>
          <div class="home__building-name">{{ b.name }}</div>
          <div class="home__building-era">{{ b.era }}</div>
        </div>
      </div>
    </div>

    <!-- 底部间距 -->
    <div style="height:12px"></div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue'
import { useRouter } from 'vue-router'
import { mockSchedule, mockTodos, mockAnnouncements, mockQuickServices, mockBuildings, mockStudyRooms, mockActivities, mockTopics } from '@/mock'
import { getWeekDay } from '@/utils/theme'
import { useAuthStore } from '@/stores/auth'

const router = useRouter()
const authStore = useAuthStore()

// 管理员权限标识
const isAdmin = computed(() => authStore.isAdmin)

// 课表折叠状态
const scheduleExpanded = ref(true)
// 当前公告索引
const currentAnnouncement = ref(0)
// 公告轮播定时器
let announcementTimer = null
// 实时时钟定时器
let clockTimer = null
// 实时时间
const realTime = ref('')

// 更新实时时间
function updateClock() {
  const now = new Date()
  const h = String(now.getHours()).padStart(2, '0')
  const m = String(now.getMinutes()).padStart(2, '0')
  const s = String(now.getSeconds()).padStart(2, '0')
  realTime.value = `${h}:${m}:${s}`
}

// 今日星期
const weekDay = computed(() => getWeekDay())
// 今日日期
const dateStr = computed(() => {
  const d = new Date()
  return `${d.getMonth() + 1}月${d.getDate()}日`
})
// 今日课程
const todayCoursesList = computed(() => {
  const day = new Date().getDay() || 7
  return mockSchedule.filter(c => c.dayOfWeek === day)
})
// 今日课节数
const todayCourses = computed(() => todayCoursesList.value.length)
// 待办列表
const todos = ref([...mockTodos])
// 已完成待办数
const doneTodos = computed(() => todos.value.filter(t => t.done).length)
// 待完成待办数
const pendingTodos = computed(() => todos.value.filter(t => !t.done).length)
// 待办完成百分比
const todoPercent = computed(() => todos.value.length ? Math.round(doneTodos.value / todos.value.length * 100) : 0)
// 公告
const announcements = ref(mockAnnouncements)
// 快捷服务
const quickServices = mockQuickServices
// 古建
const buildings = mockBuildings
// 自习室
const studyRooms = mockStudyRooms.slice(0, 3)
// 可用座位
const availableSeats = computed(() => mockStudyRooms.reduce((s, r) => s + (r.totalSeats - r.usedSeats), 0))
// 活动
const activities = mockActivities
// 话题
const topics = mockTopics

// 切换待办完成状态
function toggleTodo(item) {
  item.done = !item.done
}

// 滚动到待办区域
function scrollToTodo() {
  const el = document.querySelector('.home__todo-list')
  if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' })
}

// 通知按钮
function onNotify() {
  router.push('/announcement')
}

// 公告点击
function onAnnouncement(item) {
  router.push('/announcement')
}

// 自习室进度条颜色
function getRoomColor(room) {
  const rate = room.usedSeats / room.totalSeats
  if (rate >= 1) return '#B85C38'
  if (rate >= 0.7) return '#C89B3C'
  return '#5B7B7A'
}

// 活动卡片背景
function getActivityBg(tag) {
  const map = { '古建文化': 'linear-gradient(135deg, #C89B3C, #D4B060)', '体育': 'linear-gradient(135deg, #B85C38, #D4764E)', '文化': 'linear-gradient(135deg, #5B7B7A, #7BA3A2)' }
  return map[tag] || 'linear-gradient(135deg, #5B7B7A, #7BA3A2)'
}

// 古建卡片背景
function getBuildingBg(era) {
  const map = { '明代风格': 'linear-gradient(135deg, #3D5A59, #5B7B7A)', '清代风格': 'linear-gradient(135deg, #5B7B7A, #7BA3A2)', '宋式风格': 'linear-gradient(135deg, #C89B3C, #D4B060)', '明清风格': 'linear-gradient(135deg, #B85C38, #D4764E)', '民国风格': 'linear-gradient(135deg, #6B8FA0, #8AB0BF)' }
  return map[era] || 'linear-gradient(135deg, #5B7B7A, #7BA3A2)'
}

// 公告自动轮播 + 实时时钟
onMounted(() => {
  updateClock()
  clockTimer = setInterval(updateClock, 1000)
  announcementTimer = setInterval(() => {
    currentAnnouncement.value = (currentAnnouncement.value + 1) % announcements.value.length
  }, 4000)
})

onUnmounted(() => {
  if (announcementTimer) clearInterval(announcementTimer)
  if (clockTimer) clearInterval(clockTimer)
})
</script>

<style scoped>
.home__hero {
  position: relative;
  overflow: hidden;
}
.home__hero-bg {
  position: absolute;
  top: 0; left: 0; right: 0; bottom: 0;
  background: linear-gradient(135deg, #3D5A59, #5B7B7A);
  pointer-events: none;
}
.home__hero-content {
  position: relative;
  z-index: 1;
  padding: 20px 16px 24px;
  color: #fff;
}
.home__hero-top {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;
}
.home__logo {
  display: flex;
  align-items: center;
  gap: 8px;
}
.home__logo-text {
  width: 36px;
  height: 36px;
  border-radius: 8px;
  background: rgba(255,255,255,0.2);
  display: flex;
  align-items: center;
  justify-content: center;
  font-family: var(--hui-font-display);
  font-size: 20px;
  font-weight: bold;
  border: 1px solid rgba(255,255,255,0.3);
}
.home__brand {
  font-family: var(--hui-font-display);
  font-size: 18px;
  font-weight: 600;
  letter-spacing: 2px;
}
.home__hero-actions {
  display: flex;
  align-items: center;
}
.home__overview {
  display: flex;
  align-items: center;
  gap: 16px;
}
.home__overview-date {
  flex: 1;
}
.home__weekday {
  display: block;
  font-family: var(--hui-font-display);
  font-size: 20px;
  font-weight: 600;
  letter-spacing: 2px;
}
.home__date-str {
  font-size: 13px;
  opacity: 0.8;
  letter-spacing: 1px;
}
.home__realtime {
  display: block;
  font-size: 22px;
  font-weight: 700;
  letter-spacing: 3px;
  margin-top: 4px;
  font-variant-numeric: tabular-nums;
}
.home__overview-stats {
  display: flex;
  align-items: center;
  gap: 12px;
  background: rgba(255,255,255,0.15);
  border-radius: 10px;
  padding: 8px 16px;
}
.home__stat {
  text-align: center;
  cursor: pointer;
  padding: 2px 6px;
  border-radius: 6px;
  transition: background 0.2s;
}
.home__stat:active {
  background: rgba(255,255,255,0.15);
}
.home__stat-num {
  font-size: 20px;
  font-weight: 700;
  font-variant-numeric: tabular-nums;
  letter-spacing: -0.02em;
}
.home__stat-label {
  font-size: 11px;
  opacity: 0.8;
  letter-spacing: 0.05em;
}
.home__stat-divider {
  width: 1px;
  height: 24px;
  background: rgba(255,255,255,0.3);
}

/* 区块头部 */
.home__section-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 12px;
}
.home__section-title {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 15px;
  font-weight: 600;
  color: #3D3229;
  letter-spacing: 0.02em;
}
.home__section-dot {
  width: 6px;
  height: 6px;
  border-radius: 50%;
}
.home__section-count {
  font-size: 12px;
  font-weight: 400;
  color: #9B8E7E;
  letter-spacing: 0.02em;
}
.home__more {
  font-size: 12px;
  color: #9B8E7E;
  letter-spacing: 0.05em;
}

/* 课表 */
.home__schedule-list {
  display: flex;
  flex-direction: column;
  gap: 8px;
}
.home__course-item {
  display: flex;
  align-items: stretch;
  padding: 0 !important;
  overflow: hidden;
  cursor: pointer;
  transition: transform 0.15s;
}
.home__course-item:active {
  transform: scale(0.98);
}
.home__course-left {
  width: 4px;
  border-radius: 0;
  flex-shrink: 0;
}
.home__course-info {
  flex: 1;
  padding: 10px 12px;
}
.home__course-name {
  font-size: 14px;
  font-weight: 500;
  color: #3D3229;
  display: flex;
  align-items: center;
  letter-spacing: 0.02em;
}
.home__course-detail {
  font-size: 12px;
  color: #7A6F62;
  margin-top: 4px;
  letter-spacing: 0.02em;
}
.home__empty-tip {
  text-align: center;
  color: #9B8E7E;
  font-size: 13px;
  padding: 16px 0;
}

/* 待办 */
.home__todo-progress {
  font-size: 12px;
  color: #9B8E7E;
}
.home__todo-bar {
  height: 4px;
  background: #F0EAE0;
  border-radius: 2px;
  margin-bottom: 10px;
  overflow: hidden;
}
.home__todo-bar-fill {
  height: 100%;
  background: #5B7B7A;
  border-radius: 2px;
  transition: width 0.3s;
}
.home__todo-list {
  display: flex;
  flex-direction: column;
  gap: 4px;
}
.home__todo-item {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 6px 0;
}
.home__todo-text {
  font-size: 14px;
  color: #3D3229;
  flex: 1;
}
.home__todo-done {
  text-decoration: line-through;
  color: #9B8E7E;
}

/* 公告 */
.home__announcement {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 8px 0;
}
.home__announcement-text {
  font-size: 13px;
  color: #3D3229;
  flex: 1;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.home__announcement-time {
  font-size: 11px;
  color: #9B8E7E;
  flex-shrink: 0;
}
.home__announcement-dots {
  display: flex;
  justify-content: center;
  gap: 6px;
  margin-top: 8px;
}
.home__dot {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: #E8E0D4;
}
.home__dot--active {
  background: #5B7B7A;
}

/* 快捷服务 */
.home__quick-services {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 12px 0;
}
.home__service-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 6px;
}
.home__service-icon {
  width: 44px;
  height: 44px;
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
}
.home__service-name {
  font-size: 12px;
  color: #3D3229;
}

/* 学习数据 */
.home__study-grid {
  display: flex;
  gap: 10px;
}
.home__study-item {
  flex: 1;
  text-align: center;
  padding: 12px 0;
  background: #F7F3EE;
  border-radius: 10px;
  cursor: pointer;
  transition: all 0.2s;
}
.home__study-item:active {
  transform: scale(0.96);
  background: #F0EAE0;
}
.home__study-num {
  font-size: 22px;
  font-weight: 700;
  color: #5B7B7A;
  font-variant-numeric: tabular-nums;
  letter-spacing: -0.02em;
}
.home__study-label {
  font-size: 11px;
  color: #9B8E7E;
  margin-top: 2px;
  letter-spacing: 0.05em;
}
.home__study-trend {
  font-size: 10px;
  color: #9B8E7E;
  margin-top: 4px;
  letter-spacing: 0.02em;
}
.home__study-trend.up {
  color: #5B7B7A;
}

/* 自习室状态 */
.home__room-list {
  display: flex;
  flex-direction: column;
  gap: 10px;
}
.home__room-item {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 8px 0;
  border-bottom: 1px solid #F0EAE0;
  cursor: pointer;
  transition: background 0.15s;
}
.home__room-item:active {
  background: #F7F3EE;
}
.home__room-item:last-child {
  border-bottom: none;
}
.home__room-info {
  flex: 1;
}
.home__room-name {
  font-size: 14px;
  font-weight: 500;
  color: #3D3229;
}
.home__room-location {
  font-size: 11px;
  color: #9B8E7E;
  margin-top: 2px;
}
.home__room-seats {
  display: flex;
  align-items: baseline;
  gap: 2px;
  margin-right: 8px;
}
.home__room-avail {
  font-size: 18px;
  font-weight: 700;
  color: #5B7B7A;
  font-variant-numeric: tabular-nums;
  letter-spacing: -0.02em;
}
.home__room-avail span {
  font-size: 11px;
  font-weight: 400;
  color: #9B8E7E;
}
.home__room-total {
  font-size: 11px;
  color: #9B8E7E;
}
.home__room-progress {
  width: 48px;
  height: 4px;
  background: #F0EAE0;
  border-radius: 2px;
  overflow: hidden;
}
.home__room-progress-fill {
  height: 100%;
  border-radius: 2px;
  transition: width 0.3s;
}

/* 热门活动 */
.home__activity-scroll {
  gap: 12px;
  padding-bottom: 4px;
}
.home__activity-card {
  flex-shrink: 0;
  width: 200px;
  border-radius: 10px;
  overflow: hidden;
  background: #fff;
  border: 1px solid #E8E0D4;
}
.home__activity-img {
  width: 200px;
  height: 80px;
  display: flex;
  align-items: center;
  justify-content: center;
}
.home__activity-info {
  padding: 8px 10px;
}
.home__activity-title {
  font-size: 13px;
  font-weight: 500;
  color: #3D3229;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.home__activity-meta {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-top: 4px;
  font-size: 11px;
  color: #9B8E7E;
}
.home__activity-tag {
  font-size: 10px;
  padding: 1px 6px;
  border-radius: 4px;
  background: rgba(91,123,122,0.08);
  color: #5B7B7A;
}

/* 社区话题 */
.home__topic-list {
  display: flex;
  flex-direction: column;
  gap: 8px;
}
.home__topic-item {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 4px 0;
}
.home__topic-rank {
  width: 20px;
  height: 20px;
  border-radius: 4px;
  background: #F0EAE0;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 11px;
  font-weight: 600;
  color: #9B8E7E;
  flex-shrink: 0;
}
.home__topic-rank--top {
  background: linear-gradient(135deg, #C89B3C, #D4B060);
  color: #fff;
}
.home__topic-name {
  flex: 1;
  font-size: 13px;
  color: #3D3229;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.home__topic-hot {
  font-size: 10px;
  padding: 1px 5px;
  border-radius: 4px;
  background: rgba(184,92,56,0.08);
  color: #B85C38;
  font-weight: 600;
}
.home__topic-count {
  font-size: 11px;
  color: #9B8E7E;
  flex-shrink: 0;
}

/* AI推荐入口 */
.home__ai-card {
  display: flex;
  align-items: center;
  gap: 12px;
  margin: 0 16px;
  padding: 14px 16px;
  background: linear-gradient(135deg, rgba(91,123,122,0.06), rgba(200,155,60,0.06));
  border: 1px solid #E8E0D4;
  border-radius: 12px;
  cursor: pointer;
  transition: all 0.2s;
}
.home__ai-card:active {
  transform: scale(0.98);
  border-color: #5B7B7A;
}
.home__ai-icon {
  width: 44px;
  height: 44px;
  border-radius: 12px;
  background: linear-gradient(135deg, #5B7B7A, #7BA3A2);
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}
.home__ai-info {
  flex: 1;
}
.home__ai-title {
  font-size: 15px;
  font-weight: 600;
  color: #3D3229;
  letter-spacing: 0.02em;
}
.home__ai-desc {
  font-size: 12px;
  color: #9B8E7E;
  margin-top: 2px;
  letter-spacing: 0.02em;
}

/* 古建导览 */
.home__building-scroll {
  gap: 12px;
  padding-bottom: 4px;
}
.home__building-card {
  flex-shrink: 0;
  width: 120px;
}
.home__building-img {
  width: 120px;
  height: 80px;
  border-radius: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 6px;
}
.home__building-name {
  font-size: 13px;
  font-weight: 500;
  color: #3D3229;
}
.home__building-era {
  font-size: 11px;
  color: #9B8E7E;
}

/* 古建主题增强样式 */
.home__service-icon--highlight {
  box-shadow: 0 0 0 2px #C89B3C44, 0 2px 8px rgba(200,155,60,0.25);
  animation: hui-pulse 2s ease-in-out infinite;
}
.home__todo-sunmao {
  animation: hui-sunmao 0.4s ease;
}
@keyframes hui-sunmao {
  0% { transform: scale(1); }
  30% { transform: scale(1.3) rotate(10deg); }
  60% { transform: scale(0.9) rotate(-5deg); }
  100% { transform: scale(1) rotate(0); }
}
.home__bar--maotou {
  background: linear-gradient(90deg, #5B7B7A, #C89B3C) !important;
  border-radius: 2px;
  position: relative;
}
.home__bar--maotou::after {
  content: '';
  position: absolute;
  right: -2px;
  top: -3px;
  width: 6px;
  height: 10px;
  background: #C89B3C;
  border-radius: 1px;
  clip-path: polygon(0 0, 100% 0, 100% 40%, 50% 100%, 0 40%);
}

/* 管理员入口 - 金色盾牌脉冲动画 */
.home__hero-actions :deep(.van-icon[name="shield-o"]) {
  animation: admin-shield-pulse 2.5s ease-in-out infinite;
  filter: drop-shadow(0 0 4px rgba(200,155,60,0.5));
}
@keyframes admin-shield-pulse {
  0%, 100% { opacity: 1; transform: scale(1); }
  50% { opacity: 0.75; transform: scale(1.1); }
}
</style>
