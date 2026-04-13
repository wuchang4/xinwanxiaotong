<!-- 皖校通 - 校园地图页 -->
<!-- 增加楼层导航：点击有自习室建筑跳转自习室列表 -->
<template>
  <div class="campus-map sub-page-content">
    <!-- 顶部 -->
    <div class="campus-map__header hui-gradient-header">
      <van-nav-bar title="校园地图" left-arrow @click-left="$router.back()" background="transparent" />
    </div>

    <!-- 地图区域 -->
    <div class="campus-map__map">
      <div class="campus-map__map-bg">
        <!-- 建筑标记点 -->
        <div
          v-for="b in buildings"
          :key="b.id"
          class="campus-map__marker"
          :style="{ left: b.x + '%', top: b.y + '%', '--marker-color': b.color }"
          @click="selectedBuilding = b"
        >
          <div class="campus-map__marker-dot"></div>
          <div class="campus-map__marker-name">{{ b.name }}</div>
        </div>
      </div>
    </div>

    <!-- 建筑列表 -->
    <div class="hui-card">
      <div class="campus-map__section-title">建筑列表</div>
      <div
        v-for="b in buildings"
        :key="b.id"
        class="campus-map__building-item"
        @click="selectedBuilding = b"
      >
        <div class="campus-map__building-icon" :style="{ background: b.color + '14' }">
          <van-icon name="shop-o" size="18" :color="b.color" />
        </div>
        <div class="campus-map__building-info">
          <div class="campus-map__building-name">{{ b.name }}</div>
          <div class="campus-map__building-en">{{ b.enName }}</div>
        </div>
        <div class="campus-map__building-meta">
          <div class="campus-map__building-floor">{{ b.floors }}层</div>
          <div :class="['campus-map__building-status', { 'campus-map__building-status--closed': b.status !== '开放' }]">
            {{ b.status }}
          </div>
        </div>
        <div v-if="b.seats > 0" class="campus-map__building-seats">{{ b.seats }}座</div>
      </div>
    </div>

    <!-- 建筑详情弹窗 -->
    <van-popup v-model:show="showDetail" position="bottom" round :style="{ maxHeight: '50%' }">
      <div class="campus-map__detail" v-if="selectedBuilding">
        <div class="campus-map__detail-header">
          <div class="campus-map__detail-icon" :style="{ background: selectedBuilding.color + '14' }">
            <van-icon name="shop-o" size="28" :color="selectedBuilding.color" />
          </div>
          <div>
            <div class="campus-map__detail-name">{{ selectedBuilding.name }}</div>
            <div class="campus-map__detail-en">{{ selectedBuilding.enName }}</div>
          </div>
        </div>
        <van-cell title="楼层" :value="selectedBuilding.floors + '层'" />
        <van-cell title="状态" :value="selectedBuilding.status" />
        <van-cell v-if="selectedBuilding.seats > 0" title="可用座位" :value="selectedBuilding.seats + '个'" />
        <div class="campus-map__detail-actions">
          <!-- 有自习室的建筑：显示查看自习室按钮 -->
          <van-button
            v-if="selectedBuilding.seats > 0 && selectedBuilding.status === '开放'"
            block
            round
            type="primary"
            @click="onViewStudyRooms"
          >
            查看自习室
          </van-button>
          <!-- 无自习室或维修中的建筑：提示 -->
          <van-button
            v-else
            block
            round
            plain
            color="#9B8E7E"
            @click="onNoStudyRooms"
          >
            暂无自习室
          </van-button>
        </div>
      </div>
    </van-popup>

    <!-- 图例 -->
    <div class="campus-map__legend-bar">
      <span class="campus-map__legend-item"><span class="campus-map__legend-dot" style="background:#5B7B7A"></span>教学楼</span>
      <span class="campus-map__legend-item"><span class="campus-map__legend-dot" style="background:#B85C38"></span>实验楼</span>
      <span class="campus-map__legend-item"><span class="campus-map__legend-dot" style="background:#C89B3C"></span>文化楼</span>
      <span class="campus-map__legend-item"><span class="campus-map__legend-dot" style="background:#9B8E7E"></span>维修中</span>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import { mockCampusBuildings } from '@/mock'
import { showToast } from 'vant'

const router = useRouter()
const buildings = mockCampusBuildings
const selectedBuilding = ref(null)

// 显示详情弹窗
const showDetail = computed({
  get: () => !!selectedBuilding.value,
  set: (val) => { if (!val) selectedBuilding.value = null }
})

// 查看自习室 - 跳转到自习室列表页并传递建筑名
function onViewStudyRooms() {
  const buildingName = selectedBuilding.value.name
  showDetail.value = false
  router.push(`/study-rooms?building=${encodeURIComponent(buildingName)}`)
}

// 暂无自习室提示
function onNoStudyRooms() {
  showToast('该建筑暂无自习室')
  showDetail.value = false
}
</script>

<style scoped>
.campus-map__header {
  padding: 0 16px 16px;
}

/* 地图 */
.campus-map__map {
  padding: 12px 16px;
}
.campus-map__map-bg {
  position: relative;
  width: 100%;
  aspect-ratio: 4/3;
  background: linear-gradient(135deg, #F0EAE0, #E8E0D4);
  border-radius: 12px;
  overflow: hidden;
}
.campus-map__marker {
  position: absolute;
  transform: translate(-50%, -50%);
  text-align: center;
  cursor: pointer;
}
.campus-map__marker-dot {
  width: 16px;
  height: 16px;
  border-radius: 50%;
  background: var(--marker-color);
  margin: 0 auto 2px;
  border: 2px solid #fff;
  box-shadow: 0 2px 6px rgba(0,0,0,0.15);
}
.campus-map__marker-name {
  font-size: 10px;
  color: #3D3229;
  white-space: nowrap;
  background: rgba(255,255,255,0.9);
  padding: 1px 4px;
  border-radius: 3px;
}

/* 建筑列表 */
.campus-map__section-title {
  font-size: 15px;
  font-weight: 600;
  color: #3D3229;
  margin-bottom: 12px;
}
.campus-map__building-item {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 10px 0;
  border-bottom: 1px solid #F0EAE0;
}
.campus-map__building-item:last-child {
  border-bottom: none;
}
.campus-map__building-icon {
  width: 36px;
  height: 36px;
  border-radius: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}
.campus-map__building-info {
  flex: 1;
}
.campus-map__building-name {
  font-size: 14px;
  font-weight: 500;
  color: #3D3229;
}
.campus-map__building-en {
  font-size: 11px;
  color: #9B8E7E;
}
.campus-map__building-meta {
  text-align: right;
}
.campus-map__building-floor {
  font-size: 12px;
  color: #7A6F62;
}
.campus-map__building-status {
  font-size: 11px;
  color: #5B7B7A;
}
.campus-map__building-status--closed {
  color: #9B8E7E;
}
.campus-map__building-seats {
  font-size: 11px;
  color: #5B7B7A;
  background: rgba(91,123,122,0.08);
  padding: 2px 6px;
  border-radius: 4px;
}

/* 详情弹窗 */
.campus-map__detail {
  padding: 16px;
}
.campus-map__detail-header {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 16px;
}
.campus-map__detail-icon {
  width: 48px;
  height: 48px;
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
}
.campus-map__detail-name {
  font-size: 18px;
  font-weight: 600;
  color: #3D3229;
}
.campus-map__detail-en {
  font-size: 13px;
  color: #9B8E7E;
}
.campus-map__detail-actions {
  padding-top: 16px;
}

/* 图例 */
.campus-map__legend-bar {
  display: flex;
  justify-content: center;
  gap: 16px;
  padding: 12px;
}
.campus-map__legend-item {
  display: flex;
  align-items: center;
  gap: 4px;
  font-size: 11px;
  color: #9B8E7E;
}
.campus-map__legend-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
}
</style>
