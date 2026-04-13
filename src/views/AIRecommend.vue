<!-- 皖校通 - AI智能推荐页 -->
<!-- 基于用户行为的个性化推荐系统 -->
<template>
  <div class="ai-recommend sub-page-content">
    <!-- 顶部 -->
    <div class="ai-recommend__header hui-gradient-header">
      <van-nav-bar title="AI智能推荐" left-arrow @click-left="$router.back()" background="transparent" />
      <div class="ai-recommend__header-desc">基于你的行为，为你智能推荐</div>
    </div>

    <!-- 用户画像 -->
    <div class="hui-card">
      <div class="ai-recommend__profile">
        <div class="ai-recommend__profile-icon">🎯</div>
        <div class="ai-recommend__profile-info">
          <div class="ai-recommend__profile-title">你的学习画像</div>
          <div class="ai-recommend__profile-tags">
            <span class="hui-tag hui-tag--gold">古建爱好者</span>
            <span class="hui-tag hui-tag--primary">自律型</span>
            <span class="hui-tag hui-tag--brick">减脂中</span>
          </div>
        </div>
      </div>
    </div>

    <!-- 古建文化推荐 -->
    <div class="hui-card">
      <div class="ai-recommend__section-title">
        <van-icon name="shop-o" size="16" color="#C89B3C" /> 古建文化推荐
      </div>
      <div v-for="item in buildingRecommend" :key="item.id" class="ai-recommend__item" @click="$router.push(item.route)">
        <div class="ai-recommend__item-icon" :style="{ background: item.color + '14' }">
          <van-icon :name="item.icon" size="20" :color="item.color" />
        </div>
        <div class="ai-recommend__item-info">
          <div class="ai-recommend__item-name">{{ item.name }}</div>
          <div class="ai-recommend__item-desc">{{ item.desc }}</div>
        </div>
        <div class="ai-recommend__item-reason">{{ item.reason }}</div>
        <van-icon name="arrow" size="14" color="#9B8E7E" />
      </div>
    </div>

    <!-- 学习推荐 -->
    <div class="hui-card">
      <div class="ai-recommend__section-title">
        <van-icon name="bookmark-o" size="16" color="#5B7B7A" /> 学习推荐
      </div>
      <div v-for="item in studyRecommend" :key="item.id" class="ai-recommend__item" @click="$router.push(item.route)">
        <div class="ai-recommend__item-icon" :style="{ background: item.color + '14' }">
          <van-icon :name="item.icon" size="20" :color="item.color" />
        </div>
        <div class="ai-recommend__item-info">
          <div class="ai-recommend__item-name">{{ item.name }}</div>
          <div class="ai-recommend__item-desc">{{ item.desc }}</div>
        </div>
        <div class="ai-recommend__item-reason">{{ item.reason }}</div>
        <van-icon name="arrow" size="14" color="#9B8E7E" />
      </div>
    </div>

    <!-- 生活推荐 -->
    <div class="hui-card">
      <div class="ai-recommend__section-title">
        <van-icon name="like-o" size="16" color="#B85C38" /> 生活推荐
      </div>
      <div v-for="item in lifeRecommend" :key="item.id" class="ai-recommend__item" @click="$router.push(item.route)">
        <div class="ai-recommend__item-icon" :style="{ background: item.color + '14' }">
          <van-icon :name="item.icon" size="20" :color="item.color" />
        </div>
        <div class="ai-recommend__item-info">
          <div class="ai-recommend__item-name">{{ item.name }}</div>
          <div class="ai-recommend__item-desc">{{ item.desc }}</div>
        </div>
        <div class="ai-recommend__item-reason">{{ item.reason }}</div>
        <van-icon name="arrow" size="14" color="#9B8E7E" />
      </div>
    </div>

    <!-- 社区推荐 -->
    <div class="hui-card">
      <div class="ai-recommend__section-title">
        <van-icon name="chat-o" size="16" color="#6B8FA0" /> 社区推荐
      </div>
      <div v-for="item in socialRecommend" :key="item.id" class="ai-recommend__item" @click="$router.push(item.route)">
        <div class="ai-recommend__item-icon" :style="{ background: item.color + '14' }">
          <van-icon :name="item.icon" size="20" :color="item.color" />
        </div>
        <div class="ai-recommend__item-info">
          <div class="ai-recommend__item-name">{{ item.name }}</div>
          <div class="ai-recommend__item-desc">{{ item.desc }}</div>
        </div>
        <div class="ai-recommend__item-reason">{{ item.reason }}</div>
        <van-icon name="arrow" size="14" color="#9B8E7E" />
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'

// 古建文化推荐
const buildingRecommend = ref([
  { id: 1, name: '校园古建导览', desc: '5座仿古建筑等你探索', icon: 'shop-o', color: '#C89B3C', route: '/campus-map', reason: '基于兴趣' },
  { id: 2, name: '营造小匠 AI助手', desc: '拍照识古建·知识问答', icon: 'chat-o', color: '#5B7B7A', route: '/canteen', reason: '热门功能' },
  { id: 3, name: '徽派建筑摄影大赛', desc: '正在报名中！', icon: 'medal-o', color: '#B85C38', route: '/activity', reason: '限时活动' },
])

// 学习推荐
const studyRecommend = ref([
  { id: 4, name: '徽学楼自习室A', desc: '当前空位75个·徽派风格', icon: 'bookmark-o', color: '#5B7B7A', route: '/study-rooms', reason: '常去' },
  { id: 5, name: '课表查询', desc: '今日2节课待上', icon: 'calendar-o', color: '#6B8FA0', route: '/schedule', reason: '每日必用' },
  { id: 6, name: '绩点换算', desc: '当前GPA约3.45', icon: 'bar-chart-o', color: '#C89B3C', route: '/gpa-calculator', reason: '周期性' },
])

// 生活推荐
const lifeRecommend = ref([
  { id: 7, name: '减脂塑形食谱', desc: 'AI定制1320千卡方案', icon: 'like-o', color: '#B85C38', route: '/canteen', reason: '基于目标' },
  { id: 8, name: '体测打卡', desc: '连续打卡15天', icon: 'fire-o', color: '#D4764E', route: '/fitness', reason: '坚持中' },
  { id: 9, name: '一键报修', desc: '上次报修已处理', icon: 'setting-o', color: '#9B8E7E', route: '/repair', reason: '历史' },
])

// 社区推荐
const socialRecommend = ref([
  { id: 10, name: '徽派建筑之美话题', desc: '1286人参与讨论', icon: 'chat-o', color: '#6B8FA0', route: '/social', reason: '热门话题' },
  { id: 11, name: '学习搭子', desc: '3位同学正在找搭子', icon: 'friends-o', color: '#5B7B7A', route: '/study-partner', reason: '可能需要' },
  { id: 12, name: '二手市场', desc: '6件好物在售', icon: 'gift-o', color: '#C89B3C', route: '/second-hand', reason: '省钱' },
])
</script>

<style scoped>
.ai-recommend__header {
  padding: 0 16px 16px;
}
.ai-recommend__header-desc {
  font-size: 12px;
  color: rgba(255,255,255,0.7);
  margin-top: 4px;
  letter-spacing: 0.05em;
}

/* 用户画像 */
.ai-recommend__profile {
  display: flex;
  align-items: center;
  gap: 12px;
}
.ai-recommend__profile-icon {
  font-size: 36px;
}
.ai-recommend__profile-info {
  flex: 1;
}
.ai-recommend__profile-title {
  font-size: 15px;
  font-weight: 600;
  color: #3D3229;
  margin-bottom: 6px;
}
.ai-recommend__profile-tags {
  display: flex;
  gap: 4px;
  flex-wrap: wrap;
}

/* 分区标题 */
.ai-recommend__section-title {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 15px;
  font-weight: 600;
  color: #3D3229;
  margin-bottom: 12px;
}

/* 推荐项 */
.ai-recommend__item {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 10px 0;
  border-bottom: 1px solid #F0EAE0;
  cursor: pointer;
}
.ai-recommend__item:last-child {
  border-bottom: none;
}
.ai-recommend__item:active {
  background: #F7F3EE;
}
.ai-recommend__item-icon {
  width: 40px;
  height: 40px;
  border-radius: 10px;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}
.ai-recommend__item-info {
  flex: 1;
  min-width: 0;
}
.ai-recommend__item-name {
  font-size: 14px;
  font-weight: 500;
  color: #3D3229;
}
.ai-recommend__item-desc {
  font-size: 12px;
  color: #9B8E7E;
  margin-top: 2px;
}
.ai-recommend__item-reason {
  font-size: 10px;
  padding: 2px 6px;
  border-radius: 6px;
  background: rgba(91,123,122,0.06);
  color: #5B7B7A;
  flex-shrink: 0;
  white-space: nowrap;
}
</style>
