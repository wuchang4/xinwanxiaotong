<!-- 皖校通 - AI健身计划页 -->
<template>
  <div class="fitness-plan sub-page-content">
    <!-- 顶部 -->
    <div class="fitness-plan__header hui-gradient-header">
      <van-nav-bar title="AI健身计划" left-arrow @click-left="$router.back()" background="transparent" />
    </div>

    <!-- 个人信息 -->
    <div class="hui-card">
      <div class="fitness-plan__section-title">基本信息</div>
      <van-field v-model="form.height" label="身高" placeholder="cm" type="digit" />
      <van-field v-model="form.weight" label="体重" placeholder="kg" type="digit" />
      <van-field v-model="form.age" label="年龄" placeholder="岁" type="digit" />
      <van-field v-model="form.goal" label="目标" placeholder="如：减脂5kg" />
    </div>

    <!-- 生成计划 -->
    <div class="fitness-plan__btn-wrap">
      <van-button block round type="primary" icon="magic" @click="onGenerate" :loading="loading">
        {{ loading ? 'AI生成中...' : '生成AI训练计划' }}
      </van-button>
    </div>

    <!-- 计划结果 -->
    <div v-if="plan" class="hui-card">
      <div class="fitness-plan__plan-header">
        <van-icon name="magic" size="16" color="#5B7B7A" />
        <span class="fitness-plan__plan-title">AI训练计划</span>
      </div>
      <div class="fitness-plan__plan-content">
        <div v-for="(day, i) in plan" :key="i" class="fitness-plan__day">
          <div class="fitness-plan__day-title">{{ day.title }}</div>
          <div v-for="ex in day.exercises" :key="ex.name" class="fitness-plan__exercise">
            <span class="fitness-plan__ex-name">{{ ex.name }}</span>
            <span class="fitness-plan__ex-detail">{{ ex.detail }}</span>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { showToast } from 'vant'

const form = ref({ height: '', weight: '', age: '', goal: '' })
const loading = ref(false)
const plan = ref(null)

// 生成计划
function onGenerate() {
  loading.value = true
  setTimeout(() => {
    plan.value = [
      {
        title: '周一 - 有氧训练',
        exercises: [
          { name: '慢跑', detail: '30分钟 · 心率130-150' },
          { name: '跳绳', detail: '3组x100次' },
          { name: '拉伸', detail: '10分钟全身拉伸' },
        ]
      },
      {
        title: '周三 - 力量训练',
        exercises: [
          { name: '俯卧撑', detail: '4组x15次' },
          { name: '深蹲', detail: '4组x20次' },
          { name: '平板支撑', detail: '3组x60秒' },
        ]
      },
      {
        title: '周五 - 有氧+核心',
        exercises: [
          { name: '快走', detail: '20分钟' },
          { name: '卷腹', detail: '3组x20次' },
          { name: '俄罗斯转体', detail: '3组x20次' },
        ]
      },
      {
        title: '周日 - 休息日',
        exercises: [
          { name: '瑜伽', detail: '30分钟轻度拉伸' },
          { name: '散步', detail: '20分钟' },
        ]
      },
    ]
    loading.value = false
    showToast('计划生成成功')
  }, 1500)
}
</script>

<style scoped>
.fitness-plan__header {
  padding: 0 16px 16px;
}
.fitness-plan__section-title {
  font-size: 15px;
  font-weight: 600;
  color: #3D3229;
  margin-bottom: 12px;
}
.fitness-plan__btn-wrap {
  padding: 16px;
}
.fitness-plan__plan-header {
  display: flex;
  align-items: center;
  gap: 6px;
  margin-bottom: 12px;
}
.fitness-plan__plan-title {
  font-size: 15px;
  font-weight: 600;
  color: #3D3229;
}
.fitness-plan__day {
  margin-bottom: 12px;
  padding-bottom: 12px;
  border-bottom: 1px solid #F0EAE0;
}
.fitness-plan__day:last-child {
  border-bottom: none;
  margin-bottom: 0;
}
.fitness-plan__day-title {
  font-size: 14px;
  font-weight: 600;
  color: #5B7B7A;
  margin-bottom: 6px;
}
.fitness-plan__exercise {
  display: flex;
  justify-content: space-between;
  padding: 4px 0;
  font-size: 13px;
}
.fitness-plan__ex-name {
  color: #3D3229;
}
.fitness-plan__ex-detail {
  color: #9B8E7E;
}
</style>
