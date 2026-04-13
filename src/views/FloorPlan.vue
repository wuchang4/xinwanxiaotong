<!-- 皖校通 - 楼层平面图页面 -->
<!-- 楼层选择器 + 自习室列表 + 利用率进度条 -->
<template>
  <div class="floor-plan sub-page-content">
    <!-- 顶部 -->
    <div class="floor-plan__header hui-gradient-header">
      <van-nav-bar title="楼层平面图" left-arrow @click-left="$router.back()" background="transparent" />
    </div>

    <!-- 建筑名称 -->
    <div class="hui-card">
      <div class="floor-plan__building-name">{{ buildingName }}</div>
      <div class="floor-plan__building-desc">共 {{ floors.length }} 层，{{ totalRooms }} 个自习室</div>
    </div>

    <!-- 楼层选择器 -->
    <div class="floor-plan__floor-selector">
      <div
        v-for="floor in floors"
        :key="floor.id"
        :class="['floor-plan__floor-btn', { 'floor-plan__floor-btn--active': selectedFloor === floor.id }]"
        @click="selectedFloor = floor.id"
      >
        {{ floor.name }}
      </div>
    </div>

    <!-- 当前楼层自习室列表 -->
    <div v-if="currentFloor">
      <div v-for="room in currentFloor.rooms" :key="room.id" class="hui-card floor-plan__room-card">
        <div class="floor-plan__room-header">
          <div class="floor-plan__room-name">{{ room.name }}</div>
          <span class="floor-plan__room-area">{{ room.area }}</span>
        </div>
        <div class="floor-plan__room-stats">
          <div class="floor-plan__room-stat">
            <span class="floor-plan__room-stat-label">总座位</span>
            <span class="floor-plan__room-stat-value">{{ room.totalSeats }}</span>
          </div>
          <div class="floor-plan__room-stat">
            <span class="floor-plan__room-stat-label">可用</span>
            <span class="floor-plan__room-stat-value" style="color:#5B7B7A">{{ room.totalSeats - room.usedSeats }}</span>
          </div>
          <div class="floor-plan__room-stat">
            <span class="floor-plan__room-stat-label">利用率</span>
            <span class="floor-plan__room-stat-value" :style="{ color: getUtilizationColor(room.utilizationRate) }">
              {{ room.utilizationRate }}%
            </span>
          </div>
        </div>
        <!-- 利用率进度条 -->
        <div class="floor-plan__progress">
          <div
            class="floor-plan__progress-bar"
            :style="{ width: room.utilizationRate + '%', background: getUtilizationColor(room.utilizationRate) }"
          ></div>
        </div>
        <!-- 查看座位按钮 -->
        <van-button size="small" round type="primary" block @click="onViewSeatMap(room)">
          选择座位
        </van-button>
      </div>

      <!-- 空状态 -->
      <div v-if="currentFloor.rooms.length === 0" class="hui-empty">
        <van-icon name="shop-o" class="hui-empty__icon" />
        <span>该楼层暂无自习室</span>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { mockFloors } from '@/mock'

const route = useRoute()
const router = useRouter()

// 建筑名称（从URL参数获取）
const buildingName = ref(decodeURIComponent(route.query.building || '徽学楼'))

// 楼层数据
const floors = ref(mockFloors)
const selectedFloor = ref(1)

// 总自习室数
const totalRooms = computed(() => floors.value.reduce((sum, f) => sum + f.rooms.length, 0))

// 当前楼层
const currentFloor = computed(() => floors.value.find(f => f.id === selectedFloor.value))

// 获取利用率颜色
function getUtilizationColor(rate) {
  if (rate >= 90) return '#B85C38'
  if (rate >= 70) return '#C89B3C'
  return '#5B7B7A'
}

// 查看座位选择页
function onViewSeatMap(room) {
  router.push(`/seat-map?roomId=${room.id}&roomName=${encodeURIComponent(room.name)}`)
}

// 页面加载
onMounted(() => {
  // 默认选中第一层
  if (floors.value.length > 0) {
    selectedFloor.value = floors.value[0].id
  }
})
</script>

<style scoped>
.floor-plan__header {
  padding: 0 16px 16px;
}

/* 建筑信息 */
.floor-plan__building-name {
  font-size: 18px;
  font-weight: 700;
  color: #3D3229;
}
.floor-plan__building-desc {
  font-size: 13px;
  color: #9B8E7E;
  margin-top: 4px;
}

/* 楼层选择器 */
.floor-plan__floor-selector {
  display: flex;
  gap: 8px;
  padding: 0 16px 12px;
  overflow-x: auto;
  scrollbar-width: none;
}
.floor-plan__floor-selector::-webkit-scrollbar {
  display: none;
}
.floor-plan__floor-btn {
  flex-shrink: 0;
  padding: 8px 18px;
  border-radius: 8px;
  font-size: 14px;
  font-weight: 500;
  color: #7A6F62;
  background: #fff;
  border: 1px solid #E8E0D4;
  box-shadow: 0 2px 8px rgba(61,50,41,0.06);
  cursor: pointer;
  transition: all 0.2s;
}
.floor-plan__floor-btn--active {
  background: #5B7B7A;
  color: #fff;
  border-color: #5B7B7A;
}

/* 自习室卡片 */
.floor-plan__room-card {
  padding: 14px 16px;
}
.floor-plan__room-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 10px;
}
.floor-plan__room-name {
  font-size: 15px;
  font-weight: 600;
  color: #3D3229;
}
.floor-plan__room-area {
  font-size: 12px;
  color: #9B8E7E;
  background: #F7F3EE;
  padding: 2px 8px;
  border-radius: 4px;
}
.floor-plan__room-stats {
  display: flex;
  gap: 16px;
  margin-bottom: 10px;
}
.floor-plan__room-stat {
  font-size: 13px;
}
.floor-plan__room-stat-label {
  color: #9B8E7E;
  margin-right: 4px;
}
.floor-plan__room-stat-value {
  color: #3D3229;
  font-weight: 600;
}

/* 进度条 */
.floor-plan__progress {
  height: 6px;
  background: #F0EAE0;
  border-radius: 3px;
  margin-bottom: 12px;
  overflow: hidden;
}
.floor-plan__progress-bar {
  height: 100%;
  border-radius: 3px;
  transition: width 0.3s;
}
</style>
