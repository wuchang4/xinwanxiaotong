<!-- 皖校通 - 登录页 -->
<!-- 登录字段：手机号 + 学号 -->
<template>
  <div class="login sub-page-content">
    <!-- 顶部视频背景 -->
    <div class="login__hero">
      <video
        class="login__hero-video"
        src="/login-video.mp4"
        autoplay
        muted
        loop
        playsinline
        object-fit="cover"
      ></video>
      <div class="login__hero-overlay"></div>
      <!-- 徽派古建线稿装饰 -->
      <div class="login__hero-lineart">
        <div class="login__lineart-matou"></div>
        <div class="login__lineart-paifang"></div>
        <div class="login__lineart-window"></div>
      </div>
      <div class="login__hero-content">
        <div class="login__logo">
          <span class="login__logo-text">皖</span>
        </div>
        <div class="login__brand">皖校通</div>
        <div class="login__slogan">徽派古建筑主题校园服务平台</div>
      </div>
    </div>

    <!-- 登录卡片 -->
    <div class="login__card">
      <!-- 安全提示（如果是从其他页面重定向过来的） -->
      <div v-if="redirectReason" class="login__security-notice" :class="{ 'warning': redirectReason.includes('过期') }">
        <van-icon name="info-o" />
        <span>{{ redirectReason }}</span>
      </div>

      <div class="login__card-title">账号登录</div>
      
      <van-form @submit="onLogin" ref="formRef">
        <van-cell-group inset>
          <van-field
            v-model="phone"
            name="phone"
            label="手机号"
            placeholder="请输入手机号"
            type="tel"
            maxlength="11"
            :rules="[
              { required: true, message: '请输入手机号' },
              { pattern: /^1[3-9]\d{9}$/, message: '请输入正确的手机号格式' }
            ]"
          />
          <van-field
            v-model="studentId"
            name="studentId"
            label="学号"
            placeholder="请输入学号"
            :rules="[
              { required: true, message: '请输入学号' },
              { pattern: /^[a-zA-Z0-9]{5,20}$/, message: '学号为5-20位字母或数字' }
            ]"
          />
        </van-cell-group>

        <!-- 记住我 & 协议 -->
        <div class="login__options">
          <van-checkbox v-model="rememberMe" shape="square" icon-size="16">记住我</van-checkbox>
        </div>
        <div class="login__agreement">
          <van-checkbox v-model="agreed" shape="square" icon-size="14">
            <span class="login__agreement-text">
              我已阅读并同意<span class="login__link">《用户协议》</span>和<span class="login__link">《隐私政策》</span>
            </span>
          </van-checkbox>
        </div>

        <!-- 登录按钮（斗拱造型） -->
        <div class="login__btn-wrap">
          <div class="login__dougou-cap"></div>
          <van-button 
            block 
            round 
            type="primary" 
            native-type="submit" 
            :disabled="!agreed" 
            :loading="loading" 
            class="login__dougou-btn"
          >
            {{ loading ? '登录中...' : '登录' }}
          </van-button>
        </div>
      </van-form>

      <!-- 注册入口 -->
      <div class="login__register">
        还没有账号？<span class="login__link" @click="$router.push('/register')">立即注册</span>
      </div>

      <!-- 测试账号提示 -->
      <div class="login__test-hint">
        <div class="login__test-title">测试账号</div>
        <div class="login__test-item" @click="fillTestAccount('user')">
          <strong>普通用户：</strong>13811111111 / 2024010001
        </div>
        <div class="login__test-item" @click="fillTestAccount('admin')">
          <strong>管理员：</strong>13800138000 / admin
        </div>
      </div>

      <!-- 安全提示信息 -->
      <div class="login__security-info">
        <van-icon name="shield-o" size="14" />
        <span>您的信息安全由我们全程保护</span>
      </div>
    </div>

    <!-- 底部装饰 -->
    <div class="login__footer">
      <div class="login__deco-line"></div>
      <span class="login__footer-text">徽派文化 · 智慧校园</span>
      <div class="login__deco-line"></div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { useAuthStore } from '@/stores/auth'
import { showToast, showDialog } from 'vant'

const router = useRouter()
const route = useRoute()
const authStore = useAuthStore()

// 表单数据
const phone = ref('')
const studentId = ref('')
const rememberMe = ref(false)
const agreed = ref(false)
const loading = ref(false)
const formRef = ref(null)

// 计算重定向原因（用于显示提示）
const redirectReason = computed(() => {
  const reason = route.query.reason
  
  if (reason) {
    switch(reason) {
      case 'expired':
        return '您的登录已过期，请重新登录'
      case 'unauthorized':
        return '您需要登录才能访问此功能'
      case 'logout':
        return '您已成功退出登录'
      default:
        return decodeURIComponent(reason)
    }
  }
  
  // 检查是否有重定向路径，说明用户尝试访问了受保护的页面
  const redirectPath = localStorage.getItem('wanxiaotong_redirect_path')
  if (redirectPath && !route.query.noHint) {
    return '请先登录以继续访问'
  }
  
  return null
})

// 页面加载时恢复记住的账号
onMounted(() => {
  // 恢复记住的账号
  const saved = localStorage.getItem('wanxiaotong_remember')
  if (saved) {
    try {
      const data = JSON.parse(saved)
      phone.value = data.phone || ''
      studentId.value = data.studentId || ''
      rememberMe.value = true
    } catch (e) {
      // 忽略解析错误
    }
  }
  
  // 清除可能存在的无效认证状态
  authStore.refreshUser()
})

// 填充测试账号
function fillTestAccount(type) {
  if (type === 'user') {
    phone.value = '13811111111'
    studentId.value = '2024010001'
  } else if (type === 'admin') {
    phone.value = '13800138000'
    studentId.value = 'admin'
  }
  showToast('已填充测试账号')
}

// 登录
async function onLogin() {
  // 验证表单
  try {
    await formRef.value?.validate()
  } catch (e) {
    showToast('请正确填写所有必填项')
    return
  }
  
  if (!agreed.value) {
    showToast('请先同意用户协议')
    return
  }
  
  loading.value = true
  try {
    // 调用登录API
    const user = await authStore.login(phone.value, studentId.value)
    
    console.log('[Login] 登录成功:', user.name)
    
    // 记住我功能
    if (rememberMe.value) {
      localStorage.setItem('wanxiaotong_remember', JSON.stringify({
        phone: phone.value,
        studentId: studentId.value,
      }))
    } else {
      localStorage.removeItem('wanxiaotong_remember')
    }
    
    showToast({
      type: 'success',
      message: `欢迎回来，${user.name}！`,
      duration: 1500
    })
    
    // 短暂延迟后跳转，让用户看到成功提示
    setTimeout(() => {
      // 检查是否有重定向路径
      const redirectPath = localStorage.getItem('wanxiaotong_redirect_path')
      if (redirectPath) {
        console.log('[Login] 跳转到原目标:', redirectPath)
        localStorage.removeItem('wanxiaotong_redirect_path')
        router.replace(redirectPath)
      } else {
        router.replace('/')
      }
    }, 500)
    
  } catch (error) {
    console.error('[Login] 登录失败:', error)
    
    // 根据错误类型显示不同提示
    let errorMessage = '登录失败'
    if (error.message.includes('不存在')) {
      errorMessage = '账号或学号不正确'
    } else if (error.message.includes('密码') || error.message.includes('验证')) {
      errorMessage = '身份验证失败，请检查学号是否正确'
    } else if (error.message.includes('网络') || error.message.includes('timeout')) {
      errorMessage = '网络连接失败，请检查网络后重试'
    } else if (error.message.includes('频繁')) {
      errorMessage = '操作过于频繁，请稍后再试'
    } else {
      errorMessage = error.message || '登录失败，请检查手机号和学号是否正确'
    }
    
    showToast(errorMessage)
  } finally {
    loading.value = false
  }
}
</script>

<style scoped>
.login__hero {
  position: relative;
  overflow: hidden;
  height: 220px;
}
@media (min-width: 768px) {
  .login__hero {
    height: 280px;
  }
}
.login__hero-video {
  position: absolute;
  top: 0; left: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  z-index: 0;
}
.login__hero-overlay {
  position: absolute;
  top: 0; left: 0; right: 0; bottom: 0;
  background: linear-gradient(135deg, rgba(61,90,89,0.88), rgba(91,123,122,0.78));
}

/* 徽派古建线稿装饰 */
.login__hero-lineart {
  position: absolute;
  top: 0; left: 0; right: 0; bottom: 0;
  pointer-events: none;
  overflow: hidden;
}
.login__lineart-matou {
  position: absolute;
  right: 8%;
  top: 8%;
  width: 60px;
  height: 80px;
  border: 1.5px solid rgba(255,255,255,0.15);
  border-radius: 2px 2px 0 0;
  opacity: 0.4;
}
.login__lineart-matou::before {
  content: '';
  position: absolute;
  top: -12px;
  left: -8px;
  right: -8px;
  height: 12px;
  border: 1.5px solid rgba(255,255,255,0.12);
  border-bottom: none;
  border-radius: 2px 2px 0 0;
}
.login__lineart-matou::after {
  content: '';
  position: absolute;
  top: -20px;
  left: -16px;
  right: -16px;
  height: 10px;
  border: 1.5px solid rgba(255,255,255,0.08);
  border-bottom: none;
  border-radius: 2px 2px 0 0;
}
.login__lineart-paifang {
  position: absolute;
  left: 5%;
  bottom: 12%;
  width: 50px;
  height: 70px;
  border: 1.5px solid rgba(255,255,255,0.1);
  border-radius: 2px;
  opacity: 0.3;
}
.login__lineart-paifang::before {
  content: '';
  position: absolute;
  top: -8px;
  left: -10px;
  right: -10px;
  height: 6px;
  border: 1.5px solid rgba(255,255,255,0.08);
  border-radius: 1px;
}
.login__lineart-window {
  position: absolute;
  left: 15%;
  top: 15%;
  width: 30px;
  height: 40px;
  border: 1.5px solid rgba(255,255,255,0.1);
  border-radius: 50% 50% 0 0;
  opacity: 0.25;
}
.login__lineart-window::before {
  content: '';
  position: absolute;
  top: 50%;
  left: 0;
  right: 0;
  height: 0;
  border-top: 1.5px solid rgba(255,255,255,0.08);
}
.login__lineart-window::after {
  content: '';
  position: absolute;
  left: 50%;
  top: 0;
  bottom: 0;
  width: 0;
  border-left: 1.5px solid rgba(255,255,255,0.08);
}
.login__hero-content {
  position: relative;
  z-index: 1;
  padding: 40px 24px 30px;
  text-align: center;
  color: #fff;
}
@media (min-width: 768px) {
  .login__hero-content {
    padding: 50px 24px 35px;
  }
}
.login__logo {
  margin-bottom: 12px;
}
.login__logo-text {
  display: inline-flex;
  width: 64px;
  height: 64px;
  border-radius: 16px;
  background: rgba(255,255,255,0.2);
  align-items: center;
  justify-content: center;
  font-family: var(--hui-font-display);
  font-size: 32px;
  font-weight: bold;
  border: 1px solid rgba(255,255,255,0.3);
}
.login__brand {
  font-family: var(--hui-font-display);
  font-size: 28px;
  font-weight: 700;
  letter-spacing: 4px;
  margin-bottom: 6px;
}
.login__slogan {
  font-size: 13px;
  opacity: 0.8;
  letter-spacing: 2px;
}

/* 登录卡片 */
.login__card {
  margin: -20px 16px 0;
  background: #fff;
  border-radius: 16px;
  padding: 24px 20px;
  box-shadow: 0 4px 16px rgba(61,50,41,0.08);
  position: relative;
}
.login__card-title {
  font-family: var(--hui-font-display);
  font-size: 20px;
  font-weight: 600;
  color: #3D3229;
  margin-bottom: 20px;
  letter-spacing: 2px;
}

/* 安全提示横幅 */
.login__security-notice {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 10px 14px;
  margin-bottom: 16px;
  background: #E8F4F8;
  border-radius: 8px;
  border-left: 3px solid #5B7B7A;
  font-size: 13px;
  color: #5B7B7A;
}
.login__security-notice.warning {
  background: #FFF3E0;
  border-left-color: #FF9800;
  color: #E65100;
}

.login__options {
  padding: 12px 16px 0;
}
.login__agreement {
  padding: 8px 16px 0;
}
.login__agreement-text {
  font-size: 12px;
  color: #9B8E7E;
}
.login__link {
  color: #5B7B7A;
  font-size: 12px;
  cursor: pointer;
}
.login__btn-wrap {
  padding: 20px 16px 0;
  position: relative;
}
/* 斗拱造型按钮帽 */
.login__dougou-cap {
  width: 60%;
  height: 6px;
  margin: 0 auto 0;
  background: linear-gradient(90deg, transparent, #5B7B7A, transparent);
  border-radius: 2px 2px 0 0;
  opacity: 0.5;
}
.login__dougou-btn {
  margin-top: -1px;
}
.login__register {
  text-align: center;
  margin-top: 16px;
  font-size: 14px;
  color: #9B8E7E;
}

/* 测试账号提示 */
.login__test-hint {
  margin-top: 16px;
  padding: 12px;
  background: #F7F3EE;
  border-radius: 8px;
  border: 1px dashed #E8E0D4;
}
.login__test-title {
  font-size: 12px;
  font-weight: 600;
  color: #7A6F62;
  margin-bottom: 8px;
}
.login__test-item {
  font-size: 11px;
  color: #9B8E7E;
  line-height: 1.8;
  cursor: pointer;
  transition: color 0.2s;
}
.login__test-item:hover {
  color: #5B7B7A;
}
.login__test-item strong {
  color: #7A6F62;
  font-weight: 600;
}

/* 安全信息 */
.login__security-info {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  margin-top: 12px;
  font-size: 11px;
  color: #B8AEA2;
}

/* 底部装饰 */
.login__footer {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 12px;
  padding: 40px 24px;
}
.login__deco-line {
  width: 40px;
  height: 1px;
  background: #E8E0D4;
}
.login__footer-text {
  font-size: 12px;
  color: #9B8E7E;
}
</style>