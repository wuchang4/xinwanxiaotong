<!-- 皖校通 - 皖韵社区页 -->
<template>
  <div class="social page-content">
    <!-- 顶部区域 -->
    <div class="social__header hui-gradient-header">
      <div class="social__header-top">
        <span class="social__title">皖韵社区</span>
        <div class="social__header-actions">
          <van-button size="small" round icon="clock-o" @click="showCheckIn = true" style="background:rgba(255,255,255,0.2);border:1px solid rgba(255,255,255,0.5);color:#fff">
            打卡
          </van-button>
          <van-button size="small" round icon="edit" @click="showPublish = true" style="background:rgba(255,255,255,0.2);border:1px solid rgba(255,255,255,0.5);color:#fff">
            发布
          </van-button>
        </div>
      </div>
      <!-- 话题Tab -->
      <van-tabs v-model:active="activeTab" background="transparent" color="#fff" title-inactive-color="rgba(255,255,255,0.6)" title-active-color="#fff" shrink>
        <van-tab v-for="t in topicTabs" :key="t" :title="t" />
      </van-tabs>
    </div>

    <!-- 热门话题 -->
    <div class="hui-card" style="padding: 12px 0 12px 16px">
      <div class="social__section-title">热门话题</div>
      <div class="hui-scroll-x social__topic-scroll">
        <div v-for="topic in topics" :key="topic.id" class="social__topic-card" @click="onTopicClick(topic)">
          <div class="social__topic-name">
            <van-icon v-if="topic.hot" name="fire-o" color="#B85C38" size="14" />
            {{ topic.name }}
          </div>
          <div class="social__topic-count">{{ topic.count }}讨论</div>
        </div>
      </div>
    </div>

    <!-- 帖子列表 -->
    <div v-for="post in posts" :key="post.id" class="hui-card social__post-card">
      <!-- 用户信息 -->
      <div class="social__post-user">
        <div class="social__avatar" :style="{ background: avatarColors[post.id % avatarColors.length] }">
          {{ post.user.name.charAt(0) }}
        </div>
        <div class="social__user-info">
          <div class="social__user-name">{{ post.user.name }}</div>
          <div class="social__user-meta">
            {{ post.user.school }} · {{ post.time }}
          </div>
        </div>
        <span :class="['hui-tag', `hui-tag--${getCategoryStyle(post.category)}`]">
          {{ post.category }}
        </span>
      </div>
      <!-- 内容 -->
      <div class="social__post-content">{{ post.content }}</div>
      <!-- 标签 -->
      <div class="social__post-tags">
        <span v-for="tag in post.tags" :key="tag" class="social__post-tag">#{{ tag }}</span>
        <span v-if="post.checkIn" class="hui-tag hui-tag--primary">
          <van-icon name="checked" size="10" /> 古建打卡
        </span>
        <span v-if="post.badge" class="social__badge-tag">
          <van-icon name="medal-o" size="10" /> {{ post.badge }}
        </span>
      </div>
      <!-- 互动栏 -->
      <div class="social__post-actions">
        <div class="social__action" @click="toggleLike(post)">
          <van-icon :name="post.isLiked ? 'like' : 'like-o'" :color="post.isLiked ? '#B85C38' : '#9B8E7E'" size="18" />
          <span :style="{ color: post.isLiked ? '#B85C38' : '#9B8E7E' }">{{ post.likes }}</span>
        </div>
        <div class="social__action" @click="onComment(post)">
          <van-icon name="chat-o" size="18" color="#9B8E7E" />
          <span>{{ post.comments }}</span>
        </div>
        <div class="social__action" @click="onShare(post)">
          <van-icon name="share-o" size="18" color="#9B8E7E" />
          <span>{{ post.shares }}</span>
        </div>
        <div class="social__action" @click="toggleCollect(post)">
          <van-icon :name="post.isCollected ? 'star' : 'star-o'" :color="post.isCollected ? '#C89B3C' : '#9B8E7E'" size="18" />
        </div>
      </div>
    </div>

    <!-- 浮动发布按钮 -->
    <button class="hui-fab" @click="showPublish = true">
      <van-icon name="edit" size="22" />
    </button>

    <!-- 发布弹窗 -->
    <van-popup v-model:show="showPublish" position="bottom" round :style="{ maxHeight: '80%' }">
      <div class="social__publish">
        <div class="social__publish-header">
          <span @click="showPublish = false">取消</span>
          <span class="social__publish-title">发布动态</span>
          <van-button size="small" round type="primary" @click="onPublish">发布</van-button>
        </div>
        <van-field v-model="publishContent" type="textarea" placeholder="分享你的校园生活..." rows="4" autosize border />
        <div class="social__publish-options">
          <van-icon name="photo-o" size="24" color="#9B8E7E" />
          <van-icon name="location-o" size="24" color="#9B8E7E" />
          <van-icon name="label-o" size="24" color="#9B8E7E" />
        </div>
      </div>
    </van-popup>

    <!-- 打卡弹窗 -->
    <van-popup v-model:show="showCheckIn" position="bottom" round :style="{ maxHeight: '60%' }">
      <div class="social__checkin">
        <div class="social__checkin-header">
          <span @click="showCheckIn = false">取消</span>
          <span class="social__publish-title">古建打卡</span>
          <van-button size="small" round type="primary" @click="onCheckIn">打卡</van-button>
        </div>
        <div class="social__checkin-content">
          <van-icon name="shop-o" size="48" color="#5B7B7A" />
          <div class="social__checkin-title">今日古建打卡</div>
          <div class="social__checkin-desc">在校园古建筑附近即可完成打卡</div>
          <van-field v-model="checkInContent" placeholder="写下你的打卡感受..." border />
        </div>
      </div>
    </van-popup>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { mockPosts, mockTopics } from '@/mock'
import { showToast } from 'vant'

// 话题Tab
const topicTabs = ['全部', '古建文化', '古建打卡', '营造知识', '校园生活', '学习干货', '社团活动']
const activeTab = ref(0)
// 帖子列表
const posts = ref(JSON.parse(JSON.stringify(mockPosts)))
// 热门话题
const topics = mockTopics
// 头像颜色
const avatarColors = ['#5B7B7A', '#B85C38', '#C89B3C', '#6B8FA0']
// 发布弹窗
const showPublish = ref(false)
const publishContent = ref('')
// 打卡弹窗
const showCheckIn = ref(false)
const checkInContent = ref('')

// 获取分类样式
function getCategoryStyle(category) {
  const map = { '古建文化': 'gold', '校园生活': 'brick', '学习干货': 'primary', '社团活动': 'primary' }
  return map[category] || 'primary'
}

// 点赞
function toggleLike(post) {
  post.isLiked = !post.isLiked
  post.likes += post.isLiked ? 1 : -1
}

// 收藏
function toggleCollect(post) {
  post.isCollected = !post.isCollected
  showToast(post.isCollected ? '已收藏' : '取消收藏')
}

// 评论
function onComment(post) {
  showToast('评论功能开发中')
}

// 分享
function onShare(post) {
  showToast('分享功能开发中')
}

// 话题点击
function onTopicClick(topic) {
  showToast(`查看话题: ${topic.name}`)
}

// 发布
function onPublish() {
  if (!publishContent.value.trim()) {
    showToast('请输入内容')
    return
  }
  showToast('发布成功')
  publishContent.value = ''
  showPublish.value = false
}

// 打卡
function onCheckIn() {
  showToast('打卡成功！')
  checkInContent.value = ''
  showCheckIn.value = false
}
</script>

<style scoped>
.social__header {
  padding: 16px 16px 0;
}
.social__header-top {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 12px;
}
.social__title {
  font-size: 20px;
  font-weight: 700;
}
.social__header-actions {
  display: flex;
  gap: 8px;
}
.social__section-title {
  font-size: 15px;
  font-weight: 600;
  color: #3D3229;
  margin-bottom: 10px;
}

/* 热门话题 */
.social__topic-scroll {
  gap: 10px;
}
.social__topic-card {
  flex-shrink: 0;
  background: #F7F3EE;
  border-radius: 10px;
  padding: 10px 14px;
  border: 1px solid #E8E0D4;
  min-width: 120px;
}
.social__topic-name {
  font-size: 13px;
  font-weight: 500;
  color: #3D3229;
  display: flex;
  align-items: center;
  gap: 4px;
}
.social__topic-count {
  font-size: 11px;
  color: #9B8E7E;
  margin-top: 4px;
}

/* 帖子 */
.social__post-card {
  padding: 14px 16px;
}
.social__post-user {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 10px;
}
.social__avatar {
  width: 36px;
  height: 36px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #fff;
  font-size: 14px;
  font-weight: 600;
  flex-shrink: 0;
}
.social__user-info {
  flex: 1;
}
.social__user-name {
  font-size: 14px;
  font-weight: 500;
  color: #3D3229;
}
.social__user-meta {
  font-size: 11px;
  color: #9B8E7E;
}
.social__post-content {
  font-size: 14px;
  color: #3D3229;
  line-height: 1.6;
  margin-bottom: 8px;
}
.social__post-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin-bottom: 10px;
  align-items: center;
}
.social__post-tag {
  font-size: 12px;
  color: #5B7B7A;
}
.social__badge-tag {
  font-size: 10px;
  padding: 1px 6px;
  border-radius: 8px;
  background: linear-gradient(135deg, #C89B3C, #D4B060);
  color: #fff;
  display: inline-flex;
  align-items: center;
  gap: 2px;
  font-weight: 500;
}
.social__post-actions {
  display: flex;
  gap: 24px;
  padding-top: 10px;
  border-top: 1px solid #F0EAE0;
}
.social__action {
  display: flex;
  align-items: center;
  gap: 4px;
  font-size: 12px;
  color: #9B8E7E;
  cursor: pointer;
}

/* 发布弹窗 */
.social__publish {
  padding: 16px;
}
.social__publish-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 12px;
  font-size: 14px;
  color: #7A6F62;
}
.social__publish-title {
  font-size: 16px;
  font-weight: 600;
  color: #3D3229;
}
.social__publish-options {
  display: flex;
  gap: 20px;
  padding-top: 12px;
}

/* 打卡弹窗 */
.social__checkin {
  padding: 16px;
}
.social__checkin-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;
  font-size: 14px;
  color: #7A6F62;
}
.social__checkin-content {
  text-align: center;
  padding: 20px 0;
}
.social__checkin-title {
  font-size: 18px;
  font-weight: 600;
  color: #3D3229;
  margin: 12px 0 6px;
}
.social__checkin-desc {
  font-size: 13px;
  color: #9B8E7E;
  margin-bottom: 16px;
}
</style>
