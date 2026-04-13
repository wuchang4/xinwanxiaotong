<!-- 皖校通 - 我的预约页 -->
<!-- 完整预约管理：状态筛选、签到、取消、违约提示 -->
<template>
  <div class="my-reservations sub-page-content">
    <!-- 顶部 -->
    <div class="my-reservations__header hui-gradient-header">
      <van-nav-bar title="我的预约" left-arrow @click-left="$router.back()" background="transparent" />
    </div>

    <!-- 违约警告 -->
    <div v-if="user && user.violations > 0" class="my-reservations__violation-warn">
      <van-icon name="warning-o" size="16" color="#B85C38" />
      <span>当前违约{{ user.violations }}次{{ getViolationTip(user.violations) }}</span>
    </div>

    <!-- 状态筛选 -->
    <div class="my-reservations__filter">
      <span
        v-for="f in statusFilters"
        :key="f.value"
        :class="['my-reservations__filter-tag', { 'my-reservations__filter-tag--active': activeFilter === f.value }]"
        @click="activeFilter = f.value"
      >{{ f.label }}</span>
    </div>

    <!-- 预约列表 -->
    <div v-for="r in filteredReservations" :key="r.id" class="hui-card my-reservations__card">
      <div class="my-reservations__card-header">
        <span class="my-reservations__room">{{ r.roomName }}</span>
        <span :class="['my-reservations__status', `my-reservations__status--${getStatusClass(r.status)}`]">
          {{ r.status }}
        </span>
      </div>
      <div class="my-reservations__info">
        <div><van-icon name="location-o" size="14" color="#9B8E7E" /> 座位：{{ r.seat }}号</div>
        <div><van-icon name="calendar-o" size="14" color="#9B8E7E" /> {{ r.date }}</div>
        <div><van-icon name="clock-o" size="14" color="#9B8E7E" /> {{ r.timeSlot }}</div>
      </div>
      <!-- 操作按钮 -->
      <div class="my-reservations__actions">
        <!-- 待签到：显示签到按钮 -->
        <van-button v-if="r.status === '待签到'" size="small" round type="primary" @click="onCheckin(r)">
          签到
        </van-button>
        <!-- 待签到：显示取消按钮 -->
        <van-button v-if="r.status === '待签到'" size="small" plain round color="#B85C38" @click="onCancel(r)">
          取消预约
        </van-button>
        <!-- 未签到：显示违约警告 -->
        <div v-if="r.status === '未签到'" class="my-reservations__missed-warn">
          <van-icon name="warning-o" size="14" color="#B85C38" /> 未按时签到，已记违约
        </div>
      </div>
    </div>

    <!-- 空状态 -->
    <div v-if="filteredReservations.length === 0" class="hui-empty">
      <van-icon name="bookmark-o" class="hui-empty__icon" />
      <span>{{ activeFilter === '全部' ? '暂无预约记录' : '暂无' + activeFilter + '的预约' }}</span>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useAuthStore } from '@/stores/auth'
import { studyRoomAPI } from '@/utils/api'
import { showToast, showDialog } from 'vant'

const authStore = useAuthStore()
const user = computed(() => authStore.user)

// 预约列表
const reservations = ref([])
const activeFilter = ref('全部')

// 状态筛选选项
const statusFilters = [
  { label: '全部', value: '全部' },
  { label: '待签到', value: '待签到' },
  { label: '使用中', value: '使用中' },
  { label: '已完成', value: '已完成' },
  { label: '已取消', value: '已取消' },
  { label: '未签到', value: '未签到' },
]

// 过滤后的预约
const filteredReservations = computed(() => {
  if (activeFilter.value === '全部') return reservations.value
  return reservations.value.filter(r => r.status === activeFilter.value)
})

// 获取状态样式类名
function getStatusClass(status) {
  const map = {
    '待签到': 'pending',
    '使用中': 'active',
    '已完成': 'done',
    '已取消': 'cancelled',
    '未签到': 'missed',
  }
  return map[status] || 'done'
}

// 获取违约惩罚提示
function getViolationTip(violations) {
  if (violations >= 7) return '，已被永久限制预约'
  if (violations >= 5) return '，限制预约3天'
  if (violations >= 3) return '，限制预约1天'
  return ''
}

// 签到
async function onCheckin(r) {
  try {
    await studyRoomAPI.checkin(r.id)
    showToast('签到成功')
    // 刷新列表
    await loadReservations()
    // 刷新用户数据
    authStore.refreshUser()
  } catch (error) {
    showToast(error.message || '签到失败')
  }
}

// 取消预约
function onCancel(r) {
  showDialog({
    title: '提示',
    message: '确定取消预约？取消后座位将释放给其他同学。',
    showCancelButton: true,
    confirmButtonColor: '#5B7B7A',
  }).then(async () => {
    try {
      await studyRoomAPI.cancelReservation(r.id)
      showToast('已取消预约')
      await loadReservations()
    } catch (error) {
      showToast(error.message || '取消失败')
    }
  }).catch(() => {})
}

// 加载预约列表
async function loadReservations() {
  try {
    reservations.value = await studyRoomAPI.getMyReservations()
    // 按创建时间倒序排列
    reservations.value.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
  } catch (e) {
    reservations.value = []
  }
}

// 页面加载
onMounted(() => {
  loadReservations()
})
</script>

<style scoped>
.my-reservations__header {
  padding: 0 16px 16px;
}

/* 违约警告 */
.my-reservations__violation-warn {
  display: flex;
  align-items: center;
  gap: 6px;
  margin: 12px 16px;
  padding: 10px 14px;
  background: rgba(184,92,56,0.08);
  border-radius: 8px;
  font-size: 13px;
  color: #B85C38;
}

/* 状态筛选 */
.my-reservations__filter {
  display: flex;
  gap: 8px;
  padding: 0 16px 12px;
  overflow-x: auto;
  scrollbar-width: none;
}
.my-reservations__filter::-webkit-scrollbar {
  display: none;
}
.my-reservations__filter-tag {
  flex-shrink: 0;
  padding: 4px 14px;
  border-radius: 14px;
  font-size: 13px;
  color: #7A6F62;
  background: #F7F3EE;
  border: 1px solid #E8E0D4;
}
.my-reservations__filter-tag--active {
  background: #5B7B7A;
  color: #fff;
  border-color: #5B7B7A;
}

/* 预约卡片 */
.my-reservations__card {
  padding: 14px 16px;
}
.my-reservations__card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 8px;
}
.my-reservations__room {
  font-size: 15px;
  font-weight: 600;
  color: #3D3229;
}
.my-reservations__status {
  font-size: 12px;
  padding: 2px 10px;
  border-radius: 10px;
}
.my-reservations__status--pending {
  color: #C89B3C;
  background: rgba(200,155,60,0.08);
}
.my-reservations__status--active {
  color: #5B7B7A;
  background: rgba(91,123,122,0.08);
}
.my-reservations__status--done {
  color: #9B8E7E;
  background: #F0EAE0;
}
.my-reservations__status--cancelled {
  color: #9B8E7E;
  background: #F0EAE0;
}
.my-reservations__status--missed {
  color: #B85C38;
  background: rgba(184,92,56,0.08);
}
.my-reservations__info {
  display: flex;
  flex-direction: column;
  gap: 4px;
  font-size: 13px;
  color: #7A6F62;
}
.my-reservations__info div {
  display: flex;
  align-items: center;
  gap: 4px;
}
.my-reservations__actions {
  display: flex;
  justify-content: flex-end;
  align-items: center;
  gap: 8px;
  margin-top: 8px;
  padding-top: 8px;
  border-top: 1px solid #F0EAE0;
}

/* 未签到警告 */
.my-reservations__missed-warn {
  display: flex;
  align-items: center;
  gap: 4px;
  font-size: 12px;
  color: #B85C38;
}
</style>
