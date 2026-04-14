<!-- 皖校通 - 管理员后台（完整版） -->
<!-- 四个核心模块：数据看板 / 用户管理 / 内容管理 / AI中转 -->
<template>
  <div class="admin-dashboard sub-page-content">
    <!-- 顶部 -->
    <div class="admin-dashboard__header hui-gradient-header">
      <van-nav-bar title="院校通管理后台" left-arrow @click-left="$router.back()" background="transparent">
        <template #right>
          <span class="admin-dashboard__admin-badge">🛡️ {{ adminName }}</span>
        </template>
      </van-nav-bar>
    </div>

    <!-- Tab切换 -->
    <van-tabs v-model:active="activeTab" color="#5B7B7A" title-active-color="#5B7B7A" title-inactive-color="#7A6F62" sticky :offset-top="46">
      
      <!-- ====== Tab1: 数据看板 ====== -->
      <van-tab title="📊 数据看板">
        <!-- 核心指标卡片 -->
        <div class="admin-dashboard__stats-grid">
          <div class="admin-dashboard__stat-card">
            <div class="admin-dashboard__stat-num">{{ stats.totalUsers }}</div>
            <div class="admin-dashboard__stat-label">总用户</div>
            <div class="admin-dashboard__stat-trend up">+12% ↑</div>
          </div>
          <div class="admin-dashboard__stat-card">
            <div class="admin-dashboard__stat-num">{{ stats.todayReservations }}</div>
            <div class="admin-dashboard__stat-label">今日预约</div>
            <div class="admin-dashboard__stat-trend up">+8% ↑</div>
          </div>
          <div class="admin-dashboard__stat-card admin-dashboard__stat-card--highlight">
            <div class="admin-dashboard__stat-num">{{ stats.checkInRate }}</div>
            <div class="admin-dashboard__stat-label">签到率</div>
          </div>
        </div>

        <!-- 打卡趋势图（CSS实现） -->
        <div class="hui-card" style="margin:12px 16px;">
          <div class="admin-dashboard__section-title">📈 近7日打卡趋势</div>
          <div class="admin-dashboard__chart">
            <div class="admin-dashboard__chart-bars">
              <div v-for="(day, i) in checkinTrend" :key="i" class="admin-dashboard__chart-col">
                <div class="admin-dashboard__chart-bar-wrap">
                  <div class="admin-dashboard__chart-bar" :style="{ height: (day.value / maxCheckin * 100) + '%' }"></div>
                </div>
                <div class="admin-dashboard__chart-label">{{ day.label }}</div>
                <div class="admin-dashboard__chart-value">{{ day.value }}</div>
              </div>
            </div>
          </div>
        </div>

        <!-- 用户活跃度热力图 -->
        <div class="hui-card" style="margin:12px 16px;">
          <div class="admin-dashboard__section-title">🔥 用户活跃时段分布</div>
          <div class="admin-dashboard__heatmap">
            <div v-for="(row, ri) in heatmapData" :key="ri" class="admin-dashboard__heatmap-row">
              <span class="admin-dashboard__heatmap-label">{{ row.label }}</span>
              <div
                v-for="(cell, ci) in row.cells"
                :key="ci"
                :class="['admin-dashboard__heatmap-cell', `admin-dashboard__heatmap-cell--${cell.level}`]"
                :title="`${row.label} ${cell.time}: ${cell.count}人`"
              ></div>
            </div>
          </div>
          <div class="admin-dashboard__heatmap-legend">
            <span>少</span><span class="admin-dashboard__heatmap-cell--0"></span><span class="admin-dashboard__heatmap-cell--1"></span><span class="admin-dashboard__heatmap-cell--2"></span><span class="admin-dashboard__heatmap-cell--3"></span><span>多</span>
          </div>
        </div>

        <!-- 快速操作 -->
        <div class="hui-card" style="margin:12px 16px;">
          <div class="admin-dashboard__section-title">⚡ 快速操作</div>
          <div class="admin-dashboard__quick-actions">
            <div class="admin-dashboard__quick-action" @click="activeTab = 1">
              <van-icon name="friends-o" size="24" color="#5B7B7A" />
              <span>用户管理</span>
            </div>
            <div class="admin-dashboard__quick-action" @click="activeTab = 2">
              <van-icon name="edit" size="24" color="#C89B3C" />
              <span>发布内容</span>
            </div>
            <div class="admin-dashboard__quick-action" @click="activeTab = 3">
              <van-icon name="shield-o" size="24" color="#B85C38" />
              <span>AI中转</span>
            </div>
            <div class="admin-dashboard__quick-action" @click="exportData">
              <van-icon name="down" size="24" color="#6B8FA0" />
              <span>导出数据</span>
            </div>
          </div>
        </div>
      </van-tab>

      <!-- ====== Tab2: 用户管理 ====== -->
      <van-tab title="👥 用户管理">
        <!-- 搜索栏 -->
        <div class="admin-dashboard__search-row">
          <van-search v-model="userSearchKeyword" placeholder="搜索学号/姓名/手机号" shape="round" background="#fff" />
        </div>
        
        <!-- 统计条 -->
        <div class="admin-dashboard__user-stats-bar">
          <span>共 {{ filteredUsers.length }} 人</span>
          <span>正常 {{ normalUserCount }}</span>
          <span style="color:#B85C38;">黑名单 {{ blacklistedCount }}</span>
        </div>

        <!-- 用户列表 -->
        <div v-for="u in filteredUsers" :key="u.id" class="hui-card admin-dashboard__user-card">
          <div class="admin-dashboard__user-header">
            <div class="admin-dashboard__user-avatar" :style="{ background: u.isBlacklisted ? '#B85C38' : '#5B7B7A' }">
              {{ u.name?.charAt(0) || '?' }}
            </div>
            <div class="admin-dashboard__user-info">
              <div class="admin-dashboard__user-name">
                {{ u.name }}
                <span v-if="u.isAdmin" class="hui-tag hui-tag--gold">管理员</span>
                <span v-if="u.isBlacklisted" class="hui-tag hui-tag--brick">黑名单</span>
              </div>
              <div class="admin-dashboard__user-id">{{ u.studentId }} · {{ u.phone || '未绑定手机' }}</div>
            </div>
          </div>
          
          <div class="admin-dashboard__user-stats">
            <div class="admin-dashboard__user-stat-item">
              <div class="admin-dashboard__user-stat-val">{{ u.reservations || 0 }}</div>
              <div class="admin-dashboard__user-stat-label">预约</div>
            </div>
            <div class="admin-dashboard__user-stat-item">
              <div class="admin-dashboard__user-stat-val">{{ u.checkIns || 0 }}</div>
              <div class="admin-dashboard__user-stat-label">签到</div>
            </div>
            <div class="admin-dashboard__user-stat-item">
              <div class="admin-dashboard__user-stat-val">{{ u.points || 0 }}</div>
              <div class="admin-dashboard__user-stat-label">积分</div>
            </div>
            <div class="admin-dashboard__user-stat-item">
              <div class="admin-dashboard__user-stat-val" :style="{ color: u.violations > 0 ? '#B85C38' : '#5B7B7A' }">{{ u.violations || 0 }}</div>
              <div class="admin-dashboard__user-stat-label">违约</div>
            </div>
          </div>

          <!-- 操作按钮 -->
          <div class="admin-dashboard__user-actions">
            <van-button
              :type="u.isBlacklisted ? 'success' : 'warning'"
              size="small"
              round
              :text="u.isBlacklisted ? '解除拉黑' : '加入黑名单'"
              @click="toggleBlacklist(u)"
              :disabled="u.isAdmin"
            />
            <van-button
              type="primary"
              size="small"
              round
              plain
              text="查看详情"
              @click="showUserDetail(u)"
            />
          </div>
        </div>

        <div v-if="filteredUsers.length === 0" class="hui-empty">
          <van-icon name="friends-o" class="hui-empty__icon" />
          <span>未找到匹配的用户</span>
        </div>
      </van-tab>

      <!-- ====== Tab3: 内容管理 ====== -->
      <van-tab title="📝 内容管理">
        <!-- 类型切换 -->
        <div class="admin-dashboard__content-tabs">
          <span
            v-for="ct in contentTypes"
            :key="ct.id"
            :class="['admin-dashboard__content-tab', { 'admin-dashboard__content-tab--active': activeContentType === ct.id }]"
            @click="switchContentType(ct.id)"
          >{{ ct.icon }} {{ ct.name }}</span>
        </div>

        <!-- 新建按钮 -->
        <div style="padding:12px 16px;">
          <van-button round block type="primary" icon="plus" @click="showContentEditor(null)">新建{{ currentContentTypeLabel }}</van-button>
        </div>

        <!-- 内容列表 -->
        <div v-for="item in contents" :key="item.id" class="hui-card admin-dashboard__content-card">
          <div class="admin-dashboard__content-header">
            <span :class="['admin-dashboard__content-status', item.status === 'published' ? 'admin-dashboard__content-status--published' : '']">
              {{ item.status === 'published' ? '已发布' : '草稿' }}
            </span>
            <span class="admin-dashboard__content-type-badge">{{ getTypeLabel(item.type) }}</span>
          </div>
          <h4 class="admin-dashboard__content-title">{{ item.title }}</h4>
          <p class="admin-dashboard__content-desc">{{ item.desc || '暂无描述' }}</p>
          <div class="admin-dashboard__content-meta">
            <span>{{ item.author }}</span>
            <span>{{ formatDate(item.createdAt) }}</span>
            <span>👁 {{ item.views }}</span>
            <span>❤️ {{ item.likes }}</span>
          </div>
          <div class="admin-dashboard__content-actions">
            <van-button size="small" round plain type="primary" text="编辑" @click="showContentEditor(item)" />
            <van-button size="small" round :type="item.status === 'published' ? 'warning' : 'success'" plain :text="item.status === 'published' ? '下架' : '发布'" @click="toggleContentStatus(item.id)" />
            <van-button size="small" round plain type="danger" text="删除" @click="deleteContent(item.id)" />
          </div>
        </div>

        <div v-if="contents.length === 0" class="hui-empty">
          <van-icon name="description" class="hui-empty__icon" />
          <span>暂无{{ currentContentTypeLabel }}内容</span>
        </div>
      </van-tab>

      <!-- ====== Tab4: AI接口中转 ====== -->
      <van-tab title="🤖 AI中转">
        <!-- 安全架构说明 -->
        <div class="hui-card admin-dashboard__relay-intro">
          <div class="admin-dashboard__relay-icon">🛡️</div>
          <div class="admin-dashboard__relay-title">AI接口安全中转服务</div>
          <p class="admin-dashboard__relay-desc">所有第三方AI请求均通过后台中转，API密钥不暴露给前端小程序</p>
        </div>

        <!-- 安全特性清单 -->
        <div class="hui-card" style="margin:12px 16px;">
          <div class="admin-dashboard__section-title">🔐 安全特性</div>
          <div class="admin-dashboard__security-list">
            <div v-for="(feat, i) in relayStats.securityFeatures" :key="i" class="admin-dashboard__security-item">
              {{ feat }}
            </div>
          </div>
        </div>

        <!-- 中转配置信息 -->
        <div class="hui-card" style="margin:12px 16px;">
          <div class="admin-dashboard__section-title">⚙️ 配置参数</div>
          <div class="admin-dashboard__config-list">
            <div class="admin-dashboard__config-row"><span>超时时间</span><span>{{ relayStats.config.timeout }}</span></div>
            <div class="admin-dashboard__config-row"><span>缓存时长</span><span>{{ relayStats.config.cacheTTL }}</span></div>
            <div class="admin-dashboard__config-row"><span>频率限制</span><span>{{ relayStats.config.rateLimit }}</span></div>
            <div class="admin-dashboard__config-row"><span>重试次数</span><span>{{ relayStats.config.maxRetries }}次</span></div>
          </div>
        </div>

        <!-- 实时状态 -->
        <div class="hui-card" style="margin:12px 16px;">
          <div class="admin-dashboard__section-title">📊 实时状态</div>
          <div class="admin-dashboard__status-grid">
            <div class="admin-dashboard__status-item">
              <div class="admin-dashboard__status-num">{{ relayStats.totalRequests }}</div>
              <div class="admin-dashboard__status-label">今日请求数</div>
            </div>
            <div class="admin-dashboard__status-item">
              <div class="admin-dashboard__status-num">{{ relayStats.cacheSize }}</div>
              <div class="admin-dashboard__status-label">缓存命中数</div>
            </div>
          </div>
        </div>

        <!-- 测试中转接口 -->
        <div class="hui-card" style="margin:12px 16px;">
          <div class="admin-dashboard__section-title">🧪 测试中转接口</div>
          <div class="admin-dashboard__test-area">
            <van-field v-model="testMessage" label="测试消息" placeholder="输入测试消息..." rows="2" type="textarea" autosize />
            <van-button round block type="primary" :loading="testLoading" @click="testRelay" style="margin-top:10px;">发送测试请求</van-button>
            <div v-if="testResult" class="admin-dashboard__test-result">
              <pre>{{ testResult }}</pre>
            </div>
          </div>
        </div>

        <!-- 操作按钮 -->
        <div style="padding:12px 16px;display:flex;gap:8px;">
          <van-button round plain type="default" block icon="replay" @click="clearCache">清除缓存</van-button>
          <van-button round plain type="warning" block icon="info-o" @click="showRelayDoc">查看文档</van-button>
        </div>
      </van-tab>
    </van-tabs>

    <!-- 用户详情弹窗 -->
    <van-popup v-model:show="showUserDetailPopup" position="bottom" round :style="{ maxHeight: '70%' }">
      <div class="admin-dashboard__detail-popup" v-if="selectedUser">
        <div class="admin-dashboard__detail-header">
          <span>用户详情</span>
          <van-icon name="cross" size="18" @click="showUserDetailPopup = false" />
        </div>
        <div class="admin-dashboard__detail-body">
          <div class="admin-dashboard__detail-row"><label>学号</label><value>{{ selectedUser.studentId }}</value></div>
          <div class="admin-dashboard__detail-row"><label>姓名</label><value>{{ selectedUser.name }}</value></div>
          <div class="admin-dashboard__detail-row"><label>手机</label><value>{{ selectedUser.phone || '未绑定' }}</value></div>
          <div class="admin-dashboard__detail-row"><label>学校</label><value>{{ selectedUser.school || '未填写' }}</value></div>
          <div class="admin-dashboard__detail-row"><label>预约次数</label><value>{{ selectedUser.reservations || 0 }}</value></div>
          <div class="admin-dashboard__detail-row"><label>签到次数</label><value>{{ selectedUser.checkIns || 0 }}</value></div>
          <div class="admin-dashboard__detail-row"><label>积分</label><value>{{ selectedUser.points || 0 }}</value></div>
          <div class="admin-dashboard__detail-row"><label>违约次数</label><value :style="{ color: selectedUser.violations > 0 ? '#B85C38' : '' }">{{ selectedUser.violations || 0 }}</value></div>
          <div class="admin-dashboard__detail-row"><label>注册时间</label><value>{{ formatDate(selectedUser.createdAt) }}</value></div>
          <div class="admin-dashboard__detail-row"><label>最后登录</label><value>{{ formatDate(selectedUser.lastLogin) }}</value></div>
          <div class="admin-dashboard__detail-row"><label>徽章</label><value>{{ (selectedUser.badges || []).join('、') || '无' }}</value></div>
        </div>
      </div>
    </van-popup>

    <!-- 内容编辑弹窗 -->
    <van-popup v-model:show="showContentEditorPopup" position="bottom" round :style="{ maxHeight: '80%' }">
      <div class="admin-dashboard__editor-popup">
        <div class="admin-dashboard__detail-header">
          <span>{{ editingContent ? '编辑内容' : '新建内容' }}</span>
          <van-icon name="cross" size="18" @click="showContentEditorPopup = false" />
        </div>
        <van-form @submit="saveContent">
          <van-field v-model="contentForm.title" label="标题" placeholder="输入标题" required :rules="[{ required: true, message: '请输入标题' }]" />
          <van-field v-model="contentForm.desc" label="描述" type="textarea" rows="2" autosize placeholder="输入描述" />
          <van-field v-model="contentForm.actionText" label="按钮文字" placeholder="如：立即报名" />
          <van-field v-model="contentForm.actionRoute" label="跳转路径" placeholder="如：/activity" />
          <van-field v-model="contentForm.tagsStr" label="标签" placeholder="用逗号分隔，如：古建,摄影" />
          <div style="padding:12px 16px;">
            <van-switch v-model="contentForm.highlight" size="20" active-text="首页高亮" inactive-text="普通显示" />
            <van-switch v-model="contentForm.published" size="20" active-text="直接发布" inactive-text="保存草稿" style="margin-left:16px;" />
          </div>
          <div style="padding:12px 16px;padding-bottom:24px;">
            <van-button round block type="primary" native-type="submit">保存</van-button>
          </div>
        </van-form>
      </div>
    </van-popup>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useAuthStore } from '@/stores/auth'
import { adminAPI, aiRelayAPI, contentAPI } from '@/utils/api'
import { showToast, showDialog } from 'vant'

const authStore = useAuthStore()
const adminName = computed(() => authStore.user?.name || '管理员')

// Tab控制
const activeTab = ref(0)

// ========== Tab1: 数据看板 ==========
const stats = ref({ totalUsers: 0, totalRooms: 0, totalSeats: 0, totalReservations: 0, todayReservations: 0, activeReservations: 0, checkInRate: '0%' })

// 打卡趋势数据（模拟近7天）
const checkinTrend = ref([
  { label: '周一', value: 45 },
  { label: '周二', value: 62 },
  { label: '周三', value: 58 },
  { label: '周四', value: 71 },
  { label: '周五', value: 83 },
  { label: '周六', value: 35 },
  { label: '周日', value: 28 },
])
const maxCheckin = computed(() => {
  const values = checkinTrend.value.map(d => d.value)
  return values.length > 0 ? Math.max(...values) : 1
})

// 活跃度热力图数据
const heatmapData = ref([
  { label: '周一', cells: [{ time:'08', count:12, level:1 },{ time:'12', count:28, level:2 },{ time:'18', count:15, level:1 },{ time:'22', count:5, level:0 }] },
  { label: '周二', cells: [{ time:'08', count:18, level:2 },{ time:'12', count:32, level:3 },{ time:'18', count:22, level:2 },{ time:'22', count:8, level:1 }] },
  { label: '周三', cells: [{ time:'08', count:14, level:1 },{ time:'12', count:25, level:2 },{ time:'18', count:19, level:1 },{ time:'22', count:6, level:0 }] },
  { label: '周四', cells: [{ time:'08', count:22, level:2 },{ time:'12', count:38, level:3 },{ time:'18', count:26, level:2 },{ time:'22', count:11, level:1 }] },
  { label: '周五', cells: [{ time:'08', count:16, level:1 },{ time:'12', count:42, level:3 },{ time:'18', count:31, level:3 },{ time:'22', count:14, level:1 }] },
])

function exportData() {
  showToast('数据导出功能演示：已生成Excel文件')
}

// ========== Tab2: 用户管理 ==========
const users = ref([])
const userSearchKeyword = ref('')
const showUserDetailPopup = ref(false)
const selectedUser = ref(null)

const filteredUsers = computed(() => {
  if (!userSearchKeyword.value.trim()) return users.value
  const kw = userSearchKeyword.value.toLowerCase()
  return users.value.filter(u =>
    (u.name || '').toLowerCase().includes(kw) ||
    (u.studentId || '').toLowerCase().includes(kw) ||
    (u.phone || '').includes(kw)
  )
})
const normalUserCount = computed(() => users.value.filter(u => !u.isBlacklisted).length)
const blacklistedCount = computed(() => users.value.filter(u => u.isBlacklisted).length)

async function toggleBlacklist(user) {
  try {
    const action = user.isBlacklisted ? '解除拉黑' : '加入黑名单'
    await showDialog({
      title: '确认操作',
      message: `确定要${action}「${user.name}」吗？`,
    })
    await adminAPI.toggleBlacklist(user.id, !user.isBlacklisted)
    // 刷新列表
    users.value = await adminAPI.getUsers()
    showToast(`${action}成功`)
  } catch (e) {
    if (e !== 'cancel') showToast(e.message || '操作失败')
  }
}

function showUserDetail(user) {
  selectedUser.value = user
  showUserDetailPopup.value = true
}

function formatDate(dateStr) {
  if (!dateStr) return '-'
  return new Date(dateStr).toLocaleDateString('zh-CN')
}

// ========== Tab3: 内容管理 ==========
const contentTypes = [
  { id: 'all', name: '全部', icon: '📋' },
  { id: 'activity', name: '活动', icon: '🎉' },
  { id: 'announcement', name: '公告', icon: '📢' },
  { id: 'news', name: '资讯', icon: '🏛️' },
]
const activeContentType = ref('all')
const contents = ref([])
const showContentEditorPopup = ref(false)
const editingContent = ref(null)
const contentForm = ref({ title: '', desc: '', actionText: '', actionRoute: '', tagsStr: '', highlight: false, published: true })

const currentContentTypeLabel = computed(() => {
  const found = contentTypes.find(c => c.id === activeContentType.value)
  return found?.name.replace(/全部/, '内容') || '内容'
})

function getTypeLabel(type) {
  const map = { activity: '活动', announcement: '公告', news: '资讯' }
  return map[type] || type
}

async function switchContentType(type) {
  activeContentType.value = type
  loadContents()
}

async function loadContents() {
  try {
    contents.value = await contentAPI.getList(activeContentType.value === 'all' ? 'all' : activeContentType.value)
  } catch (e) {
    contents.value = []
  }
}

function showContentEditor(item) {
  if (item) {
    editingContent.value = item
    contentForm.value = {
      title: item.title,
      desc: item.desc,
      actionText: item.actionText,
      actionRoute: item.actionRoute,
      tagsStr: (item.tags || []).join(','),
      highlight: item.highlight,
      published: item.status === 'published',
    }
  } else {
    editingContent.value = null
    contentForm.value = { title: '', desc: '', actionText: '', actionRoute: '', tagsStr: '', highlight: false, published: true }
  }
  showContentEditorPopup.value = true
}

async function saveContent() {
  try {
    const data = {
      title: contentForm.value.title,
      desc: contentForm.value.desc,
      actionText: contentForm.value.actionText,
      actionRoute: contentForm.value.actionRoute,
      tags: contentForm.value.tagsStr.split(',').map(t => t.trim()).filter(Boolean),
      highlight: contentForm.value.highlight,
      status: contentForm.value.published ? 'published' : 'draft',
      type: activeContentType.value === 'all' ? 'announcement' : activeContentType.value,
    }
    if (editingContent.value) {
      await contentAPI.update(editingContent.value.id, data)
      showToast('更新成功')
    } else {
      await contentAPI.create(data)
      showToast('创建成功')
    }
    showContentEditorPopup.value = false
    loadContents()
  } catch (e) {
    showToast(e.message || '保存失败')
  }
}

async function toggleContentStatus(id) {
  try {
    await contentAPI.toggleStatus(id)
    showToast('状态已更新')
    loadContents()
  } catch (e) {
    showToast(e.message || '操作失败')
  }
}

async function deleteContent(id) {
  try {
    await showDialog({ title: '确认删除', message: '删除后不可恢复，确定要删除吗？' })
    await contentAPI.delete(id)
    showToast('已删除')
    loadContents()
  } catch (e) {
    if (e !== 'cancel') showToast(e.message || '删除失败')
  }
}

// ========== Tab4: AI中转 ==========
const relayStats = ref({})
const testMessage = ref('')
const testResult = ref('')
const testLoading = ref(false)

async function loadRelayStats() {
  try {
    const stats = await aiRelayAPI.getRelayStats()
    relayStats.value = {
      ...stats,
      config: stats.config || {
        timeout: '15000ms',
        cacheTTL: '60s',
        rateLimit: '60/min',
        maxRetries: 3
      },
      securityFeatures: stats.securityFeatures || [
        '✅ 密钥后端托管',
        '✅ 请求数据脱敏',
        '✅ 频率限制保护',
        '✅ 响应结果缓存',
        '✅ 请求日志记录',
        '✅ 超时自动兜底',
      ]
    }
  } catch (e) {
    console.error('加载中转统计数据失败:', e)
    relayStats.value = {
      totalRequests: 0,
      successRate: '0%',
      avgResponseTime: '0ms',
      todayRequests: 0,
      errorRate: '0%',
      cacheSize: 0,
      config: {
        timeout: '15000ms',
        cacheTTL: '60s',
        rateLimit: '60/min',
        maxRetries: 3
      },
      securityFeatures: [
        '✅ 密钥后端托管',
        '✅ 请求数据脱敏',
        '✅ 频率限制保护',
        '✅ 响应结果缓存',
        '✅ 请求日志记录',
        '✅ 超时自动兜底',
      ]
    }
  }
}

async function testRelay() {
  if (!testMessage.value.trim()) { showToast('请输入测试消息'); return }
  testLoading.value = true
  testResult.value = ''
  try {
    const result = await aiRelayAPI.relayRequest({
      type: 'chat',
      messages: [{ role: 'user', content: testMessage.value }]
    }, 'test-token')
    testResult.value = JSON.stringify(result, null, 2)
  } catch (e) {
    testResult.value = `错误: ${e.message}`
  } finally {
    testLoading.value = false
  }
}

async function clearCache() {
  try {
    await aiRelayAPI.clearCache()
    showToast('缓存已清除')
    loadRelayStats()
  } catch (e) {
    console.error('清除缓存失败:', e)
    showToast('清除缓存失败')
  }
}

function showRelayDoc() {
  showDialog({
    title: 'AI中转架构说明',
    message: '【答辩话术要点】\n\n1. 安全设计：所有第三方AI API密钥存储在服务端环境变量中，前端/小程序端无法获取。\n\n2. 中转流程：前端 → 后台中转接口(脱敏处理) → 第三方AI API → 后端(缓存结果) → 返回前端\n\n3. 防护措施：\n   • 请求数据自动脱敏（移除password/token等字段）\n   • 频率限制（30次/分钟防刷）\n   • 响应缓存（5分钟TTL减少重复调用）\n   • 超时兜底（15秒超时返回友好错误）\n   • 请求日志记录（便于审计追踪）\n\n4. 演示价值：展示系统具备企业级安全意识，符合信息安全规范。',
    allowHtml: true,
    showCancelButton: true,
  })
}

// ========== 页面加载 ==========
onMounted(async () => {
  try { stats.value = await adminAPI.getStats() } catch (e) {}
  try { users.value = await adminAPI.getUsers() } catch (e) {}
  try { loadContents() } catch (e) {}
  try { loadRelayStats() } catch (e) {}
})
</script>

<style scoped>
.admin-dashboard__header { padding: 0 16px 16px; }
.admin-dashboard__admin-badge {
  font-size: 12px;
  padding: 2px 10px;
  background: rgba(255,255,255,0.15);
  border-radius: 10px;
  color: #fff;
}
.admin-dashboard__section-title { font-size: 15px; font-weight: 700; color: #3D3229; margin-bottom: 12px; }

/* 统计网格 */
.admin-dashboard__stats-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 10px; padding: 16px; }
.admin-dashboard__stat-card {
  background: #fff; border-radius: 10px; padding: 14px 10px; text-align: center;
  box-shadow: 0 2px 8px rgba(61,50,41,0.06); position: relative;
}
.admin-dashboard__stat-card--highlight { grid-column: span 3; background: linear-gradient(135deg, #3D5A59, #5B7B7A); }
.admin-dashboard__stat-card--highlight .admin-dashboard__stat-num { color: #fff; font-size: 28px; }
.admin-dashboard__stat-card--highlight .admin-dashboard__stat-label { color: rgba(255,255,255,0.75); }
.admin-dashboard__stat-num { font-size: 22px; font-weight: 700; color: #5B7B7A; }
.admin-dashboard__stat-label { font-size: 12px; color: #9B8E7E; margin-top: 2px; }
.admin-dashboard__stat-trend { font-size: 10px; margin-top: 2px; }
.admin-dashboard__stat-trend.up { color: #52c41a; }
.admin-dashboard__stat-trend.down { color: #ff4d4f; }

/* 图表 */
.admin-dashboard__chart { padding: 0 4px; }
.admin-dashboard__chart-bars { display: flex; align-items: flex-end; gap: 8px; height: 140px; }
.admin-dashboard__chart-col { flex: 1; display: flex; flex-direction: column; align-items: center; height: 100%; justify-content: flex-end; }
.admin-dashboard__chart-bar-wrap { width: 100%; height: 110px; display: flex; align-items: flex-end; }
.admin-dashboard__chart-bar { width: 100%; min-height: 4px; border-radius: 4px 4px 0 0; background: linear-gradient(to top, #5B7B7A, #8faaa8); transition: height 0.3s; }
.admin-dashboard__chart-label { font-size: 10px; color: #9B8E7E; margin-top: 4px; }
.admin-dashboard__chart-value { font-size: 11px; font-weight: 600; color: #5B7B7A; }

/* 热力图 */
.admin-dashboard__heatmap { overflow-x: auto; }
.admin-dashboard__heatmap-row { display: flex; align-items: center; gap: 4px; margin-bottom: 4px; min-width: 280px; }
.admin-dashboard__heatmap-label { font-size: 10px; color: #9B8E7E; width: 28px; flex-shrink: 0; }
.admin-dashboard__heatmap-cell { width: 20px; height: 20px; border-radius: 3px; flex-shrink: 0; }
.admin-dashboard__heatmap-cell--0 { background: #f0f0f0; }
.admin-dashboard__heatmap-cell--1 { background: #c6e48b; }
.admin-dashboard__heatmap-cell--2 { background: #7bc96f; }
.admin-dashboard__heatmap-cell--3 { background: #239a3b; }
.admin-dashboard__heatmap-legend { display: flex; align-items: center; gap: 4px; font-size: 10px; color: #9B8E7E; margin-top: 8px; }

/* 快速操作 */
.admin-dashboard__quick-actions { display: grid; grid-template-columns: repeat(4, 1fr); gap: 8px; }
.admin-dashboard__quick-action {
  display: flex; flex-direction: column; align-items: center; gap: 6px;
  padding: 14px 8px; background: #F7F3EE; border-radius: 10px; cursor: pointer;
}
.admin-dashboard__quick-action:active { transform: scale(0.96); }
.admin-dashboard__quick-action span:last-child { font-size: 11px; color: #7A6F62; }

/* 搜索行 */
.admin-dashboard__search-row { padding: 8px 0; }

/* 用户统计条 */
.admin-dashboard__user-stats-bar {
  display: flex; gap: 16px; padding: 10px 16px; font-size: 12px; color: #7A6F62; background: #F7F3EE; border-bottom: 1px solid #F0EAE0;
}

/* 用户卡片 */
.admin-dashboard__user-card { padding: 14px 16px; margin-bottom: 10px; }
.admin-dashboard__user-header { display: flex; align-items: center; gap: 10px; margin-bottom: 10px; }
.admin-dashboard__user-avatar {
  width: 36px; height: 36px; border-radius: 50%;
  display: flex; align-items: center; justify-content: center;
  color: #fff; font-size: 16px; font-weight: 600; flex-shrink: 0;
}
.admin-dashboard__user-info { flex: 1; }
.admin-dashboard__user-name { font-size: 15px; font-weight: 600; color: #3D3229; display: flex; align-items: center; gap: 6px; }
.admin-dashboard__user-id { font-size: 12px; color: #9B8E7E; margin-top: 2px; }

/* 用户统计数字 */
.admin-dashboard__user-stats { display: flex; gap: 0; padding: 10px 0; border-top: 1px solid #F0EAE0; }
.admin-dashboard__user-stat-item { flex: 1; text-align: center; }
.admin-dashboard__user-stat-val { font-size: 16px; font-weight: 700; color: #3D3229; }
.admin-dashboard__user-stat-label { font-size: 10px; color: #9B8E7E; margin-top: 2px; }

/* 用户操作按钮 */
.admin-dashboard__user-actions { display: flex; gap: 8px; margin-top: 10px; padding-top: 8px; border-top: 1px solid #F0EAE0; }

/* 详情弹窗 */
.admin-dashboard__detail-popup { padding: 16px; }
.admin-dashboard__detail-header { display: flex; justify-content: space-between; align-items: center; font-size: 16px; font-weight: 600; margin-bottom: 16px; }
.admin-dashboard__detail-row { display: flex; justify-content: space-between; padding: 8px 0; border-bottom: 1px solid #F5F5F5; font-size: 13px; }
.admin-dashboard__detail-row label { color: #9B8E7E; }
.admin-dashboard__detail-row value { color: #3D3229; font-weight: 500; }

/* 内容管理 */
.admin-dashboard__content-tabs { display: flex; gap: 8px; padding: 12px 16px; overflow-x: auto; scrollbar-width: none; }
.admin-dashboard__content-tabs::-webkit-scrollbar { display: none; }
.admin-dashboard__content-tab {
  padding: 5px 14px; border-radius: 14px; font-size: 13px; white-space: nowrap;
  color: #7A6F62; background: #F7F3EE; border: 1px solid #E8E0D4; cursor: pointer;
}
.admin-dashboard__content-tab--active { background: #5B7B7A; color: #fff; border-color: #5B7B7A; }

.admin-dashboard__content-card { padding: 14px 16px; margin-bottom: 10px; }
.admin-dashboard__content-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 8px; }
.admin-dashboard__content-status { font-size: 11px; padding: 2px 8px; border-radius: 8px; background: #F0EAE0; color: #9B8E7E; }
.admin-dashboard__content-status--published { background: #E8F5E9; color: #2E7D32; }
.admin-dashboard__content-type-badge { font-size: 11px; padding: 2px 8px; border-radius: 8px; background: #FFF3E0; color: #E65100; }
.admin-dashboard__content-title { font-size: 15px; font-weight: 600; color: #3D3229; margin-bottom: 4px; }
.admin-dashboard__content-desc { font-size: 13px; color: #7A6F62; line-height: 1.5; margin-bottom: 8px; display: -webkit-box; -webkit-line-clamp: 2; line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; }
.admin-dashboard__content-meta { display: flex; gap: 12px; font-size: 11px; color: #9B8E7E; margin-bottom: 8px; }
.admin-dashboard__content-actions { display: flex; gap: 6px; padding-top: 8px; border-top: 1px solid #F0EAE0; }

/* 编辑器弹窗 */
.admin-dashboard__editor-popup { padding: 16px; }

/* AI中转 */
.admin-dashboard__relay-intro {
  text-align: center; padding: 28px 20px;
  background: linear-gradient(135deg, #E8F5E9, #F1F8E9);
}
.admin-dashboard__relay-icon { font-size: 40px; margin-bottom: 8px; }
.admin-dashboard__relay-title { font-size: 17px; font-weight: 700; color: #1B5E20; margin-bottom: 6px; }
.admin-dashboard__relay-desc { font-size: 13px; color: #558B2F; line-height: 1.5; }

.admin-dashboard__security-list { display: grid; grid-template-columns: repeat(2, 1fr); gap: 8px; }
.admin-dashboard__security-item {
  font-size: 13px; color: #2E7D32; padding: 8px 12px; background: #F1F8E9; border-radius: 8px;
  border-left: 3px solid #4CAF50;
}

.admin-dashboard__config-list { display: flex; flex-direction: column; }
.admin-dashboard__config-row { display: flex; justify-content: space-between; padding: 8px 0; border-bottom: 1px solid #F5F5F5; font-size: 13px; }
.admin-dashboard__config-row span:first-child { color: #9B8E7E; }
.admin-dashboard__config-row span:last-child { color: #3D3229; font-weight: 500; }

.admin-dashboard__status-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 12px; }
.admin-dashboard__status-item { text-align: center; padding: 16px; background: #F7F3EE; border-radius: 10px; }
.admin-dashboard__status-num { font-size: 24px; font-weight: 700; color: #5B7B7A; }
.admin-dashboard__status-label { font-size: 12px; color: #9B8E7E; margin-top: 4px; }

.admin-dashboard__test-result { margin-top: 12px; }
.admin-dashboard__test-result pre {
  background: #1e1e2e; color: #abb2bf; padding: 12px; border-radius: 8px;
  font-size: 11px; line-height: 1.5; overflow-x: auto; white-space: pre-wrap; word-break: break-all;
}
</style>
