<!-- 皖校通 - 学习搭子页 -->
<template>
  <div class="study-partner sub-page-content">
    <!-- 顶部 -->
    <div class="study-partner__header hui-gradient-header">
      <van-nav-bar title="学习搭子" left-arrow @click-left="$router.back()" background="transparent" />
    </div>

    <!-- 搜索栏 -->
    <div class="study-partner__search">
      <van-search v-model="searchKey" placeholder="搜索学习搭子..." shape="round" />
    </div>

    <!-- 标签筛选 -->
    <div class="study-partner__tags">
      <div class="hui-scroll-x study-partner__tag-scroll">
        <span
          v-for="tag in tags"
          :key="tag"
          :class="['study-partner__tag', { 'study-partner__tag--active': activeTag === tag }]"
          @click="activeTag = tag"
        >{{ tag }}</span>
      </div>
    </div>

    <!-- 搭子卡片列表 -->
    <div v-for="p in filteredPartners" :key="p.id" class="hui-card study-partner__card">
      <!-- 用户信息 -->
      <div class="study-partner__user">
        <div class="study-partner__avatar" :style="{ background: avatarColors[p.id % avatarColors.length] }">
          {{ p.name.charAt(0) }}
        </div>
        <div class="study-partner__user-info">
          <div class="study-partner__name">{{ p.name }}</div>
          <div class="study-partner__meta">{{ p.school }} · {{ p.time }}</div>
        </div>
      </div>
      <!-- 目标 -->
      <div class="study-partner__goal">
        <span class="hui-tag hui-tag--primary">{{ p.goal }}</span>
        <span class="study-partner__subject">{{ p.subject }}</span>
      </div>
      <!-- 描述 -->
      <div class="study-partner__desc">{{ p.desc }}</div>
      <!-- 时间地点 -->
      <div class="study-partner__schedule">
        <van-icon name="clock-o" size="12" color="#9B8E7E" /> {{ p.schedule }}
        <van-icon name="location-o" size="12" color="#9B8E7E" style="margin-left:12px" /> {{ p.location }}
      </div>
      <!-- 标签 -->
      <div class="study-partner__card-tags">
        <span v-for="t in p.tags" :key="t" class="study-partner__card-tag">#{{ t }}</span>
      </div>
      <!-- 统计 -->
      <div class="study-partner__stats">
        <span><van-icon name="eye-o" size="14" color="#9B8E7E" /> {{ p.views }}</span>
        <span><van-icon name="chat-o" size="14" color="#9B8E7E" /> {{ p.comments }}</span>
      </div>
    </div>

    <!-- 浮动发布按钮 -->
    <button class="hui-fab" @click="showPublish = true">
      <van-icon name="edit" size="22" />
    </button>

    <!-- 发布弹窗 -->
    <van-popup v-model:show="showPublish" position="bottom" round :style="{ maxHeight: '80%' }">
      <div class="study-partner__publish">
        <div class="study-partner__publish-header">
          <span @click="showPublish = false">取消</span>
          <span class="study-partner__publish-title">发布搭子</span>
          <van-button size="small" round type="primary" @click="onPublish">发布</van-button>
        </div>
        <van-field v-model="publishGoal" label="目标" placeholder="如：考研、四六级" />
        <van-field v-model="publishSubject" label="科目" placeholder="如：数学一" />
        <van-field v-model="publishDesc" type="textarea" label="描述" placeholder="描述你的学习计划和需求" rows="3" />
        <van-field v-model="publishSchedule" label="时间" placeholder="如：每天8:00-22:00" />
        <van-field v-model="publishLocation" label="地点" placeholder="如：徽学楼自习室" />
      </div>
    </van-popup>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { mockPartners, mockPartnerTags } from '@/mock'
import { showToast } from 'vant'

const tags = mockPartnerTags
const activeTag = ref('全部')
const partners = ref(JSON.parse(JSON.stringify(mockPartners)))
const searchKey = ref('')
const showPublish = ref(false)
const avatarColors = ['#5B7B7A', '#B85C38', '#C89B3C', '#6B8FA0']

// 发布表单
const publishGoal = ref('')
const publishSubject = ref('')
const publishDesc = ref('')
const publishSchedule = ref('')
const publishLocation = ref('')

// 过滤搭子
const filteredPartners = computed(() => {
  let list = partners.value
  if (activeTag.value !== '全部') {
    list = list.filter(p => p.tags.includes(activeTag.value))
  }
  if (searchKey.value) {
    list = list.filter(p => p.name.includes(searchKey.value) || p.goal.includes(searchKey.value) || p.subject.includes(searchKey.value))
  }
  return list
})

// 发布
function onPublish() {
  if (!publishGoal.value || !publishSubject.value) {
    showToast('请填写必要信息')
    return
  }
  showToast('发布成功')
  showPublish.value = false
}
</script>

<style scoped>
.study-partner__header {
  padding: 0 16px 16px;
}
.study-partner__search {
  padding: 8px 16px;
}

/* 标签 */
.study-partner__tags {
  padding: 0 16px 8px;
}
.study-partner__tag-scroll {
  gap: 8px;
}
.study-partner__tag {
  flex-shrink: 0;
  padding: 4px 14px;
  border-radius: 14px;
  font-size: 13px;
  color: #7A6F62;
  background: #F7F3EE;
  border: 1px solid #E8E0D4;
}
.study-partner__tag--active {
  background: #5B7B7A;
  color: #fff;
  border-color: #5B7B7A;
}

/* 卡片 */
.study-partner__card {
  padding: 14px 16px;
}
.study-partner__user {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 10px;
}
.study-partner__avatar {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #fff;
  font-size: 16px;
  font-weight: 600;
  flex-shrink: 0;
}
.study-partner__name {
  font-size: 15px;
  font-weight: 600;
  color: #3D3229;
}
.study-partner__meta {
  font-size: 12px;
  color: #9B8E7E;
}
.study-partner__goal {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 8px;
}
.study-partner__subject {
  font-size: 14px;
  font-weight: 500;
  color: #3D3229;
}
.study-partner__desc {
  font-size: 14px;
  color: #3D3229;
  line-height: 1.6;
  margin-bottom: 8px;
}
.study-partner__schedule {
  font-size: 12px;
  color: #9B8E7E;
  display: flex;
  align-items: center;
  gap: 4px;
  margin-bottom: 8px;
}
.study-partner__card-tags {
  display: flex;
  gap: 6px;
  margin-bottom: 8px;
}
.study-partner__card-tag {
  font-size: 12px;
  color: #5B7B7A;
}
.study-partner__stats {
  display: flex;
  gap: 16px;
  padding-top: 8px;
  border-top: 1px solid #F0EAE0;
  font-size: 12px;
  color: #9B8E7E;
}
.study-partner__stats span {
  display: flex;
  align-items: center;
  gap: 4px;
}

/* 发布弹窗 */
.study-partner__publish {
  padding: 16px;
}
.study-partner__publish-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 12px;
  font-size: 14px;
  color: #7A6F62;
}
.study-partner__publish-title {
  font-size: 16px;
  font-weight: 600;
  color: #3D3229;
}
</style>
