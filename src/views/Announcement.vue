<!-- 皖校通 - 公告详情页 -->
<template>
  <div class="announcement sub-page-content">
    <div class="announcement__header hui-gradient-header">
      <van-nav-bar title="公告详情" left-arrow @click-left="$router.back()" background="transparent" />
    </div>

    <div v-for="a in announcements" :key="a.id" class="hui-card announcement__card" @click="onDetail(a)">
      <div class="announcement__card-header">
        <span :class="['hui-tag', `hui-tag--${a.tagType}`]">{{ a.tag }}</span>
        <span class="announcement__time">{{ a.time }}</span>
      </div>
      <div class="announcement__title">{{ a.title }}</div>
      <div class="announcement__content">{{ getContent(a) }}</div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { mockAnnouncements } from '@/mock'
import { showToast } from 'vant'

const announcements = ref(mockAnnouncements)

function getContent(a) {
  const contents = {
    1: '根据学校安排，2026年春季学期注册时间为3月1日-3月15日，请同学们按时完成注册手续。逾期未注册将影响选课和成绩查询。',
    2: '为弘扬徽派建筑文化，学校举办首届徽派建筑摄影大赛，面向全校师生征集作品，截止日期4月30日。',
    3: '校园春季运动会将于5月15日举行，现招募志愿者50名，有意者请在线报名。',
    4: '为满足同学们的学习需求，图书馆自4月1日起延长开放时间至23:00。',
  }
  return contents[a.id] || '暂无详细内容'
}

function onDetail(a) {
  showToast('查看公告详情')
}
</script>

<style scoped>
.announcement__header { padding: 0 16px 16px; }
.announcement__card { padding: 14px 16px; cursor: pointer; }
.announcement__card-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 8px; }
.announcement__time { font-size: 12px; color: #9B8E7E; }
.announcement__title { font-size: 15px; font-weight: 600; color: #3D3229; margin-bottom: 6px; }
.announcement__content { font-size: 13px; color: #7A6F62; line-height: 1.6; }
</style>
