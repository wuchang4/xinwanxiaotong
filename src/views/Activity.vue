<!-- 皖校通 - 活动报名页 -->
<template>
  <div class="activity sub-page-content">
    <div class="activity__header hui-gradient-header">
      <van-nav-bar title="活动报名" left-arrow @click-left="$router.back()" background="transparent" />
    </div>

    <div v-for="a in activities" :key="a.id" class="hui-card activity__card">
      <div class="activity__card-header">
        <span class="activity__title">{{ a.title }}</span>
        <span :class="['hui-tag', a.status === '即将满员' ? 'hui-tag--brick' : 'hui-tag--primary']">{{ a.status }}</span>
      </div>
      <div class="activity__meta">
        <div><van-icon name="clock-o" size="14" color="#9B8E7E" /> {{ a.time }}</div>
        <div><van-icon name="location-o" size="14" color="#9B8E7E" /> {{ a.location }}</div>
        <div><van-icon name="friends-o" size="14" color="#9B8E7E" /> {{ a.enrolled }}/{{ a.max }}人</div>
      </div>
      <div class="activity__tag-row">
        <span class="hui-tag hui-tag--gold">{{ a.tag }}</span>
      </div>
      <div class="activity__progress">
        <div class="activity__progress-bar" :style="{ width: (a.enrolled / a.max * 100) + '%' }"></div>
      </div>
      <van-button size="small" round type="primary" @click="onEnroll(a)" :disabled="a.enrolled >= a.max">
        {{ a.enrolled >= a.max ? '已满' : '立即报名' }}
      </van-button>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { mockActivities } from '@/mock'
import { showToast } from 'vant'

const activities = ref([...mockActivities])

function onEnroll(a) {
  a.enrolled++
  showToast('报名成功！')
}
</script>

<style scoped>
.activity__header { padding: 0 16px 16px; }
.activity__card { padding: 14px 16px; }
.activity__card-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 8px; }
.activity__title { font-size: 15px; font-weight: 600; color: #3D3229; }
.activity__meta { display: flex; flex-direction: column; gap: 4px; font-size: 13px; color: #7A6F62; margin-bottom: 8px; }
.activity__meta div { display: flex; align-items: center; gap: 4px; }
.activity__tag-row { margin-bottom: 8px; }
.activity__progress { height: 4px; background: #F0EAE0; border-radius: 2px; margin-bottom: 10px; overflow: hidden; }
.activity__progress-bar { height: 100%; background: #5B7B7A; border-radius: 2px; transition: width 0.3s; }
</style>
