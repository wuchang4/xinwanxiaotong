<!-- 皖校通 - 一键报修页 -->
<template>
  <div class="repair sub-page-content">
    <!-- 顶部 -->
    <div class="repair__header hui-gradient-header">
      <van-nav-bar title="一键报修" left-arrow @click-left="$router.back()" background="transparent" />
      <div class="repair__header-actions">
        <van-button size="small" round @click="$router.push('/my-reservations')" style="background:rgba(255,255,255,0.2);border:1px solid rgba(255,255,255,0.5);color:#fff">报修记录</van-button>
      </div>
    </div>

    <!-- 紧急提示 -->
    <div class="repair__urgent">
      <van-icon name="warning-o" color="#B85C38" size="16" />
      <span>如遇紧急情况（漏水、断电等），请直接拨打物业电话</span>
    </div>

    <!-- 报修记录 -->
    <div class="hui-card" v-if="records.length > 0">
      <div class="repair__section-header">
        <div class="repair__section-title">报修记录</div>
        <span class="repair__expand" @click="recordsExpanded = !recordsExpanded">
          {{ recordsExpanded ? '收起' : '展开' }}
        </span>
      </div>
      <div v-if="recordsExpanded" class="repair__records">
        <div v-for="r in records" :key="r.id" class="repair__record-item">
          <div class="repair__record-title">{{ r.title }}</div>
          <div class="repair__record-meta">
            <span class="repair__record-type">{{ r.type }}</span>
            <span :class="['repair__record-status', r.status === '已处理' ? 'repair__record-status--done' : 'repair__record-status--pending']">
              {{ r.status }}
            </span>
            <span class="repair__record-time">{{ r.time }}</span>
          </div>
        </div>
      </div>
    </div>

    <!-- 问题类型 -->
    <div class="hui-card">
      <div class="repair__section-title">选择问题类型</div>
      <div class="repair__type-grid">
        <div
          v-for="t in types"
          :key="t.id"
          :class="['repair__type-item', { 'repair__type-item--active': selectedType === t.id }]"
          @click="selectedType = t.id"
        >
          <div class="repair__type-icon" :style="{ background: t.color + '14' }">
            <van-icon :name="t.icon" size="24" :color="t.color" />
          </div>
          <span class="repair__type-name">{{ t.name }}</span>
        </div>
      </div>
    </div>

    <!-- 报修表单 -->
    <div class="hui-card">
      <div class="repair__section-title">报修信息</div>
      <van-form @submit="onSubmit">
        <van-field v-model="form.title" label="标题" placeholder="简要描述问题" :rules="[{ required: true, message: '请输入标题' }]" />
        <van-field v-model="form.description" type="textarea" label="描述" placeholder="详细描述问题情况" rows="3" :rules="[{ required: true, message: '请输入描述' }]" />
        <van-field v-model="form.contact" label="联系方式" placeholder="手机号" type="tel" :rules="[{ required: true, message: '请输入联系方式' }]" />
        <div class="repair__upload">
          <span class="repair__upload-label">上传图片</span>
          <van-uploader v-model="fileList" :max-count="3" />
        </div>
        <div class="repair__submit">
          <van-button block round type="primary" native-type="submit">提交报修</van-button>
        </div>
      </van-form>
    </div>

    <!-- 报修流程 -->
    <div class="hui-card">
      <div class="repair__section-title">报修流程</div>
      <van-steps :active="0" active-color="#5B7B7A">
        <van-step>提交报修</van-step>
        <van-step>受理分配</van-step>
        <van-step>维修处理</van-step>
        <van-step>完成评价</van-step>
      </van-steps>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { mockRepairTypes, mockRepairRecords } from '@/mock'
import { showToast } from 'vant'

const types = mockRepairTypes
const records = mockRepairRecords
const recordsExpanded = ref(false)
const selectedType = ref(null)
const fileList = ref([])

const form = ref({
  title: '',
  description: '',
  contact: '',
})

// 提交报修
function onSubmit() {
  if (!selectedType.value) {
    showToast('请选择问题类型')
    return
  }
  showToast('报修提交成功')
  form.value = { title: '', description: '', contact: '' }
  selectedType.value = null
  fileList.value = []
}
</script>

<style scoped>
.repair__header {
  padding: 0 16px 16px;
}
.repair__header-actions {
  display: flex;
  justify-content: flex-end;
  margin-top: 8px;
}

/* 紧急提示 */
.repair__urgent {
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 10px 16px;
  background: rgba(184,92,56,0.06);
  font-size: 12px;
  color: #B85C38;
}

/* 区块标题 */
.repair__section-title {
  font-size: 15px;
  font-weight: 600;
  color: #3D3229;
  margin-bottom: 12px;
}
.repair__section-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 12px;
}
.repair__expand {
  font-size: 12px;
  color: #9B8E7E;
}

/* 报修记录 */
.repair__record-item {
  padding: 8px 0;
  border-bottom: 1px solid #F0EAE0;
}
.repair__record-item:last-child {
  border-bottom: none;
}
.repair__record-title {
  font-size: 14px;
  color: #3D3229;
  font-weight: 500;
}
.repair__record-meta {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-top: 4px;
  font-size: 12px;
}
.repair__record-type {
  color: #9B8E7E;
}
.repair__record-status {
  padding: 1px 6px;
  border-radius: 4px;
  font-size: 11px;
}
.repair__record-status--done {
  color: #5B7B7A;
  background: rgba(91,123,122,0.08);
}
.repair__record-status--pending {
  color: #C89B3C;
  background: rgba(200,155,60,0.08);
}
.repair__record-time {
  color: #9B8E7E;
}

/* 类型选择 */
.repair__type-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 12px;
}
.repair__type-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 6px;
  padding: 12px 0;
  border-radius: 10px;
  border: 2px solid transparent;
  cursor: pointer;
  transition: all 0.2s;
}
.repair__type-item--active {
  border-color: #5B7B7A;
  background: rgba(91,123,122,0.04);
}
.repair__type-icon {
  width: 48px;
  height: 48px;
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
}
.repair__type-name {
  font-size: 12px;
  color: #3D3229;
}

/* 上传 */
.repair__upload {
  padding: 12px 16px;
}
.repair__upload-label {
  font-size: 14px;
  color: #3D3229;
  display: block;
  margin-bottom: 8px;
}
.repair__submit {
  padding: 16px 0 0;
}
</style>
