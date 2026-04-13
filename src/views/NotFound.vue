<!-- 皖校通 - 404页面 -->
<template>
  <div class="not-found">
    <div class="not-found__content">
      <div class="not-found__icon">🏛️</div>
      <div class="not-found__title">页面不存在</div>
      <div class="not-found__desc">抱歉，你访问的页面不存在或已被移除</div>
      <div class="not-found__actions">
        <van-button type="primary" @click="goHome">返回首页</van-button>
        <van-button type="default" @click="goBack">返回上一页</van-button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { useRouter } from 'vue-router'
import { showToast } from 'vant'

const router = useRouter()

function goHome() {
  router.push('/')
  showToast('返回首页')
}

function goBack() {
  router.back()
}
</script>

<style scoped>
.not-found {
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  background: linear-gradient(135deg, #f7f3ee 0%, #e8e0d4 100%);
}

.not-found__content {
  text-align: center;
  padding: 40px 20px;
  background: #fff;
  border-radius: 16px;
  box-shadow: 0 8px 32px rgba(0,0,0,0.1);
  max-width: 400px;
  width: 90%;
}

.not-found__icon {
  font-size: 64px;
  margin-bottom: 20px;
  animation: float 3s ease-in-out infinite;
}

@keyframes float {
  0%, 100% {
    transform: translateY(0);
  }
  50% {
    transform: translateY(-10px);
  }
}

.not-found__title {
  font-size: 24px;
  font-weight: 600;
  color: #3D3229;
  margin-bottom: 12px;
}

.not-found__desc {
  font-size: 14px;
  color: #9B8E7E;
  margin-bottom: 32px;
  line-height: 1.5;
}

.not-found__actions {
  display: flex;
  gap: 12px;
  justify-content: center;
}

@media (max-width: 480px) {
  .not-found__content {
    padding: 32px 16px;
  }
  
  .not-found__icon {
    font-size: 48px;
  }
  
  .not-found__title {
    font-size: 20px;
  }
  
  .not-found__actions {
    flex-direction: column;
  }
}
</style>