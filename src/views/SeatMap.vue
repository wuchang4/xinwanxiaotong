<!-- 皖校通 - 座位选择页 -->
<!-- 增加时段选择、预约确认弹窗 -->
<template>
  <div class="seat-map sub-page-content">
    <!-- 顶部 -->
    <div class="seat-map__header hui-gradient-header">
      <van-nav-bar title="座位选择" left-arrow @click-left="$router.back()" background="transparent" />
    </div>

    <!-- 自习室信息 -->
    <div class="hui-card">
      <div class="seat-map__room-name">{{ roomInfo.name || '自习室' }}</div>
      <div class="seat-map__room-info">
        空闲 {{ roomInfo.totalSeats - roomInfo.usedSeats }}/{{ roomInfo.totalSeats }} · 开放 {{ roomInfo.openTime || '07:00-22:00' }}
      </div>
    </div>

    <!-- 日期选择 -->
    <div class="hui-card">
      <div class="seat-map__section-title">选择日期</div>
      <div class="seat-map__date-list">
        <div
          v-for="(d, idx) in dateList"
          :key="idx"
          :class="['seat-map__date-item', { 'seat-map__date-item--active': selectedDate === d.value }]"
          @click="onDateChange(d.value)"
        >
          <div class="seat-map__date-week">{{ d.week }}</div>
          <div class="seat-map__date-day">{{ d.day }}</div>
        </div>
      </div>
    </div>

    <!-- 时段选择 -->
    <div class="hui-card">
      <div class="seat-map__section-title">选择时段</div>
      <div class="seat-map__time-slots">
        <div
          v-for="slot in timeSlots"
          :key="slot.value"
          :class="['seat-map__time-slot', { 'seat-map__time-slot--active': selectedTimeSlot === slot.value, 'seat-map__time-slot--disabled': slot.available === 0 }]"
          @click="onTimeSlotClick(slot)"
        >
          <div class="seat-map__time-slot-label">{{ slot.label }}</div>
          <div class="seat-map__time-slot-avail">余{{ slot.available }}座</div>
        </div>
      </div>
    </div>

    <!-- 座位图例 -->
    <div class="seat-map__legend">
      <div class="seat-map__legend-item">
        <span class="seat-map__legend-dot" style="background:#5B7B7A"></span> 空闲
      </div>
      <div class="seat-map__legend-item">
        <span class="seat-map__legend-dot" style="background:#C89B3C"></span> 已占
      </div>
      <div class="seat-map__legend-item">
        <span class="seat-map__legend-dot" style="background:#5B7B7A;opacity:0.3"></span> 选中
      </div>
      <div class="seat-map__legend-item">
        <span class="seat-map__legend-dot" style="background:#E8E0D4"></span> 不可用
      </div>
    </div>

    <!-- 座位网格 -->
    <div class="hui-card">
      <div class="seat-map__grid">
        <div
          v-for="seat in seats"
          :key="seat.id"
          :class="['seat-map__seat', `seat-map__seat--${seat.status}`, { 'seat-map__seat--selected': selectedSeat === seat.id }]"
          @click="onSeatClick(seat)"
        >
          {{ seat.id }}
        </div>
      </div>
    </div>

    <!-- 底部操作 -->
    <div class="seat-map__bottom">
      <div class="seat-map__selected-info" v-if="selectedSeat && selectedTimeSlot">
        已选：{{ selectedSeat }}号 · {{ selectedTimeSlot }} · {{ selectedDate }}
      </div>
      <div class="seat-map__selected-info" v-else-if="selectedSeat">
        已选座位：{{ selectedSeat }}号（请选择时段）
      </div>
      <van-button block round type="primary" :disabled="!selectedSeat || !selectedTimeSlot" @click="onConfirm">
        确认预约
      </van-button>
    </div>

    <!-- 预约确认弹窗 -->
    <van-dialog
      v-model:show="showConfirm"
      title="确认预约"
      show-cancel-button
      confirm-button-color="#5B7B7A"
      @confirm="onReservationConfirm"
    >
      <div class="seat-map__confirm-content">
        <div class="seat-map__confirm-row">
          <span class="seat-map__confirm-label">自习室</span>
          <span>{{ roomInfo.name }}</span>
        </div>
        <div class="seat-map__confirm-row">
          <span class="seat-map__confirm-label">座位号</span>
          <span>{{ selectedSeat }}号</span>
        </div>
        <div class="seat-map__confirm-row">
          <span class="seat-map__confirm-label">日期</span>
          <span>{{ selectedDate }}</span>
        </div>
        <div class="seat-map__confirm-row">
          <span class="seat-map__confirm-label">时段</span>
          <span>{{ selectedTimeSlot }}</span>
        </div>
        <div class="seat-map__confirm-tip">预约后请在规定时间内签到，否则将记为违约</div>
      </div>
    </van-dialog>

    <!-- 高可见度预约成功确认弹窗 -->
    <AppointmentConfirm
      v-model:visible="showSuccessDialog"
      :data="successData"
      @confirm="onSuccessConfirm"
    />
  </div>
</template>

<script setup>
import { ref, onMounted, computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { studyRoomAPI } from '@/utils/api'
import { showToast } from 'vant'
import AppointmentConfirm from '@/components/AppointmentConfirm.vue'

const route = useRoute()
const router = useRouter()

// 自习室信息
const roomInfo = ref({
  id: Number(route.query.roomId) || 1,
  name: route.query.roomName || '徽学楼自习室A',
  totalSeats: 120,
  usedSeats: 45,
  openTime: '07:00-22:00',
})

// 日期列表（今天起7天）
const dateList = ref([])
const selectedDate = ref('')

// 时段列表
const timeSlots = ref([
  { label: '08:00-10:00', value: '08:00-10:00', available: 15 },
  { label: '10:00-12:00', value: '10:00-12:00', available: 10 },
  { label: '14:00-16:00', value: '14:00-16:00', available: 12 },
  { label: '16:00-18:00', value: '16:00-18:00', available: 8 },
  { label: '19:00-21:00', value: '19:00-21:00', available: 5 },
])
const selectedTimeSlot = ref('')

// 座位数据
const seats = ref([])
const selectedSeat = ref(null)

// 预约确认弹窗
const showConfirm = ref(false)

// 高可见度预约成功弹窗
const showSuccessDialog = ref(false)
const successData = ref({ roomName: '', seat: '', date: '', timeSlot: '' })

// 初始化日期列表
function initDateList() {
  const days = ['周日', '周一', '周二', '周三', '周四', '周五', '周六']
  const list = []
  for (let i = 0; i < 7; i++) {
    const d = new Date()
    d.setDate(d.getDate() + i)
    const month = String(d.getMonth() + 1).padStart(2, '0')
    const day = String(d.getDate()).padStart(2, '0')
    list.push({
      value: `${d.getFullYear()}-${month}-${day}`,
      week: i === 0 ? '今天' : i === 1 ? '明天' : days[d.getDay()],
      day: `${month}/${day}`,
    })
  }
  dateList.value = list
  selectedDate.value = list[0].value
}

// 日期切换
function onDateChange(date) {
  selectedDate.value = date
  // 重新加载可用性数据
  loadAvailability()
}

// 时段点击
function onTimeSlotClick(slot) {
  if (slot.available === 0) {
    showToast('该时段已满')
    return
  }
  selectedTimeSlot.value = slot.value
  // 重新加载座位数据
  loadSeats()
}

// 加载可用性数据
async function loadAvailability() {
  try {
    const data = await studyRoomAPI.getAvailability(roomInfo.value.id, selectedDate.value)
    timeSlots.value = data.map(item => ({
      label: item.slot,
      value: item.slot,
      available: item.available,
    }))
  } catch (e) {
    // 使用默认数据
  }
}

// 加载座位数据
async function loadSeats() {
  try {
    seats.value = await studyRoomAPI.getSeats(roomInfo.value.id)
  } catch (e) {
    // 生成默认座位
    const list = []
    for (let i = 1; i <= 40; i++) {
      const rand = Math.random()
      let status = 'free'
      if (rand < 0.35) status = 'occupied'
      else if (rand < 0.4) status = 'disabled'
      list.push({ id: i, roomId: roomInfo.value.id, status })
    }
    seats.value = list
  }
}

// 加载自习室详情
async function loadRoomDetail() {
  try {
    const data = await studyRoomAPI.getDetail(roomInfo.value.id)
    roomInfo.value = data
  } catch (e) {
    // 使用默认信息
  }
}

// 点击座位
function onSeatClick(seat) {
  if (seat.status === 'occupied') {
    showToast('该座位已被占用')
    return
  }
  if (seat.status === 'disabled') {
    showToast('该座位不可用')
    return
  }
  selectedSeat.value = selectedSeat.value === seat.id ? null : seat.id
}

// 确认预约（打开弹窗）
function onConfirm() {
  if (!selectedSeat.value) {
    showToast('请选择座位')
    return
  }
  if (!selectedTimeSlot.value) {
    showToast('请选择时段')
    return
  }
  showConfirm.value = true
}

// 确认预约提交
async function onReservationConfirm() {
  try {
    await studyRoomAPI.createReservation({
      roomId: roomInfo.value.id,
      roomName: roomInfo.value.name,
      seat: String(selectedSeat.value),
      date: selectedDate.value,
      timeSlot: selectedTimeSlot.value,
    })
    // 填充成功弹窗数据并显示高可见度确认弹窗
    successData.value = {
      roomName: roomInfo.value.name,
      seat: String(selectedSeat.value),
      date: selectedDate.value,
      timeSlot: selectedTimeSlot.value,
    }
    showSuccessDialog.value = true
  } catch (error) {
    showToast(error.message || '预约失败')
  }
}

// 预约成功弹窗确认回调
function onSuccessConfirm() {
  router.back()
}

// 页面初始化
onMounted(() => {
  initDateList()
  loadRoomDetail()
  loadAvailability()
  loadSeats()
})
</script>

<style scoped>
.seat-map__header {
  padding: 0 16px 16px;
}
.seat-map__room-name {
  font-size: 16px;
  font-weight: 600;
  color: #3D3229;
}
.seat-map__room-info {
  font-size: 13px;
  color: #9B8E7E;
  margin-top: 4px;
}
.seat-map__section-title {
  font-size: 14px;
  font-weight: 600;
  color: #3D3229;
  margin-bottom: 10px;
}

/* 日期选择 */
.seat-map__date-list {
  display: flex;
  gap: 8px;
  overflow-x: auto;
  scrollbar-width: none;
}
.seat-map__date-list::-webkit-scrollbar {
  display: none;
}
.seat-map__date-item {
  flex-shrink: 0;
  width: 52px;
  padding: 8px 0;
  text-align: center;
  border-radius: 8px;
  background: #F7F3EE;
  border: 1px solid #E8E0D4;
  cursor: pointer;
}
.seat-map__date-item--active {
  background: rgba(91,123,122,0.1);
  border-color: #5B7B7A;
}
.seat-map__date-week {
  font-size: 11px;
  color: #9B8E7E;
}
.seat-map__date-item--active .seat-map__date-week {
  color: #5B7B7A;
}
.seat-map__date-day {
  font-size: 13px;
  font-weight: 500;
  color: #3D3229;
  margin-top: 2px;
}

/* 时段选择 */
.seat-map__time-slots {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 8px;
}
.seat-map__time-slot {
  text-align: center;
  padding: 10px 0;
  border-radius: 8px;
  background: #F7F3EE;
  border: 1px solid #E8E0D4;
  cursor: pointer;
  transition: all 0.2s;
}
.seat-map__time-slot--active {
  background: rgba(91,123,122,0.1);
  border-color: #5B7B7A;
}
.seat-map__time-slot--disabled {
  opacity: 0.5;
  cursor: not-allowed;
}
.seat-map__time-slot-label {
  font-size: 13px;
  font-weight: 500;
  color: #3D3229;
}
.seat-map__time-slot--active .seat-map__time-slot-label {
  color: #5B7B7A;
}
.seat-map__time-slot-avail {
  font-size: 11px;
  color: #9B8E7E;
  margin-top: 2px;
}

/* 图例 */
.seat-map__legend {
  display: flex;
  justify-content: center;
  gap: 16px;
  padding: 8px 16px;
}
.seat-map__legend-item {
  display: flex;
  align-items: center;
  gap: 4px;
  font-size: 12px;
  color: #7A6F62;
}
.seat-map__legend-dot {
  width: 10px;
  height: 10px;
  border-radius: 3px;
}

/* 座位网格 */
.seat-map__grid {
  display: grid;
  grid-template-columns: repeat(8, 1fr);
  gap: 8px;
}
.seat-map__seat {
  aspect-ratio: 1;
  border-radius: 6px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 11px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.2s;
}
.seat-map__seat--free {
  background: rgba(91,123,122,0.1);
  color: #5B7B7A;
  border: 1px solid rgba(91,123,122,0.2);
}
.seat-map__seat--occupied {
  background: rgba(200,155,60,0.1);
  color: #C89B3C;
  border: 1px solid rgba(200,155,60,0.2);
}
.seat-map__seat--disabled {
  background: #F0EAE0;
  color: #D4C8B8;
  border: 1px solid #E8E0D4;
}
.seat-map__seat--selected {
  background: #5B7B7A !important;
  color: #fff !important;
  border-color: #5B7B7A !important;
  opacity: 1 !important;
  transform: scale(1.05);
}

/* 底部 */
.seat-map__bottom {
  padding: 16px;
  background: #fff;
  border-top: 1px solid #F0EAE0;
}
.seat-map__selected-info {
  text-align: center;
  font-size: 14px;
  color: #5B7B7A;
  font-weight: 500;
  margin-bottom: 12px;
}

/* 确认弹窗 */
.seat-map__confirm-content {
  padding: 8px 16px;
}
.seat-map__confirm-row {
  display: flex;
  justify-content: space-between;
  padding: 8px 0;
  border-bottom: 1px solid #F0EAE0;
  font-size: 14px;
  color: #3D3229;
}
.seat-map__confirm-label {
  color: #9B8E7E;
}
.seat-map__confirm-tip {
  margin-top: 12px;
  font-size: 12px;
  color: #B85C38;
  text-align: center;
}
</style>
