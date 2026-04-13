<!-- 皖校通 - 绩点换算页 -->
<template>
  <div class="gpa-calculator sub-page-content">
    <!-- 顶部 -->
    <div class="gpa__header hui-gradient-header">
      <van-nav-bar title="绩点换算" left-arrow @click-left="$router.back()" background="transparent" />
      <div class="gpa__subtitle">智能绩点计算工具</div>
    </div>

    <!-- GPA展示 -->
    <div class="gpa__display">
      <div class="gpa__display-card">
        <div class="gpa__display-label">当前GPA</div>
        <div class="gpa__display-value">{{ calculatedGPA }}</div>
      </div>
    </div>

    <!-- 课程列表 -->
    <div class="hui-card">
      <div class="gpa__section-header">
        <div class="gpa__section-title">课程列表</div>
        <van-button size="small" plain round icon="plus" color="#5B7B7A" @click="addCourse">添加课程</van-button>
      </div>
      <div v-for="(course, i) in courses" :key="i" class="gpa__course-item">
        <van-field v-model="course.name" placeholder="课程名" label="" />
        <van-field v-model="course.credit" placeholder="学分" type="digit" label="" style="width:70px" />
        <van-field v-model="course.score" placeholder="分数" type="digit" label="" style="width:70px" />
        <van-icon name="delete-o" size="18" color="#B85C38" @click="removeCourse(i)" />
      </div>
    </div>

    <!-- 计算按钮 -->
    <div class="gpa__calc-btn">
      <van-button block round type="primary" @click="calculateGPA">计算绩点</van-button>
    </div>

    <!-- 等级对照表 -->
    <div class="hui-card">
      <div class="gpa__section-title">等级对照表</div>
      <div class="gpa__table">
        <div class="gpa__table-header">
          <span>等级</span>
          <span>绩点</span>
          <span>分数段</span>
        </div>
        <div v-for="row in gpaTable" :key="row.grade" class="gpa__table-row">
          <span class="gpa__table-grade">{{ row.grade }}</span>
          <span class="gpa__table-gpa">{{ row.gpa }}</span>
          <span class="gpa__table-score">{{ row.score }}</span>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { mockGPACourses, mockGPATable } from '@/mock'
import { showToast } from 'vant'

const courses = ref(JSON.parse(JSON.stringify(mockGPACourses)))
const gpaTable = mockGPATable
const gpa = ref(null)

// 计算GPA
const calculatedGPA = computed(() => gpa.value !== null ? gpa.value.toFixed(2) : '--')

// 分数转等级
function scoreToGrade(score) {
  const s = parseInt(score)
  if (s >= 95) return 4.0
  if (s >= 90) return 3.8
  if (s >= 85) return 3.6
  if (s >= 82) return 3.3
  if (s >= 78) return 3.0
  if (s >= 75) return 2.7
  if (s >= 72) return 2.3
  if (s >= 68) return 2.0
  if (s >= 64) return 1.5
  if (s >= 60) return 1.0
  return 0
}

// 计算绩点
function calculateGPA() {
  let totalPoints = 0
  let totalCredits = 0
  for (const c of courses.value) {
    if (c.score && c.credit) {
      const gradePoint = scoreToGrade(c.score)
      totalPoints += gradePoint * parseFloat(c.credit)
      totalCredits += parseFloat(c.credit)
    }
  }
  if (totalCredits === 0) {
    showToast('请填写课程信息')
    return
  }
  gpa.value = totalPoints / totalCredits
  showToast(`GPA: ${gpa.value.toFixed(2)}`)
}

// 添加课程
function addCourse() {
  courses.value.push({ id: Date.now(), name: '', credit: '', score: '', grade: '' })
}

// 删除课程
function removeCourse(index) {
  courses.value.splice(index, 1)
}
</script>

<style scoped>
.gpa__header {
  padding: 0 16px 16px;
}
.gpa__subtitle {
  font-size: 13px;
  color: rgba(255,255,255,0.7);
  margin-top: 4px;
}

/* GPA展示 */
.gpa__display {
  padding: 16px;
}
.gpa__display-card {
  text-align: center;
  background: #fff;
  border-radius: 16px;
  padding: 24px;
  box-shadow: 0 4px 16px rgba(61,50,41,0.08);
}
.gpa__display-label {
  font-size: 14px;
  color: #9B8E7E;
  margin-bottom: 8px;
}
.gpa__display-value {
  font-size: 48px;
  font-weight: 700;
  color: #5B7B7A;
}

/* 课程列表 */
.gpa__section-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 12px;
}
.gpa__section-title {
  font-size: 15px;
  font-weight: 600;
  color: #3D3229;
}
.gpa__course-item {
  display: flex;
  align-items: center;
  gap: 4px;
  padding: 4px 0;
  border-bottom: 1px solid #F0EAE0;
}
.gpa__course-item:last-child {
  border-bottom: none;
}

/* 计算按钮 */
.gpa__calc-btn {
  padding: 0 16px 12px;
}

/* 对照表 */
.gpa__table {
  font-size: 13px;
}
.gpa__table-header {
  display: flex;
  padding: 8px 0;
  border-bottom: 1px solid #E8E0D4;
  font-weight: 600;
  color: #3D3229;
}
.gpa__table-header span,
.gpa__table-row span {
  flex: 1;
  text-align: center;
}
.gpa__table-row {
  display: flex;
  padding: 6px 0;
  border-bottom: 1px solid #F0EAE0;
  color: #7A6F62;
}
.gpa__table-row:last-child {
  border-bottom: none;
}
.gpa__table-grade {
  font-weight: 600;
  color: #3D3229;
}
.gpa__table-gpa {
  color: #5B7B7A;
  font-weight: 500;
}
</style>
