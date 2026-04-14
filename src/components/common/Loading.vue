<!-- 皖校通 - 加载状态组件 -->
<template>
  <div class="loading-container" :class="{ 'full-screen': fullScreen }">
    <van-loading :size="size" :color="color" vertical>
      <template v-if="text">
        {{ text }}
      </template>
    </van-loading>
  </div>
</template>

<script setup>
defineProps({
  size: {
    type: [String, Number],
    default: '24'
  },
  color: {
    type: String,
    default: '#C89B3C'
  },
  text: {
    type: String,
    default: ''
  },
  fullScreen: {
    type: Boolean,
    default: false
  }
})
</script>

<style scoped>
.loading-container {
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20px;
}
.loading-container.full-screen {
  min-height: 100vh;
}
</style>