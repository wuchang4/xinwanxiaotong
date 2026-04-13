<!-- 皖校通 - 编辑资料页 -->
<!-- 支持头像上传、实时预览、悬停遮罩 -->
<template>
  <div class="profile-edit sub-page-content">
    <div class="profile-edit__header hui-gradient-header">
      <van-nav-bar title="编辑资料" left-arrow @click-left="$router.back()" background="transparent" />
    </div>

    <!-- 头像上传区域 -->
    <div class="profile-edit__avatar-section">
      <div class="profile-edit__avatar-wrap" @click="onAvatarClick">
        <img v-if="user?.avatar" :src="user.avatar" class="profile-edit__avatar-img" />
        <div v-else class="profile-edit__avatar">
          {{ user?.name?.charAt(0) || '用' }}
        </div>
        <div class="profile-edit__avatar-overlay">
          <van-icon name="photograph" size="24" color="#fff" />
          <span class="profile-edit__avatar-hint">更换头像</span>
        </div>
        <div v-if="user?.points >= 1000" class="profile-edit__avatar-badge">卓越学子</div>
      </div>
      <input
        ref="avatarInput"
        type="file"
        accept=".jpg,.jpeg,.png,.webp,.gif,.bmp"
        style="display:none"
        @change="onAvatarChange"
      />
    </div>

    <!-- 资料表单 -->
    <div class="hui-card">
      <van-field v-model="form.name" label="姓名" placeholder="请输入姓名" />
      <van-field v-model="form.phone" label="手机号" placeholder="请输入手机号" type="tel" />
      <van-field v-model="form.studentId" label="学号" placeholder="请输入学号" />
      <van-field v-model="form.school" label="学校" placeholder="请输入学校" />
    </div>

    <div class="profile-edit__btn">
      <van-button block round type="primary" @click="onSave">保存修改</van-button>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useAuthStore } from '@/stores/auth'
import { showToast } from 'vant'

const authStore = useAuthStore()
const user = computed(() => authStore.user)

// 表单数据
const form = ref({
  name: user.value?.name || '',
  phone: user.value?.phone || '',
  studentId: user.value?.studentId || '',
  school: user.value?.school || '',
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
    authStore.updateUser({ avatar: avatarUrl })
    showToast('头像已更新')
  }
  reader.readAsDataURL(file)
  // 重置input，允许重复选择同一文件
  e.target.value = ''
}

// 保存资料
function onSave() {
  authStore.updateUser(form.value)
  showToast('保存成功')
}
</script>

<style scoped>
.profile-edit__header { padding: 0 16px 16px; }

/* 头像上传区域 */
.profile-edit__avatar-section {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 20px 0;
}
.profile-edit__avatar-wrap {
  position: relative;
  width: 72px;
  height: 72px;
  cursor: pointer;
}
.profile-edit__avatar {
  width: 72px;
  height: 72px;
  border-radius: 50%;
  background: linear-gradient(135deg, #3D5A59, #5B7B7A);
  display: flex;
  align-items: center;
  justify-content: center;
  color: #fff;
  font-size: 28px;
  font-weight: 600;
  transition: transform 0.2s;
}
.profile-edit__avatar-wrap:hover .profile-edit__avatar,
.profile-edit__avatar-wrap:hover .profile-edit__avatar-img {
  transform: scale(1.06);
}
.profile-edit__avatar-img {
  width: 72px;
  height: 72px;
  border-radius: 50%;
  object-fit: cover;
  transition: transform 0.2s;
}
.profile-edit__avatar-overlay {
  position: absolute;
  top: 0; left: 0; right: 0; bottom: 0;
  border-radius: 50%;
  background: rgba(0,0,0,0.45);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 2px;
  opacity: 0;
  transition: opacity 0.2s;
}
.profile-edit__avatar-wrap:hover .profile-edit__avatar-overlay {
  opacity: 1;
}
.profile-edit__avatar-hint {
  font-size: 10px;
  color: #fff;
}
.profile-edit__avatar-badge {
  position: absolute;
  bottom: -4px;
  left: 50%;
  transform: translateX(-50%);
  font-size: 9px;
  padding: 2px 8px;
  border-radius: 8px;
  background: linear-gradient(135deg, #C89B3C, #D4B060);
  color: #fff;
  font-weight: 600;
  white-space: nowrap;
  box-shadow: 0 1px 4px rgba(200,155,60,0.4);
}

.profile-edit__btn { padding: 16px; }
</style>
