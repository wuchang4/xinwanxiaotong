<!-- 皖校通 - 根组件 -->
<template>
  <div id="app-root">
    <!-- 全局错误提示 -->
    <van-toast v-model:show="globalError.show" type="fail" :message="globalError.message" :duration="4000" />
    <!-- 路由容器 -->
    <router-view v-if="!globalError.fatal" />
    <!-- 致命错误回退页面 -->
    <div v-else class="app-fallback">
      <div class="app-fallback-icon">⚠️</div>
      <div class="app-fallback-title">应用遇到问题</div>
      <div class="app-fallback-desc">{{ globalError.message }}</div>
      <van-button round type="primary" @click="recoverFromError">重新加载</van-button>
    </div>
  </div>
</template>

<script setup>
import { ref, onErrorCaptured } from 'vue'

// 全局错误状态
const globalError = ref({ show: false, message: '', fatal: false })

// 捕获组件树中的未处理错误
onErrorCaptured((err, instance, info) => {
  console.error('[全局错误捕获]', err, info)
  const msg = err.message || '发生未知错误'
  
  // 判断是否为致命错误（渲染失败等）
  if (msg.includes('Failed to fetch') || msg.includes('Cannot find module') || msg.includes('Unexpected token')) {
    globalError.value = { show: true, message: msg, fatal: true }
  } else {
    globalError.value = { show: true, message: msg.slice(0, 50), fatal: false }
  }
  
  // 阻止错误继续向上传播
  return false
})

// 全局JS错误监听
window.addEventListener('error', (event) => {
  console.error('[全局JS错误]', event.error)
  if (event.error?.message) {
    globalError.value = { show: true, message: event.error.message.slice(0, 50), fatal: false }
  }
})

// Promise未捕获异常监听
window.addEventListener('unhandledrejection', (event) => {
  console.error('[未捕获Promise拒绝]', event.reason)
  const msg = event.reason?.message || String(event.reason)
  globalError.value = { show: true, message: msg.slice(0, 50), fatal: false }
  event.preventDefault()
})

// 从错误中恢复
function recoverFromError() {
  globalError.value = { show: false, message: '', fatal: false }
  window.location.reload()
}
</script>

<style>
/* 全局样式已在theme.css中定义 */
.app-fallback {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  min-height: 100vh;
  background: #F7F3EE;
  text-align: center;
  padding: 40px 20px;
}
.app-fallback-icon { font-size: 48px; margin-bottom: 16px; }
.app-fallback-title { font-size: 18px; font-weight: 600; color: #3D3229; margin-bottom: 8px; }
.app-fallback-desc { font-size: 13px; color: #9B8E7E; margin-bottom: 24px; max-width: 280px; }
</style>