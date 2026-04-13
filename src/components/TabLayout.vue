<!-- 皖校通 - Tab布局组件（包含底部导航栏） -->
<template>
  <div class="tab-layout">
    <!-- 页面内容 -->
    <div class="tab-layout__content">
      <router-view />
    </div>
    <!-- 底部TabBar - 不使用route模式，手动控制 -->
    <van-tabbar v-model="active" active-color="#5B7B7A" inactive-color="#9B8E7E" @change="onTabChange">
      <van-tabbar-item icon="home-o">首页</van-tabbar-item>
      <van-tabbar-item icon="apps-o">服务</van-tabbar-item>
      <van-tabbar-item icon="chat-o">皖韵</van-tabbar-item>
      <van-tabbar-item icon="user-o">我的</van-tabbar-item>
    </van-tabbar>
  </div>
</template>

<script setup>
import { ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'

const route = useRoute()
const router = useRouter()
const active = ref(0)

// Tab路径映射
const tabPaths = ['/', '/services', '/social', '/profile']

// 根据路由切换Tab高亮
watch(() => route.path, (path) => {
  const idx = tabPaths.indexOf(path)
  if (idx >= 0) active.value = idx
}, { immediate: true })

// 点击Tab切换路由
function onTabChange(idx) {
  const path = tabPaths[idx]
  if (path && route.path !== path) {
    router.push(path)
  }
}
</script>

<style scoped>
.tab-layout {
  min-height: 100vh;
  background: var(--hui-bg);
}
.tab-layout__content {
  padding-bottom: 56px;
}
</style>
