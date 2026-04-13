<!-- 皖校通 - 自习室预约页 -->
<!-- 增强功能：违约检查、座位实时更新、传递roomId到SeatMap -->
<template>
  <div class="study-rooms sub-page-content">
    <!-- 顶部 -->
    <div class="study-rooms__header hui-gradient-header">
      <van-nav-bar title="自习室预约" left-arrow @click-left="$router.back()" background="transparent" />
      <div class="study-rooms__header-actions">
        <van-button size="small" round @click="$router.push('/my-reservations')" style="background:rgba(255,255,255,0.2);border:1px solid rgba(255,255,255,0.5);color:#fff">
          我的预约
        </van-button>
      </div>
    </div>

    <!-- 统计 -->
    <div class="study-rooms__stats">
      <div class="study-rooms__stat-item">
        <span class="study-rooms__stat-num">{{ rooms.length }}</span>
        <span class="study-rooms__stat-label">自习室</span>
      </div>
      <div class="study-rooms__stat-item">
        <span class="study-rooms__stat-num">{{ availableSeats }}</span>
        <span class="study-rooms__stat-label">可用座位</span>
      </div>
      <div class="study-rooms__stat-item">
        <span class="study-rooms__stat-num">{{ freeRooms }}</span>
        <span class="study-rooms__stat-label">空闲</span>
      </div>
    </div>

    <!-- 筛选标签 -->
    <div class="study-rooms__filter">
      <span
        v-for="f in filters"
        :key="f"
        :class="['study-rooms__filter-tag', { 'study-rooms__filter-tag--active': activeFilter === f }]"
        @click="activeFilter = f"
      >{{ f }}</span>
    </div>

    <!-- 自习室卡片列表 -->
    <div v-for="room in filteredRooms" :key="room.id" class="hui-card study-rooms__card">
      <div class="study-rooms__card-header">
        <div class="study-rooms__card-name">
          {{ room.name }}
          <span class="hui-tag hui-tag--gold">{{ room.tag }}</span>
        </div>
        <span :class="['study-rooms__status', `study-rooms__status--${getStatusType(room.status)}`]">
          {{ room.status }}
        </span>
      </div>
      <div class="study-rooms__card-location">
        <van-icon name="location-o" size="14" color="#9B8E7E" /> {{ room.location }}
      </div>
      <div class="study-rooms__card-rating">
        <van-rate v-model="room.rating" :size="12" color="#C89B3C" void-color="#E8E0D4" allow-half readonly />
        <span class="study-rooms__rating-text">{{ room.rating }}</span>
      </div>
      <div class="study-rooms__card-facilities">
        <span v-for="f in room.facilities" :key="f" class="study-rooms__facility-tag">{{ f }}</span>
      </div>
      <div class="study-rooms__card-info">
        <div class="study-rooms__info-item">
          <span class="study-rooms__info-label">座位</span>
          <span class="study-rooms__info-value">{{ room.usedSeats }}/{{ room.totalSeats }}</span>
        </div>
        <div class="study-rooms__info-item">
          <span class="study-rooms__info-label">使用率</span>
          <span class="study-rooms__info-value">{{ Math.round(room.usedSeats / room.totalSeats * 100) }}%</span>
        </div>
        <div class="study-rooms__info-item">
          <span class="study-rooms__info-label">开放</span>
          <span class="study-rooms__info-value">{{ room.openTime }}</span>
        </div>
      </div>
      <!-- 使用率进度条 -->
      <div class="study-rooms__progress">
        <div class="study-rooms__progress-bar" :style="{ width: (room.usedSeats / room.totalSeats * 100) + '%', background: getProgressColor(room) }"></div>
      </div>
      <div class="study-rooms__card-actions">
        <van-button size="small" plain round color="#5B7B7A" @click="onSelectSeat(room)">选座预约</van-button>
        <van-button size="small" round type="primary" @click="onQuickBook(room)">快速预约</van-button>
      </div>
    </div>

    <!-- 快速预约弹窗 -->
    <van-popup v-model:show="showQuickBook" position="bottom" round :style="{ maxHeight: '60%' }">
      <div class="study-rooms__quick-book">
        <div class="study-rooms__quick-book-header">
          <span @click="showQuickBook = false">取消</span>
          <span class="study-rooms__quick-book-title">快速预约</span>
          <van-button size="small" round type="primary" @click="onBookConfirm">确认</van-button>
        </div>
        <div class="study-rooms__quick-book-room">{{ selectedRoom?.name }}</div>
        <div class="study-rooms__time-slots">
          <div
            v-for="slot in timeSlots"
            :key="slot"
            :class="['study-rooms__time-slot', { 'study-rooms__time-slot--active': selectedSlot === slot }]"
            @click="selectedSlot = slot"
          >{{ slot }}</div>
        </div>
      </div>
    </van-popup>

    <!-- 高可见度预约成功确认弹窗 -->
    <AppointmentConfirm
      v-model:visible="showSuccessDialog"
      :data="successData"
      @confirm="onSuccessConfirm"
    />
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth'
import { studyRoomAPI } from '@/utils/api'
import { showToast, showDialog } from 'vant'
import AppointmentConfirm from '@/components/AppointmentConfirm.vue'

const route = useRoute()
const router = useRouter()
const authStore = useAuthStore()

// 自习室列表
const rooms = ref([])
const activeFilter = ref('全部')
const filters = ['全部', '空闲', '紧张', '已满']

// 快速预约
const showQuickBook = ref(false)
const selectedRoom = ref(null)
const selectedSlot = ref('')
const timeSlots = ['08:00-10:00', '10:00-12:00', '14:00-16:00', '16:00-18:00', '19:00-21:00']

// 高可见度预约成功弹窗
const showSuccessDialog = ref(false)
const successData = ref({ roomName: '', seat: '', date: '', timeSlot: '' })

// 可用座位
const availableSeats = computed(() => rooms.value.reduce((sum, r) => sum + (r.totalSeats - r.usedSeats), 0))
// 空闲自习室数
const freeRooms = computed(() => rooms.value.filter(r => r.status === '空闲').length)

// 过滤自习室（支持按建筑名筛选）
const filteredRooms = computed(() => {
  let list = rooms.value
  // 如果URL有building参数，按建筑名过滤
  const building = route.query.building
  if (building) {
    list = list.filter(r => r.location.includes(building) || r.name.includes(building))
  }
  // 按状态过滤
  if (activeFilter.value !== '全部') {
    list = list.filter(r => r.status === activeFilter.value)
  }
  return list
})

// 状态类型
function getStatusType(status) {
  const map = { '空闲': 'free', '紧张': 'busy', '已满': 'full' }
  return map[status] || 'free'
}

// 进度条颜色
function getProgressColor(room) {
  const rate = room.usedSeats / room.totalSeats
  if (rate >= 1) return '#B85C38'
  if (rate >= 0.7) return '#C89B3C'
  return '#5B7B7A'
}

// 检查用户是否被限制
function checkUserRestriction() {
  const user = authStore.user
  if (!user) {
    showToast('请先登录')
    router.push('/login')
    return true
  }
  if (user.isBlacklisted) {
    showToast('账号已被拉黑，无法预约')
    return true
  }
  if (user.restrictionEnd) {
    const endDate = new Date(user.restrictionEnd)
    if (new Date() < endDate) {
      showDialog({
        title: '预约受限',
        message: `因违约惩罚，${user.restrictionEnd}前无法预约自习室`,
        confirmButtonColor: '#5B7B7A',
      })
      return true
    }
  }
  return false
}

// 选座预约 - 传递roomId到SeatMap
function onSelectSeat(room) {
  if (checkUserRestriction()) return
  router.push(`/seat-map?roomId=${room.id}&roomName=${encodeURIComponent(room.name)}`)
}

// 快速预约
function onQuickBook(room) {
  if (checkUserRestriction()) return
  if (room.status === '已满') {
    showToast('该自习室已满')
    return
  }
  selectedRoom.value = room
  selectedSlot.value = ''
  showQuickBook.value = true
}

// 确认快速预约
async function onBookConfirm() {
  if (!selectedSlot.value) {
    showToast('请选择时间段')
    return
  }
  try {
    // 自动分配座位
    const assignResult = await studyRoomAPI.autoAssignSeat({
      roomId: selectedRoom.value.id,
      roomName: selectedRoom.value.name,
    })
    // 创建预约
    await studyRoomAPI.createReservation({
      roomId: selectedRoom.value.id,
      roomName: selectedRoom.value.name,
      seat: assignResult.seat,
      date: new Date().toISOString().split('T')[0],
      timeSlot: selectedSlot.value,
    })
    // 显示高可见度确认弹窗（替代原来的小toast）
    successData.value = {
      roomName: selectedRoom.value.name,
      seat: assignResult.seat,
      date: new Date().toISOString().split('T')[0],
      timeSlot: selectedSlot.value,
    }
    showQuickBook.value = false
    showSuccessDialog.value = true
  } catch (error) {
    showToast(error.message || '预约失败')
  }
}

// 预约成功弹窗确认回调
function onSuccessConfirm() {
  loadRooms()
}

// 加载自习室列表
async function loadRooms() {
  try {
    rooms.value = await studyRoomAPI.getList()
  } catch (e) {
    // 使用空列表
    rooms.value = []
  }
}

// 页面加载
onMounted(() => {
  loadRooms()
})
</script>

<style scoped>
.study-rooms__header {
  padding: 0 16px 16px;
}
.study-rooms__header-actions {
  display: flex;
  justify-content: flex-end;
  margin-top: 8px;
}

/* 统计 */
.study-rooms__stats {
  display: flex;
  background: #fff;
  margin: 12px 16px;
  border-radius: 12px;
  padding: 16px 0;
  box-shadow: 0 2px 8px rgba(61,50,41,0.06);
}
.study-rooms__stat-item {
  flex: 1;
  text-align: center;
}
.study-rooms__stat-num {
  display: block;
  font-size: 22px;
  font-weight: 700;
  color: #5B7B7A;
}
.study-rooms__stat-label {
  font-size: 12px;
  color: #9B8E7E;
}

/* 筛选 */
.study-rooms__filter {
  display: flex;
  gap: 8px;
  padding: 0 16px 12px;
}
.study-rooms__filter-tag {
  padding: 4px 14px;
  border-radius: 14px;
  font-size: 13px;
  color: #7A6F62;
  background: #F7F3EE;
  border: 1px solid #E8E0D4;
}
.study-rooms__filter-tag--active {
  background: #5B7B7A;
  color: #fff;
  border-color: #5B7B7A;
}

/* 卡片 */
.study-rooms__card {
  padding: 14px 16px;
}
.study-rooms__card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 6px;
}
.study-rooms__card-name {
  font-size: 15px;
  font-weight: 600;
  color: #3D3229;
  display: flex;
  align-items: center;
  gap: 6px;
}
.study-rooms__status {
  font-size: 12px;
  padding: 2px 10px;
  border-radius: 10px;
}
.study-rooms__status--free {
  color: #5B7B7A;
  background: rgba(91,123,122,0.08);
}
.study-rooms__status--busy {
  color: #C89B3C;
  background: rgba(200,155,60,0.08);
}
.study-rooms__status--full {
  color: #B85C38;
  background: rgba(184,92,56,0.08);
}
.study-rooms__card-location {
  font-size: 12px;
  color: #9B8E7E;
  display: flex;
  align-items: center;
  gap: 4px;
  margin-bottom: 6px;
}
.study-rooms__card-rating {
  display: flex;
  align-items: center;
  gap: 4px;
  margin-bottom: 8px;
}
.study-rooms__rating-text {
  font-size: 12px;
  color: #C89B3C;
}
.study-rooms__card-facilities {
  display: flex;
  gap: 6px;
  margin-bottom: 8px;
}
.study-rooms__facility-tag {
  font-size: 11px;
  padding: 2px 8px;
  border-radius: 4px;
  background: #F7F3EE;
  color: #7A6F62;
  border: 1px solid #E8E0D4;
}
.study-rooms__card-info {
  display: flex;
  gap: 16px;
  margin-bottom: 8px;
}
.study-rooms__info-item {
  font-size: 12px;
}
.study-rooms__info-label {
  color: #9B8E7E;
  margin-right: 4px;
}
.study-rooms__info-value {
  color: #3D3229;
  font-weight: 500;
}
.study-rooms__progress {
  height: 4px;
  background: #F0EAE0;
  border-radius: 2px;
  margin-bottom: 12px;
  overflow: hidden;
}
.study-rooms__progress-bar {
  height: 100%;
  border-radius: 2px;
  transition: width 0.3s;
}
.study-rooms__card-actions {
  display: flex;
  gap: 8px;
  justify-content: flex-end;
}

/* 快速预约弹窗 */
.study-rooms__quick-book {
  padding: 16px;
}
.study-rooms__quick-book-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 16px;
  font-size: 14px;
  color: #7A6F62;
}
.study-rooms__quick-book-title {
  font-size: 16px;
  font-weight: 600;
  color: #3D3229;
}
.study-rooms__quick-book-room {
  font-size: 15px;
  font-weight: 500;
  color: #3D3229;
  margin-bottom: 12px;
}
.study-rooms__time-slots {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 8px;
}
.study-rooms__time-slot {
  text-align: center;
  padding: 8px 0;
  border-radius: 8px;
  font-size: 13px;
  color: #7A6F62;
  background: #F7F3EE;
  border: 1px solid #E8E0D4;
}
.study-rooms__time-slot--active {
  background: rgba(91,123,122,0.08);
  color: #5B7B7A;
  border-color: #5B7B7A;
}
</style>
