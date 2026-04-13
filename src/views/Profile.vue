<!-- 皖校通 - 我的页面 -->
<!-- 增加管理员后台入口（仅管理员可见） -->
<template>
  <div class="profile page-content">
    <!-- 未登录状态 -->
    <template v-if="!isLoggedIn">
      <div class="profile__login-hero hui-gradient-header">
        <div class="profile__login-logo">
          <span class="profile__logo-text">皖</span>
        </div>
        <div class="profile__login-title">皖校通</div>
        <div class="profile__login-desc">登录后享受更多服务</div>
        <van-button round block type="primary" @click="$router.push('/login')" style="margin-top:20px">
          立即登录
        </van-button>
      </div>
    </template>

    <!-- 已登录状态 -->
    <template v-else>
      <!-- 头部信息 -->
      <div class="profile__header hui-gradient-header">
        <div class="profile__user-info">
          <div class="profile__avatar-wrap" @click="onAvatarClick">
            <img v-if="user?.avatar" :src="user.avatar" class="profile__avatar-img" />
            <div v-else class="profile__avatar">
              {{ user?.name?.charAt(0) || '用' }}
            </div>
            <div class="profile__avatar-overlay">
              <van-icon name="photograph" size="18" color="#fff" />
            </div>
            <div v-if="user?.points >= 1000" class="profile__avatar-badge">卓越</div>
          </div>
          <input
            ref="avatarInput"
            type="file"
            accept=".jpg,.jpeg,.png,.webp,.gif,.bmp"
            style="display:none"
            @change="onAvatarChange"
          />
          <div class="profile__user-detail">
            <div class="profile__user-name">{{ user?.name }}</div>
            <div class="profile__user-phone">{{ user?.phone }}</div>
          </div>
          <van-icon name="setting-o" size="20" color="rgba(255,255,255,0.7)" @click="$router.push('/profile-edit')" />
        </div>
        <!-- 统计 -->
        <div class="profile__stats">
          <div class="profile__stat-item" @click="$router.push('/my-reservations')">
            <span class="profile__stat-num">{{ user?.reservations || 0 }}</span>
            <span class="profile__stat-label">预约</span>
          </div>
          <div class="profile__stat-item">
            <span class="profile__stat-num">{{ user?.checkIns || 0 }}</span>
            <span class="profile__stat-label">打卡</span>
          </div>
          <div class="profile__stat-item">
            <span class="profile__stat-num">{{ user?.points || 0 }}</span>
            <span class="profile__stat-label">积分</span>
          </div>
        </div>
      </div>

      <!-- 功能菜单 -->
      <div class="hui-card">
        <div class="profile__menu-grid">
          <div class="profile__menu-item" @click="$router.push('/my-reservations')">
            <div class="profile__menu-icon" style="background:rgba(91,123,122,0.08)">
              <van-icon name="bookmark-o" size="20" color="#5B7B7A" />
            </div>
            <span>我的预约</span>
          </div>
          <div class="profile__menu-item" @click="$router.push('/fitness')">
            <div class="profile__menu-icon" style="background:rgba(184,92,56,0.08)">
              <van-icon name="fire-o" size="20" color="#B85C38" />
            </div>
            <span>运动打卡</span>
          </div>
          <div class="profile__menu-item" @click="$router.push('/second-hand')">
            <div class="profile__menu-icon" style="background:rgba(200,155,60,0.08)">
              <van-icon name="star-o" size="20" color="#C89B3C" />
            </div>
            <span>我的收藏</span>
          </div>
          <div class="profile__menu-item" @click="$router.push('/activity')">
            <div class="profile__menu-icon" style="background:rgba(107,143,160,0.08)">
              <van-icon name="calendar-o" size="20" color="#6B8FA0" />
            </div>
            <span>活动报名</span>
          </div>
        </div>
      </div>

      <!-- 管理员后台入口（仅管理员可见，醒目样式） -->
      <div v-if="isAdmin" class="profile__admin-banner" @click="$router.push('/admin-dashboard')">
        <div class="profile__admin-banner-left">
          <div class="profile__admin-badge-icon">🛡️</div>
          <div class="profile__admin-banner-text">
            <div class="profile__admin-banner-title">管理后台</div>
            <div class="profile__admin-banner-desc">数据看板 · 用户管理 · 内容发布 · AI中转</div>
          </div>
        </div>
        <van-icon name="arrow" size="16" color="#fff" />
      </div>

      <!-- 学习数据 -->
      <div class="hui-card">
        <div class="profile__section-title">学习数据</div>
        <div class="profile__study-stats">
          <div class="profile__study-item">
            <span class="profile__study-num">{{ user?.weekStudy || 0 }}</span>
            <span class="profile__study-label">本周自习(h)</span>
          </div>
          <div class="profile__study-item">
            <span class="profile__study-num">{{ user?.attendanceRate || '0%' }}</span>
            <span class="profile__study-label">出勤率</span>
          </div>
          <div class="profile__study-item">
            <span class="profile__study-num">{{ user?.violations || 0 }}</span>
            <span class="profile__study-label">违约次数</span>
          </div>
        </div>
      </div>

      <!-- 古建成就徽章墙 -->
      <div class="hui-card">
        <div class="profile__section-title">古建成就</div>
        <div class="profile__badge-grid">
          <div v-for="badge in badgeList" :key="badge.id" :class="['profile__badge-item', { 'profile__badge-item--locked': !badge.unlocked }]">
            <div class="profile__badge-icon" :style="{ background: badge.unlocked ? badge.color + '18' : '#F0EAE0' }">
              <van-icon :name="badge.icon" size="22" :color="badge.unlocked ? badge.color : '#D4C8B8'" />
            </div>
            <div class="profile__badge-name">{{ badge.name }}</div>
            <div class="profile__badge-desc">{{ badge.desc }}</div>
          </div>
        </div>
      </div>

      <!-- 积分中心 -->
      <div class="hui-card">
        <div class="profile__section-title">积分中心</div>
        <div class="profile__points-info">
          <div class="profile__points-num">
            <span class="profile__points-value">{{ user?.points || 0 }}</span>
            <span class="profile__points-label">当前积分</span>
          </div>
          <div class="profile__points-rules">
            <div class="profile__points-rule">古建打卡 +10积分/次</div>
            <div class="profile__points-rule">发布古建内容 +20积分/篇</div>
            <div class="profile__points-rule">参与营造问答 +5积分/次</div>
          </div>
        </div>
      </div>

      <!-- 管理员入口（仅管理员可见） -->
      <div v-if="isAdmin" class="hui-card" style="padding:0">
        <van-cell title="管理员后台" is-link @click="$router.push('/admin-dashboard')">
          <template #icon>
            <van-icon name="manager-o" size="18" color="#5B7B7A" style="margin-right:8px" />
          </template>
        </van-cell>
      </div>

      <!-- 设置列表 -->
      <div class="hui-card" style="padding:0">
        <van-cell title="个人资料" is-link @click="$router.push('/profile-edit')" />
        <van-cell title="主题切换" is-link @click="showThemePicker = true">
          <template #right-icon>
            <span class="profile__theme-badge">{{ currentThemeName }}</span>
            <van-icon name="arrow" />
          </template>
        </van-cell>
        <van-cell title="消息通知" is-link @click="showNotificationSettings = true" />
        <van-cell title="隐私设置" is-link @click="showPrivacySettings = true" />
        <van-cell title="关于皖校通" is-link @click="showAbout = true" />
        <van-cell title="帮助与反馈" is-link />
      </div>

      <!-- 主题切换弹窗 -->
      <van-popup v-model:show="showThemePicker" position="bottom" round :style="{ maxHeight: '50%' }">
        <div class="profile__theme-picker">
          <div class="profile__theme-title">选择主题风格</div>
          <div class="profile__theme-list">
            <div v-for="theme in themes" :key="theme.id" :class="['profile__theme-card', { 'profile__theme-card--active': currentTheme === theme.id }]" @click="switchTheme(theme.id)">
              <div class="profile__theme-preview" :style="{ background: theme.gradient }">
                <span class="profile__theme-icon">{{ theme.icon }}</span>
              </div>
              <div class="profile__theme-name">{{ theme.name }}</div>
              <van-icon v-if="currentTheme === theme.id" name="success" color="#5B7B7A" size="16" />
            </div>
          </div>
        </div>
      </van-popup>

      <!-- 消息通知设置弹窗 -->
      <van-popup v-model:show="showNotificationSettings" position="bottom" round :style="{ maxHeight: '50%' }">
        <div class="profile__settings-popup">
          <div class="profile__settings-title">消息通知设置</div>
          <van-cell-group>
            <van-cell title="预约提醒" center>
              <van-switch v-model="notifSettings.reservation" size="20px" active-color="#5B7B7A" />
            </van-cell>
            <van-cell title="活动通知" center>
              <van-switch v-model="notifSettings.activity" size="20px" active-color="#5B7B7A" />
            </van-cell>
            <van-cell title="社区互动" center>
              <van-switch v-model="notifSettings.social" size="20px" active-color="#5B7B7A" />
            </van-cell>
            <van-cell title="系统公告" center>
              <van-switch v-model="notifSettings.system" size="20px" active-color="#5B7B7A" />
            </van-cell>
          </van-cell-group>
        </div>
      </van-popup>

      <!-- 隐私设置弹窗 -->
      <van-popup v-model:show="showPrivacySettings" position="bottom" round :style="{ maxHeight: '50%' }">
        <div class="profile__settings-popup">
          <div class="profile__settings-title">隐私设置</div>
          <van-cell-group>
            <van-cell title="公开我的学校" center>
              <van-switch v-model="privacySettings.showSchool" size="20px" active-color="#5B7B7A" />
            </van-cell>
            <van-cell title="公开我的打卡" center>
              <van-switch v-model="privacySettings.showCheckIn" size="20px" active-color="#5B7B7A" />
            </van-cell>
            <van-cell title="允许陌生人搭子" center>
              <van-switch v-model="privacySettings.allowStranger" size="20px" active-color="#5B7B7A" />
            </van-cell>
          </van-cell-group>
        </div>
      </van-popup>

      <!-- 关于弹窗 -->
      <van-popup v-model:show="showAbout" position="bottom" round :style="{ maxHeight: '60%' }">
        <div class="profile__about-popup">
          <div class="profile__about-logo">
            <span class="profile__about-logo-text">皖</span>
          </div>
          <div class="profile__about-name">皖校通</div>
          <div class="profile__about-version">v1.0.0</div>
          <div class="profile__about-desc">徽派古建筑主题校园服务平台</div>
          <div class="profile__about-features">
            <div class="profile__about-feature">🏛️ 古建导览 · 深度体验徽派文化</div>
            <div class="profile__about-feature">📚 智慧教务 · 课表成绩一键查询</div>
            <div class="profile__about-feature">🪑 自习预约 · 座位实时在线预约</div>
            <div class="profile__about-feature">🤖 营造小匠 · AI古建知识助手</div>
          </div>
          <div class="profile__about-copyright">© 2026 皖校通团队 · 中国古代建筑成就主题</div>
        </div>
      </van-popup>

      <!-- 退出登录 -->
      <div class="profile__logout">
        <van-button block plain round color="#B85C38" @click="onLogout">退出登录</van-button>
      </div>
    </template>
  </div>
</template>

<script setup>
import { ref, computed, reactive } from 'vue'
import { useAuthStore } from '@/stores/auth'
import { useRouter } from 'vue-router'
import { showDialog, showToast } from 'vant'
import { mockBadgeList } from '@/mock'

const authStore = useAuthStore()
const router = useRouter()

const isLoggedIn = computed(() => authStore.isLoggedIn)
const isAdmin = computed(() => authStore.isAdmin)
const user = computed(() => authStore.user)
const badgeList = mockBadgeList

// 弹窗状态
const showThemePicker = ref(false)
const showNotificationSettings = ref(false)
const showPrivacySettings = ref(false)
const showAbout = ref(false)

// 主题切换
const themes = [
  { id: 'huizhou', name: '徽派风格', icon: '🏛️', gradient: 'linear-gradient(135deg, #3D5A59, #5B7B7A)' },
  { id: 'forbidden', name: '故宫风格', icon: '🏯', gradient: 'linear-gradient(135deg, #8B2500, #C4372D)' },
  { id: 'jiangnan', name: '江南园林', icon: '🌿', gradient: 'linear-gradient(135deg, #4A6741, #7BA05B)' },
]
const currentTheme = ref(localStorage.getItem('wanxiaotong_theme') || 'huizhou')
const currentThemeName = computed(() => themes.find(t => t.id === currentTheme.value)?.name || '徽派风格')

function switchTheme(themeId) {
  currentTheme.value = themeId
  localStorage.setItem('wanxiaotong_theme', themeId)
  showToast(`已切换为${themes.find(t => t.id === themeId)?.name}`)
  showThemePicker.value = false
}

// 通知设置
const notifSettings = reactive({
  reservation: true,
  activity: true,
  social: false,
  system: true,
})

// 隐私设置
const privacySettings = reactive({
  showSchool: true,
  showCheckIn: true,
  allowStranger: false,
})

// 隐藏的文件输入框引用
const avatarInput = ref(null)

// 点击头像触发文件选择
function onAvatarClick() {
  avatarInput.value?.click()
}

// 选择头像文件后处理
function onAvatarChange(e) {
  const file = e.target.files?.[0]
  if (!file) return
  // 校验文件类型
  const validTypes = ['image/jpeg', 'image/png', 'image/webp', 'image/gif', 'image/bmp']
  if (!validTypes.includes(file.type)) {
    showToast('请选择 jpg/png/webp 等常见图片格式')
    return
  }
  // 校验文件大小（最大5MB）
  if (file.size > 5 * 1024 * 1024) {
    showToast('图片大小不能超过5MB')
    return
  }
  // 使用FileReader实时预览
  const reader = new FileReader()
  reader.onload = (ev) => {
    const avatarUrl = ev.target.result
    // 更新用户头像数据
    authStore.updateUser({ avatar: avatarUrl })
    showToast('头像已更新')
  }
  reader.readAsDataURL(file)
  // 重置input，允许重复选择同一文件
  e.target.value = ''
}

// 退出登录
function onLogout() {
  showDialog({
    title: '提示',
    message: '确定要退出登录吗？',
    showCancelButton: true,
    confirmButtonColor: '#5B7B7A',
  }).then(() => {
    authStore.logout()
    router.push('/')
  }).catch(() => {})
}
</script>

<style scoped>
/* 未登录 */
.profile__login-hero {
  padding: 40px 24px;
  text-align: center;
}
.profile__login-logo {
  margin-bottom: 12px;
}
.profile__logo-text {
  display: inline-flex;
  width: 56px;
  height: 56px;
  border-radius: 14px;
  background: rgba(255,255,255,0.2);
  align-items: center;
  justify-content: center;
  font-size: 28px;
  font-weight: bold;
  color: #fff;
  border: 1px solid rgba(255,255,255,0.3);
}
.profile__login-title {
  font-size: 22px;
  font-weight: 700;
  color: #fff;
  margin-bottom: 6px;
}
.profile__login-desc {
  font-size: 14px;
  color: rgba(255,255,255,0.7);
}

/* 已登录 */
.profile__header {
  padding: 20px 16px 24px;
}
.profile__user-info {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 16px;
}
.profile__avatar-wrap {
  position: relative;
  width: 48px;
  height: 48px;
  flex-shrink: 0;
  cursor: pointer;
}
.profile__avatar {
  width: 48px;
  height: 48px;
  border-radius: 50%;
  background: rgba(255,255,255,0.2);
  display: flex;
  align-items: center;
  justify-content: center;
  color: #fff;
  font-size: 20px;
  font-weight: 600;
  transition: transform 0.2s;
}
.profile__avatar-wrap:hover .profile__avatar,
.profile__avatar-wrap:hover .profile__avatar-img {
  transform: scale(1.08);
}
.profile__avatar-img {
  width: 48px;
  height: 48px;
  border-radius: 50%;
  object-fit: cover;
  transition: transform 0.2s;
}
.profile__avatar-overlay {
  position: absolute;
  top: 0; left: 0; right: 0; bottom: 0;
  border-radius: 50%;
  background: rgba(0,0,0,0.4);
  display: flex;
  align-items: center;
  justify-content: center;
  opacity: 0;
  transition: opacity 0.2s;
}
.profile__avatar-wrap:hover .profile__avatar-overlay {
  opacity: 1;
}
.profile__avatar-badge {
  position: absolute;
  bottom: -2px;
  right: -6px;
  font-size: 9px;
  padding: 1px 4px;
  border-radius: 6px;
  background: linear-gradient(135deg, #C89B3C, #D4B060);
  color: #fff;
  font-weight: 600;
  white-space: nowrap;
  box-shadow: 0 1px 3px rgba(200,155,60,0.4);
}
.profile__user-detail {
  flex: 1;
}
.profile__user-name {
  font-size: 18px;
  font-weight: 600;
  color: #fff;
}
.profile__user-phone {
  font-size: 13px;
  color: rgba(255,255,255,0.7);
}
.profile__stats {
  display: flex;
  background: rgba(255,255,255,0.12);
  border-radius: 12px;
  padding: 12px 0;
}
.profile__stat-item {
  flex: 1;
  text-align: center;
}
.profile__stat-num {
  display: block;
  font-size: 20px;
  font-weight: 700;
  color: #fff;
}
.profile__stat-label {
  font-size: 12px;
  color: rgba(255,255,255,0.7);
}

/* 功能菜单 */
.profile__menu-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 12px 0;
}
.profile__menu-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 6px;
  font-size: 12px;
  color: #3D3229;
}
.profile__menu-icon {
  width: 44px;
  height: 44px;
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
}

/* 学习数据 */
.profile__section-title {
  font-size: 15px;
  font-weight: 600;
  color: #3D3229;
  margin-bottom: 12px;
}
.profile__study-stats {
  display: flex;
  gap: 12px;
}
.profile__study-item {
  flex: 1;
  text-align: center;
  padding: 12px 0;
  background: #F7F3EE;
  border-radius: 10px;
}
.profile__study-num {
  display: block;
  font-size: 22px;
  font-weight: 700;
  color: #5B7B7A;
}
.profile__study-label {
  font-size: 11px;
  color: #9B8E7E;
}

/* 退出登录 */
.profile__logout {
  padding: 24px 16px;
}

/* 古建成就徽章墙 */
.profile__badge-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 10px;
}
.profile__badge-item {
  text-align: center;
  padding: 8px 0;
}
.profile__badge-item--locked {
  opacity: 0.45;
}
.profile__badge-icon {
  width: 44px;
  height: 44px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 0 auto 4px;
}
.profile__badge-name {
  font-size: 10px;
  font-weight: 600;
  color: #3D3229;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.profile__badge-desc {
  font-size: 9px;
  color: #9B8E7E;
  margin-top: 1px;
}

/* 管理员后台入口 - 醒目样式 */
.profile__admin-banner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 16px 20px;
  margin: 12px 16px;
  background: linear-gradient(135deg, #1a3d35, #2d5a54);
  border-radius: 14px;
  border-left: 4px solid #C89B3C;
  box-shadow: 0 6px 24px rgba(26,61,53,0.25);
  cursor: pointer;
  transition: transform 0.25s, box-shadow 0.25s;
}
.profile__admin-banner:active {
  transform: scale(0.98);
  box-shadow: 0 3px 12px rgba(26,61,53,0.2);
}
.profile__admin-banner-left {
  display: flex;
  align-items: center;
  gap: 14px;
}
.profile__admin-badge-icon {
  font-size: 28px;
  width: 48px;
  height: 48px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: rgba(255,255,255,0.1);
  border-radius: 12px;
  flex-shrink: 0;
}
.profile__admin-banner-text {
  display: flex;
  flex-direction: column;
  gap: 2px;
}
.profile__admin-banner-title {
  font-size: 17px;
  font-weight: 700;
  color: #fff;
  letter-spacing: 1px;
}
.profile__admin-banner-desc {
  font-size: 11px;
  color: rgba(255,255,255,0.65);
  letter-spacing: 0.5px;
}

/* 积分中心 */
.profile__points-info {
  display: flex;
  align-items: center;
  gap: 16px;
}
.profile__points-num {
  text-align: center;
  min-width: 80px;
}
.profile__points-value {
  display: block;
  font-size: 28px;
  font-weight: 700;
  color: #C89B3C;
  font-variant-numeric: tabular-nums;
}
.profile__points-label {
  font-size: 11px;
  color: #9B8E7E;
}
.profile__points-rules {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 4px;
}
.profile__points-rule {
  font-size: 12px;
  color: #7A6F62;
  padding: 3px 0;
  border-bottom: 1px dashed #F0EAE0;
}

/* 主题切换 */
.profile__theme-badge {
  font-size: 12px;
  color: #5B7B7A;
  margin-right: 4px;
}
.profile__theme-picker {
  padding: 20px 16px;
}
.profile__theme-title {
  font-size: 16px;
  font-weight: 600;
  color: #3D3229;
  margin-bottom: 16px;
  text-align: center;
}
.profile__theme-list {
  display: flex;
  gap: 12px;
  justify-content: center;
}
.profile__theme-card {
  flex: 1;
  text-align: center;
  padding: 12px 8px;
  border-radius: 12px;
  border: 2px solid #F0EAE0;
  cursor: pointer;
  transition: border-color 0.2s;
}
.profile__theme-card--active {
  border-color: #5B7B7A;
}
.profile__theme-preview {
  width: 48px;
  height: 48px;
  border-radius: 50%;
  margin: 0 auto 8px;
  display: flex;
  align-items: center;
  justify-content: center;
}
.profile__theme-icon {
  font-size: 22px;
}
.profile__theme-name {
  font-size: 12px;
  font-weight: 500;
  color: #3D3229;
}

/* 设置弹窗 */
.profile__settings-popup {
  padding: 20px 0;
}
.profile__settings-title {
  font-size: 16px;
  font-weight: 600;
  color: #3D3229;
  margin-bottom: 8px;
  text-align: center;
}

/* 关于弹窗 */
.profile__about-popup {
  padding: 24px 20px;
  text-align: center;
}
.profile__about-logo {
  margin-bottom: 8px;
}
.profile__about-logo-text {
  display: inline-flex;
  width: 56px;
  height: 56px;
  border-radius: 14px;
  background: linear-gradient(135deg, #3D5A59, #5B7B7A);
  align-items: center;
  justify-content: center;
  font-size: 28px;
  font-weight: bold;
  color: #fff;
}
.profile__about-name {
  font-size: 20px;
  font-weight: 700;
  color: #3D3229;
  margin-bottom: 2px;
}
.profile__about-version {
  font-size: 12px;
  color: #9B8E7E;
  margin-bottom: 12px;
}
.profile__about-desc {
  font-size: 14px;
  color: #7A6F62;
  margin-bottom: 16px;
}
.profile__about-features {
  text-align: left;
  padding: 12px;
  background: #F7F3EE;
  border-radius: 10px;
  margin-bottom: 16px;
}
.profile__about-feature {
  font-size: 13px;
  color: #3D3229;
  padding: 4px 0;
}
.profile__about-copyright {
  font-size: 11px;
  color: #9B8E7E;
}
</style>
