<!-- 皖校通 - 空状态占位组件 -->
<template>
  <div class="empty-state">
    <div class="empty-state-icon">
      <van-icon :name="icon" size="48" :color="color" />
    </div>
    <div class="empty-state-title">{{ title }}</div>
    <div class="empty-state-desc" v-if="description">{{ description }}</div>
    <van-button 
      v-if="actionText" 
      round 
      type="primary" 
      size="small"
      @click="$emit('action')"
    >
      {{ actionText }}
    </van-button>
  </div>
</template>

<script setup>
defineProps({
  icon: {
    type: String,
    default: 'info-o'
  },
  title: {
    type: String,
    required: true
  },
  description: {
    type: String,
    default: ''
  },
  color: {
    type: String,
    default: '#9B8E7E'
  },
  actionText: {
    type: String,
    default: ''
  }
})

defineEmits(['action'])
</script>

<style scoped>
.empty-state {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 40px 20px;
  text-align: center;
}
.empty-state-icon { margin-bottom: 16px; }
.empty-state-title {
  font-size: 16px;
  font-weight: 600;
  color: #3D3229;
  margin-bottom: 8px;
}
.empty-state-desc {
  font-size: 13px;
  color: #9B8E7E;
  margin-bottom: 20px;
  max-width: 260px;
}
</style>