<!-- 皖校通 - 统计卡片组件 -->
<template>
  <div class="stat-card" :style="{ borderColor: color }">
    <div class="stat-card-icon" :style="{ backgroundColor: color + '15', color: color }">
      <van-icon :name="icon" size="20" />
    </div>
    <div class="stat-card-content">
      <div class="stat-card-value" :style="{ color }">{{ value }}</div>
      <div class="stat-card-label">{{ label }}</div>
    </div>
  </div>
</template>

<script setup>
defineProps({
  icon: {
    type: String,
    required: true
  },
  label: {
    type: String,
    required: true
  },
  value: {
    type: [String, Number],
    required: true
  },
  color: {
    type: String,
    default: '#C89B3C'
  }
})
</script>

<style scoped>
.stat-card {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 16px;
  background: #fff;
  border-radius: 12px;
  border-left: 3px solid #C89B3C;
  box-shadow: 0 2px 8px rgba(61, 50, 41, 0.06);
}
.stat-card-icon {
  width: 40px;
  height: 40px;
  border-radius: 10px;
  display: flex;
  align-items: center;
  justify-content: center;
}
.stat-card-content { flex: 1; }
.stat-card-value {
  font-size: 22px;
  font-weight: 700;
  line-height: 1.2;
}
.stat-card-label {
  font-size: 12px;
  color: #9B8E7E;
  margin-top: 2px;
}
</style>