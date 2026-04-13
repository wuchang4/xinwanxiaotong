<!-- 皖校通 - 失物招领页 -->
<template>
  <div class="lost-found sub-page-content">
    <!-- 顶部 -->
    <div class="lost-found__header hui-gradient-header">
      <van-nav-bar title="失物招领" left-arrow @click-left="$router.back()" background="transparent" />
      <div class="lost-found__header-actions">
        <van-button size="small" round icon="plus" @click="showPublish = true" style="background:rgba(255,255,255,0.2);border:1px solid rgba(255,255,255,0.5);color:#fff">发布</van-button>
      </div>
    </div>

    <!-- 搜索框 -->
    <div class="lost-found__search">
      <van-search v-model="searchKey" placeholder="搜索物品..." shape="round" />
    </div>

    <!-- Tab切换 -->
    <van-tabs v-model:active="activeTab" shrink>
      <van-tab title="寻物启事" />
      <van-tab title="失物招领" />
    </van-tabs>

    <!-- 列表 -->
    <div class="lost-found__list">
      <div v-for="item in filteredItems" :key="item.id" class="hui-card lost-found__item">
        <div class="lost-found__item-header">
          <div class="lost-found__item-icon" :style="{ background: item.type === 'lost' ? 'rgba(184,92,56,0.08)' : 'rgba(91,123,122,0.08)' }">
            <van-icon :name="item.type === 'lost' ? 'search' : 'gift-o'" size="20" :color="item.type === 'lost' ? '#B85C38' : '#5B7B7A'" />
          </div>
          <div class="lost-found__item-info">
            <div class="lost-found__item-title">{{ item.title }}</div>
            <div class="lost-found__item-meta">
              <span :class="['lost-found__status', `lost-found__status--${item.type}`]">{{ item.status }}</span>
              <span class="lost-found__location">{{ item.location }}</span>
            </div>
            <div class="lost-found__item-time">{{ item.time }}</div>
          </div>
        </div>
        <div class="lost-found__item-actions">
          <van-button size="small" plain round :color="item.type === 'lost' ? '#B85C38' : '#5B7B7A'" @click="onContact(item)">
            联系{{ item.type === 'lost' ? '失主' : '拾主' }}
          </van-button>
        </div>
      </div>
    </div>

    <!-- 发布弹窗 -->
    <van-popup v-model:show="showPublish" position="bottom" round :style="{ maxHeight: '80%' }">
      <div class="lost-found__publish">
        <div class="lost-found__publish-header">
          <span @click="showPublish = false">取消</span>
          <span class="lost-found__publish-title">发布信息</span>
          <van-button size="small" round type="primary" @click="onPublish">发布</van-button>
        </div>
        <van-radio-group v-model="publishType" direction="horizontal" style="padding: 12px 0">
          <van-radio name="lost" checked-color="#5B7B7A">寻物启事</van-radio>
          <van-radio name="found" checked-color="#5B7B7A">失物招领</van-radio>
        </van-radio-group>
        <van-field v-model="publishTitle" label="物品名称" placeholder="请输入物品名称" />
        <van-field v-model="publishLocation" label="地点" placeholder="请输入拾到/丢失地点" />
        <van-field v-model="publishContact" label="联系方式" placeholder="请输入联系方式" />
        <van-field v-model="publishDesc" type="textarea" label="描述" placeholder="请详细描述物品特征" rows="3" />
      </div>
    </van-popup>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { mockLostItems } from '@/mock'
import { showToast } from 'vant'

const searchKey = ref('')
const activeTab = ref(0)
const items = ref([...mockLostItems])
const showPublish = ref(false)
const publishType = ref('lost')
const publishTitle = ref('')
const publishLocation = ref('')
const publishContact = ref('')
const publishDesc = ref('')

// 过滤列表
const filteredItems = computed(() => {
  let list = items.value
  // Tab过滤：0=寻物启事，1=失物招领
  if (activeTab.value === 0) {
    list = list.filter(i => i.type === 'lost')
  } else {
    list = list.filter(i => i.type === 'found')
  }
  // 搜索过滤
  if (searchKey.value) {
    list = list.filter(i => i.title.includes(searchKey.value) || i.location.includes(searchKey.value))
  }
  return list
})

// 联系
function onContact(item) {
  showToast(`联系方式：${item.contact}`)
}

// 发布
function onPublish() {
  if (!publishTitle.value) {
    showToast('请输入物品名称')
    return
  }
  showToast('发布成功')
  showPublish.value = false
  publishTitle.value = ''
  publishLocation.value = ''
  publishContact.value = ''
  publishDesc.value = ''
}
</script>

<style scoped>
.lost-found__header {
  padding: 0 16px 16px;
}
.lost-found__header-actions {
  display: flex;
  justify-content: flex-end;
  margin-top: 8px;
}
.lost-found__search {
  padding: 8px 16px;
}

/* 列表 */
.lost-found__list {
  padding: 8px 0;
}
.lost-found__item {
  padding: 12px 16px;
}
.lost-found__item-header {
  display: flex;
  gap: 10px;
  margin-bottom: 8px;
}
.lost-found__item-icon {
  width: 40px;
  height: 40px;
  border-radius: 10px;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}
.lost-found__item-info {
  flex: 1;
}
.lost-found__item-title {
  font-size: 14px;
  font-weight: 500;
  color: #3D3229;
  margin-bottom: 4px;
}
.lost-found__item-meta {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 2px;
}
.lost-found__status {
  font-size: 11px;
  padding: 1px 6px;
  border-radius: 4px;
}
.lost-found__status--lost {
  color: #B85C38;
  background: rgba(184,92,56,0.08);
}
.lost-found__status--found {
  color: #5B7B7A;
  background: rgba(91,123,122,0.08);
}
.lost-found__location {
  font-size: 12px;
  color: #9B8E7E;
}
.lost-found__item-time {
  font-size: 11px;
  color: #9B8E7E;
}
.lost-found__item-actions {
  display: flex;
  justify-content: flex-end;
}

/* 发布弹窗 */
.lost-found__publish {
  padding: 16px;
}
.lost-found__publish-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 8px;
  font-size: 14px;
  color: #7A6F62;
}
.lost-found__publish-title {
  font-size: 16px;
  font-weight: 600;
  color: #3D3229;
}
</style>
