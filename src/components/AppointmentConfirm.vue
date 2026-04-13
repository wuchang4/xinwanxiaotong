<!-- 皖校通 - 预约成功确认弹窗 -->
<!-- 高对比度设计：深色文字+浅色背景，确保在各种光线条件下可读 -->
<template>
  <van-overlay :show="visible" class="appt-confirm__overlay">
    <div class="appt-confirm" @click.stop>
      <!-- 成功图标 + 标题 -->
      <div class="appt-confirm__header">
        <div class="appt-confirm__success-icon">✅</div>
        <div class="appt-confirm__title">预约成功</div>
        <div class="appt-confirm__subtitle">{{ reservationId }}</div>
      </div>

      <!-- 预约详情卡片（高对比度） -->
      <div class="appt-confirm__card">
        <!-- 地点（加粗大字） -->
        <div class="appt-confirm__field appt-confirm__field--highlight">
          <van-icon name="shop-o" size="18" color="#5B7B7A" />
          <span class="appt-confirm__label">地点</span>
          <span class="appt-confirm__value--bold">{{ data.roomName }}</span>
        </div>

        <!-- 座位号 -->
        <div class="appt-confirm__field">
          <van-icon name="chair-o" size="18" color="#5B7B7A" />
          <span class="appt-confirm__label">座位</span>
          <span class="appt-confirm__value--bold" style="color:#C89B3C;font-size:20px;">{{ data.seat }}号</span>
        </div>

        <!-- 日期 -->
        <div class="appt-confirm__field">
          <van-icon name="calendar-o" size="18" color="#5B7B7A" />
          <span class="appt-confirm__label">日期</span>
          <span class="appt-confirm__value">{{ data.date }}</span>
        </div>

        <!-- 时段 -->
        <div class="appt-confirm__field">
          <van-icon name="clock-o" size="18" color="#5B7B7A" />
          <span class="appt-confirm__label">时段</span>
          <span class="appt-confirm__value--bold" style="font-size:16px;color:#3D3229;">{{ data.timeSlot }}</span>
        </div>

        <!-- 分隔线 -->
        <div class="appt-confirm__divider"></div>

        <!-- 温馨提示 -->
        <div class="appt-confirm__tips-title">📋 签到须知</div>
        <ul class="appt-confirm__tips-list">
          <li>请于<strong>开始时间前15分钟内</strong>到自习室签到</li>
          <li>逾期未签到将记为<strong style="color:#B85C38;">违约</strong>，影响后续预约</li>
          <li>请携带校园卡或手机扫码完成签到</li>
          <li>如需取消，请在开始前至少30分钟操作</li>
        </ul>
      </div>

      <!-- 操作按钮 -->
      <div class="appt-confirm__actions">
        <van-button round block type="primary" size="large" @click="onConfirm" class="appt-confirm__btn">
          我知道了
        </van-button>
        <div class="appt-confirm__sub-action" @click="onGoReservations">
          查看我的预约 →
        </div>
      </div>
    </div>
  </van-overlay>
</template>

<script setup>
import { computed } from 'vue'
import { useRouter } from 'vue-router'

const props = defineProps({
  visible: { type: Boolean, default: false },
  data: {
    type: Object,
    default: () => ({
      roomName: '',
      seat: '',
      date: '',
      timeSlot: '',
    })
  }
})

const emit = defineEmits(['update:visible', 'confirm'])
const router = useRouter()

// 显示预约编号
const reservationId = computed(() => `NO.${Date.now().toString(36).toUpperCase()}`)

function onConfirm() {
  emit('update:visible', false)
  emit('confirm')
}

function onGoReservations() {
  emit('update:visible', false)
  router.push('/my-reservations')
}
</script>

<style scoped>
/* 全屏遮罩 - 半透明深色 */
.appt-confirm__overlay {
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: rgba(0, 0, 0, 0.65);
  z-index: 9999;
}

/* 弹窗主体 - 浅色背景保证对比度 */
.appt-confirm {
  width: 90%;
  max-width: 400px;
  max-height: 85vh;
  overflow-y: auto;
  background: #FFFFFF;
  border-radius: 16px;
  box-shadow: 0 12px 48px rgba(0, 0, 0, 0.25);
  animation: slideUp 0.3s ease-out;
}

@keyframes slideUp {
  from { transform: translateY(40px); opacity: 0; }
  to { transform: translateY(0); opacity: 1; }
}

/* 头部区域 */
.appt-confirm__header {
  padding: 28px 24px 16px;
  text-align: center;
  background: linear-gradient(135deg, #F7F9FA 0%, #EEF2F4 100%);
  border-bottom: 2px solid #E8EDEE;
}
.appt-confirm__success-icon {
  font-size: 48px;
  margin-bottom: 8px;
}
.appt-confirm__title {
  font-size: 22px;
  font-weight: 700;
  color: #1A3D35;
  letter-spacing: 2px;
}
.appt-confirm__subtitle {
  font-size: 13px;
  color: #6B8A82;
  margin-top: 4px;
  letter-spacing: 1px;
}

/* 详情卡片 */
.appt-confirm__card {
  padding: 20px 24px;
}

/* 字段行 - 高对比度设计 */
.appt-confirm__field {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 12px 0;
  border-bottom: 1px solid #F0F2F4;
  min-height: 44px;
}
.appt-confirm__field:last-of-type {
  border-bottom: none;
}
.appt-confirm__label {
  font-size: 14px;
  color: #7A8A84;
  width: 36px;
  flex-shrink: 0;
  font-weight: 500;
}
.appt-confirm__value {
  font-size: 15px;
  color: #2D3D39;
  font-weight: 500;
}
.appt-confirm__value--bold {
  font-size: 17px;
  font-weight: 700;
  color: #1A3D35;
}
.appt-confirm__field--highlight {
  background: rgba(91, 123, 122, 0.05);
  border-radius: 8px;
  padding: 14px 12px;
  margin: 0 -12px;
  border-bottom: none;
}

/* 分隔线 */
.appt-confirm__divider {
  height: 2px;
  background: #E8EDEE;
  margin: 16px 0 12px;
  border-radius: 1px;
}

/* 提示区 */
.appt-confirm__tips-title {
  font-size: 15px;
  font-weight: 700;
  color: #1A3D35;
  margin-bottom: 8px;
}
.appt-confirm__tips-list {
  list-style: none;
  padding: 0;
  margin: 0;
}
.appt-confirm__tips-list li {
  font-size: 14px;
  line-height: 1.9;
  color: #3D4D47;
  padding-left: 16px;
  position: relative;
}
.appt-confirm__tips-list li::before {
  content: "•";
  position: absolute;
  left: 0;
  color: #5B7B7A;
  font-weight: 700;
  font-size: 18px;
  line-height: 1.6;
}
.appt-confirm__tips-list strong {
  color: #1A3D35;
}

/* 底部按钮区 */
.appt-confirm__actions {
  padding: 16px 24px 24px;
}
.appt-confirm__btn {
  font-size: 16px !important;
  font-weight: 600 !important;
  height: 48px !important;
  background: #1A3D35 !important;
  border-color: #1A3D35 !important;
  letter-spacing: 2px;
}
.appt-confirm__sub-action {
  text-align: center;
  margin-top: 12px;
  font-size: 14px;
  color: #5B7B7A;
  font-weight: 500;
  cursor: pointer;
  padding: 6px 0;
}
.appt-confirm__sub-action:active {
  opacity: 0.65;
}

/* 响应式适配 */
@media (max-width: 380px) {
  .appt-confirm {
    width: 95%;
  }
  .appt-confirm__title {
    font-size: 20px;
  }
  .appt-confirm__value--bold {
    font-size: 15px;
  }
  .appt-confirm__tips-list li {
    font-size: 13px;
  }
}
</style>
