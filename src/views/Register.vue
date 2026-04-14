<!-- 皖校通 - 注册页 -->
<!-- 注册字段：手机号 + 学号 + 昵称 + 密码 + 学校选择 -->
<template>
  <div class="register sub-page-content">
    <!-- 顶部 -->
    <div class="register__header hui-gradient-header">
      <van-nav-bar title="注册" left-arrow @click-left="$router.back()" background="transparent" />
      <div class="register__title">创建账号</div>
      <div class="register__desc">加入皖校通，开启智慧校园之旅</div>
    </div>

    <!-- 注册表单 -->
    <div class="register__card">
      <van-form @submit="onRegister">
        <van-cell-group inset>
          <van-field v-model="form.phone" label="手机号" placeholder="请输入手机号" type="tel" maxlength="11"
            :rules="[{ pattern: /^1\d{10}$/, message: '请输入正确的手机号' }]" />
          <van-field v-model="form.studentId" label="学号" placeholder="请输入学号"
            :rules="[
              { required: true, message: '请输入学号' },
              { pattern: /^[a-zA-Z0-9]{5,20}$/, message: '学号为5-20位字母或数字' }
            ]" />
          <van-field v-model="form.name" label="昵称" placeholder="请输入昵称"
            :rules="[{ required: true, message: '请输入昵称' }]" />
          <van-field v-model="form.password" label="密码" placeholder="请设置密码（6位以上）" type="password"
            :rules="[{ required: true, validator: val => val.length >= 6, message: '密码至少6位' }]" />
          <van-field v-model="form.school" label="学校" placeholder="请选择学校" readonly is-link @click="showSchoolPicker = true" />
        </van-cell-group>

        <div class="register__agreement">
          <van-checkbox v-model="agreed" shape="square" icon-size="14">
            <span class="register__agreement-text">
              我已阅读并同意<span class="register__link">《用户协议》</span>和<span class="register__link">《隐私政策》</span>
            </span>
          </van-checkbox>
        </div>

        <div class="register__btn-wrap">
          <van-button block round type="primary" native-type="submit" :disabled="!agreed" :loading="loading">注册</van-button>
        </div>
      </van-form>

      <div class="register__login">
        已有账号？<span class="register__link" @click="$router.push('/login')">立即登录</span>
      </div>
    </div>

    <!-- 学校选择器 -->
    <van-popup v-model:show="showSchoolPicker" round position="bottom">
      <van-picker :columns="schools" @confirm="onSchoolConfirm" @cancel="showSchoolPicker = false" />
    </van-popup>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth'
import { showToast } from 'vant'

const router = useRouter()
const authStore = useAuthStore()

// 表单数据
const form = ref({
  phone: '',
  studentId: '',
  name: '',
  school: '',
  password: '',
})
const agreed = ref(false)
const showSchoolPicker = ref(false)
const loading = ref(false)

// 学校列表
const schools = [
  { text: '安徽大学', value: '安徽大学' },
  { text: '合肥工业大学', value: '合肥工业大学' },
  { text: '安徽师范大学', value: '安徽师范大学' },
  { text: '安徽农业大学', value: '安徽农业大学' },
  { text: '安徽医科大学', value: '安徽医科大学' },
]

// 学校选择确认
function onSchoolConfirm({ selectedOptions }) {
  form.value.school = selectedOptions[0]?.text || ''
  showSchoolPicker.value = false
}

// 注册
async function onRegister() {
  if (!agreed.value) {
    showToast('请先同意用户协议')
    return
  }
  loading.value = true
  try {
    // 调用authStore.register，注册成功后自动登录
    await authStore.register(form.value)
    showToast('注册成功')
    router.replace('/')
  } catch (error) {
    showToast(error.message || '注册失败')
  } finally {
    loading.value = false
  }
}
</script>

<style scoped>
.register__header {
  padding: 0 16px 24px;
}
.register__title {
  font-size: 24px;
  font-weight: 700;
  color: #fff;
  margin-top: 8px;
}
.register__desc {
  font-size: 14px;
  color: rgba(255,255,255,0.7);
  margin-top: 6px;
}
.register__card {
  margin: -16px 16px 0;
  background: #fff;
  border-radius: 16px;
  padding: 24px 20px;
  box-shadow: 0 4px 16px rgba(61,50,41,0.08);
  position: relative;
}
.register__agreement {
  padding: 12px 16px 0;
}
.register__agreement-text {
  font-size: 12px;
  color: #9B8E7E;
}
.register__link {
  color: #5B7B7A;
  font-size: 12px;
}
.register__btn-wrap {
  padding: 16px 16px 0;
}
.register__login {
  text-align: center;
  margin-top: 16px;
  font-size: 14px;
  color: #9B8E7E;
}
</style>
