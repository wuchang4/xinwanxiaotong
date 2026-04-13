<!-- 皖校通 - 体测打卡页 -->
<template>
  <div class="fitness sub-page-content">
    <!-- 顶部 -->
    <div class="fitness__header hui-gradient-header">
      <van-nav-bar title="体测打卡" left-arrow @click-left="$router.back()" background="transparent" />
    </div>

    <!-- 统计卡片 -->
    <div class="fitness__stats">
      <div class="fitness__stat-card">
        <div class="fitness__stat-num">{{ stats.streakDays }}</div>
        <div class="fitness__stat-label">连续打卡(天)</div>
      </div>
      <div class="fitness__stat-card">
        <div class="fitness__stat-num">{{ stats.weekCalories }}</div>
        <div class="fitness__stat-label">本周(千卡)</div>
      </div>
      <div class="fitness__stat-card">
        <div class="fitness__stat-num">{{ stats.todayCalories }}</div>
        <div class="fitness__stat-label">今日(千卡)</div>
      </div>
    </div>

    <!-- 日期选择 -->
    <div class="hui-card">
      <div class="hui-scroll-x fitness__date-scroll">
        <div
          v-for="d in dateList"
          :key="d.date"
          :class="['fitness__date-item', { 'fitness__date-item--active': selectedDate === d.date }]"
          @click="selectedDate = d.date"
        >
          <span class="fitness__date-weekday">{{ d.weekday }}</span>
          <span class="fitness__date-day">{{ d.day }}</span>
        </div>
      </div>
    </div>

    <!-- 运动项目 -->
    <div class="hui-card">
      <div class="fitness__section-title">今日运动</div>
      <div v-for="ex in exercises" :key="ex.id" class="fitness__exercise-item">
        <div class="fitness__exercise-left">
          <div class="fitness__exercise-icon" :style="{ background: ex.color + '14' }">
            <van-icon :name="ex.icon" size="22" :color="ex.color" />
          </div>
          <div class="fitness__exercise-info">
            <div class="fitness__exercise-name">{{ ex.name }}</div>
            <div class="fitness__exercise-detail">
              {{ ex.distance ? ex.distance + ' · ' : '' }}{{ ex.calories }}千卡
            </div>
          </div>
        </div>
        <div class="fitness__exercise-right">
          <van-circle :current-rate="ex.progress" :rate="ex.progress" :size="40" :color="ex.color" layer-color="#E8E0D4" :stroke-width="4" :text="ex.progress + '%'" />
        </div>
      </div>
    </div>

    <!-- AI训练计划 -->
    <div class="fitness__ai-btn-wrap">
      <van-button block round plain color="#5B7B7A" icon="magic" @click="$router.push('/fitness-plan')">
        AI训练计划
      </van-button>
    </div>

    <!-- 排行榜 -->
    <div class="hui-card">
      <div class="fitness__section-header">
        <div class="fitness__section-title" style="margin-bottom:0">排行榜</div>
        <span class="fitness__expand" @click="rankingExpanded = !rankingExpanded">
          {{ rankingExpanded ? '收起' : '展开' }}
          <van-icon :name="rankingExpanded ? 'arrow-up' : 'arrow-down'" size="12" />
        </span>
      </div>
      <div v-if="rankingExpanded" class="fitness__ranking-list">
        <div v-for="r in ranking" :key="r.rank" class="fitness__ranking-item">
          <span :class="['fitness__ranking-pos', `fitness__ranking-pos--${r.rank}`]">{{ r.rank }}</span>
          <div class="fitness__ranking-avatar" :style="{ background: r.rank <= 3 ? '#5B7B7A' : '#9B8E7E' }">
            {{ r.name.charAt(0) }}
          </div>
          <div class="fitness__ranking-info">
            <div class="fitness__ranking-name">{{ r.name }}</div>
            <div class="fitness__ranking-school">{{ r.school }}</div>
          </div>
          <div class="fitness__ranking-cal">{{ r.calories }}千卡</div>
        </div>
      </div>
    </div>

    <!-- 打卡记录 -->
    <div class="hui-card">
      <div class="fitness__section-title">打卡记录</div>
      <div class="fitness__checkin-list">
        <div class="fitness__checkin-item">
          <van-icon name="checked" color="#5B7B7A" size="16" />
          <span>2026-04-11 跑步 3.2km</span>
        </div>
        <div class="fitness__checkin-item">
          <van-icon name="checked" color="#5B7B7A" size="16" />
          <span>2026-04-10 步行 5.6km</span>
        </div>
        <div class="fitness__checkin-item">
          <van-icon name="checked" color="#5B7B7A" size="16" />
          <span>2026-04-09 健身 1小时</span>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { mockFitnessStats, mockExercises, mockRanking } from '@/mock'

const stats = mockFitnessStats
const exercises = ref(mockExercises)
const ranking = mockRanking
const rankingExpanded = ref(false)
const selectedDate = ref('')

// 生成近7天日期
const dateList = (() => {
  const weekdays = ['日', '一', '二', '三', '四', '五', '六']
  const list = []
  const today = new Date()
  for (let i = -3; i <= 3; i++) {
    const d = new Date(today)
    d.setDate(today.getDate() + i)
    const dateStr = `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`
    list.push({
      date: dateStr,
      weekday: '周' + weekdays[d.getDay()],
      day: d.getDate(),
    })
  }
  selectedDate.value = list[3].date
  return list
})()
</script>

<style scoped>
.fitness__header {
  padding: 0 16px 16px;
}

/* 统计 */
.fitness__stats {
  display: flex;
  gap: 10px;
  padding: 12px 16px;
}
.fitness__stat-card {
  flex: 1;
  text-align: center;
  background: #fff;
  border-radius: 12px;
  padding: 14px 0;
  box-shadow: 0 2px 8px rgba(61,50,41,0.06);
}
.fitness__stat-num {
  font-size: 24px;
  font-weight: 700;
  color: #5B7B7A;
}
.fitness__stat-label {
  font-size: 11px;
  color: #9B8E7E;
  margin-top: 2px;
}

/* 日期 */
.fitness__date-scroll {
  gap: 8px;
  padding-bottom: 4px;
}
.fitness__date-item {
  flex-shrink: 0;
  text-align: center;
  padding: 8px 12px;
  border-radius: 10px;
  cursor: pointer;
}
.fitness__date-weekday {
  display: block;
  font-size: 11px;
  color: #9B8E7E;
}
.fitness__date-day {
  display: block;
  font-size: 16px;
  font-weight: 600;
  color: #3D3229;
  margin-top: 2px;
}
.fitness__date-item--active {
  background: #5B7B7A;
}
.fitness__date-item--active .fitness__date-weekday,
.fitness__date-item--active .fitness__date-day {
  color: #fff;
}

/* 运动项目 */
.fitness__section-title {
  font-size: 15px;
  font-weight: 600;
  color: #3D3229;
  margin-bottom: 12px;
}
.fitness__exercise-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 10px 0;
  border-bottom: 1px solid #F0EAE0;
}
.fitness__exercise-item:last-child {
  border-bottom: none;
}
.fitness__exercise-left {
  display: flex;
  align-items: center;
  gap: 10px;
}
.fitness__exercise-icon {
  width: 44px;
  height: 44px;
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
}
.fitness__exercise-name {
  font-size: 14px;
  font-weight: 500;
  color: #3D3229;
}
.fitness__exercise-detail {
  font-size: 12px;
  color: #9B8E7E;
  margin-top: 2px;
}

/* AI按钮 */
.fitness__ai-btn-wrap {
  padding: 0 16px 12px;
}

/* 排行榜 */
.fitness__section-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 12px;
}
.fitness__expand {
  font-size: 12px;
  color: #9B8E7E;
  display: flex;
  align-items: center;
  gap: 2px;
}
.fitness__ranking-list {
  display: flex;
  flex-direction: column;
  gap: 8px;
}
.fitness__ranking-item {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 6px 0;
}
.fitness__ranking-pos {
  width: 24px;
  height: 24px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 12px;
  font-weight: 700;
  background: #E8E0D4;
  color: #7A6F62;
}
.fitness__ranking-pos--1 { background: #C89B3C; color: #fff; }
.fitness__ranking-pos--2 { background: #9B8E7E; color: #fff; }
.fitness__ranking-pos--3 { background: #B85C38; color: #fff; }
.fitness__ranking-avatar {
  width: 32px;
  height: 32px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #fff;
  font-size: 13px;
  font-weight: 600;
}
.fitness__ranking-info {
  flex: 1;
}
.fitness__ranking-name {
  font-size: 14px;
  font-weight: 500;
  color: #3D3229;
}
.fitness__ranking-school {
  font-size: 11px;
  color: #9B8E7E;
}
.fitness__ranking-cal {
  font-size: 14px;
  font-weight: 600;
  color: #5B7B7A;
}

/* 打卡记录 */
.fitness__checkin-list {
  display: flex;
  flex-direction: column;
  gap: 8px;
}
.fitness__checkin-item {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 13px;
  color: #7A6F62;
}
</style>
