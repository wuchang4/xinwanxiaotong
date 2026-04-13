<!-- 皖校通 - 服务页 -->
<template>
  <div class="services page-content">
    <!-- 顶部渐变区域 -->
    <div class="services__header hui-gradient-header">
      <div class="services__header-title">服务中心</div>
      <div class="services__search" @click="showSearch = true">
        <van-icon name="search" size="16" color="rgba(255,255,255,0.7)" />
        <span class="services__search-placeholder">搜索服务...</span>
      </div>
    </div>

    <!-- 常用服务 -->
    <div class="hui-card">
      <div class="services__section-title">常用服务</div>
      <div class="services__quick-grid">
        <div
          v-for="svc in quickServices"
          :key="svc.id"
          class="services__quick-item"
          @click="$router.push(svc.route)"
        >
          <div class="services__quick-icon" :style="{ background: svc.color + '14' }">
            <van-icon :name="svc.icon" size="22" :color="svc.color" />
          </div>
          <span class="services__quick-name">{{ svc.name }}</span>
        </div>
      </div>
    </div>

    <!-- 服务分类 -->
    <div v-for="cat in categories" :key="cat.id" class="hui-card">
      <div class="services__cat-header">
        <div class="services__cat-icon" :style="{ background: cat.color + '14' }">
          <van-icon :name="cat.icon" size="18" :color="cat.color" />
        </div>
        <span :class="['services__cat-name', { 'services__cat-name--highlight': cat.highlight }]">{{ cat.name }}</span>
        <span v-if="cat.highlight" class="hui-tag hui-tag--gold" style="margin-left:6px">推荐</span>
      </div>
      <div class="services__cat-tags">
        <span
          v-for="svc in cat.services"
          :key="svc.name"
          class="services__cat-tag"
          @click="$router.push(svc.route)"
        >
          {{ svc.name }}
        </span>
      </div>
    </div>

    <!-- 搜索弹窗 -->
    <van-popup v-model:show="showSearch" position="top" round :style="{ height: '100%' }">
      <div class="services__search-page">
        <van-nav-bar title="搜索服务" left-arrow @click-left="showSearch = false" />
        <van-search v-model="searchKey" placeholder="输入服务名称" autofocus />
        <div class="services__search-results" v-if="searchKey">
          <div
            v-for="item in filteredServices"
            :key="item.name"
            class="services__search-item"
            @click="$router.push(item.route); showSearch = false"
          >
            <van-icon name="search" size="16" color="#9B8E7E" />
            <span>{{ item.name }}</span>
          </div>
          <div v-if="filteredServices.length === 0" class="hui-empty">
            <van-icon name="search" class="hui-empty__icon" />
            <span>未找到相关服务</span>
          </div>
        </div>
        <div v-else class="services__search-hot">
          <div class="services__section-title">热门搜索</div>
          <div class="services__hot-tags">
            <span v-for="h in hotSearches" :key="h" class="services__hot-tag" @click="searchKey = h">{{ h }}</span>
          </div>
        </div>
      </div>
    </van-popup>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { mockQuickServices, mockServiceCategories } from '@/mock'

const showSearch = ref(false)
const searchKey = ref('')
const quickServices = mockQuickServices
const categories = mockServiceCategories

// 热门搜索
const hotSearches = ['古建知识', '古建导览', '课表查询', '自习室预约', '绩点换算', '营造小匠 AI', 'AI前端实验室']

// 所有服务扁平化
const allServices = computed(() => {
  const list = []
  categories.forEach(cat => {
    cat.services.forEach(svc => {
      list.push(svc)
    })
  })
  return list
})

// 搜索过滤
const filteredServices = computed(() => {
  if (!searchKey.value) return []
  return allServices.value.filter(s => s.name.includes(searchKey.value))
})
</script>

<style scoped>
.services__header {
  padding: 20px 16px 24px;
}
.services__header-title {
  font-size: 20px;
  font-weight: 700;
  margin-bottom: 12px;
}
.services__search {
  display: flex;
  align-items: center;
  gap: 8px;
  background: rgba(255,255,255,0.15);
  border-radius: 20px;
  padding: 8px 16px;
}
.services__search-placeholder {
  font-size: 14px;
  color: rgba(255,255,255,0.6);
}

.services__section-title {
  font-size: 15px;
  font-weight: 600;
  color: #3D3229;
  margin-bottom: 12px;
}

/* 常用服务 */
.services__quick-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 12px 0;
}
.services__quick-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 6px;
}
.services__quick-icon {
  width: 44px;
  height: 44px;
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
}
.services__quick-name {
  font-size: 12px;
  color: #3D3229;
}

/* 分类 */
.services__cat-header {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 12px;
}
.services__cat-icon {
  width: 32px;
  height: 32px;
  border-radius: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
}
.services__cat-name {
  font-size: 15px;
  font-weight: 600;
  color: #3D3229;
}
.services__cat-name--highlight {
  color: #C89B3C;
}
.services__cat-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}
.services__cat-tag {
  padding: 6px 14px;
  border-radius: 16px;
  background: #F7F3EE;
  font-size: 13px;
  color: #7A6F62;
  border: 1px solid #E8E0D4;
}

/* 搜索页 */
.services__search-page {
  height: 100%;
  background: #F7F3EE;
}
.services__search-results {
  padding: 0 16px;
}
.services__search-item {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 12px 0;
  border-bottom: 1px solid #F0EAE0;
  font-size: 14px;
  color: #3D3229;
}
.services__search-hot {
  padding: 16px;
}
.services__hot-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}
.services__hot-tag {
  padding: 6px 14px;
  border-radius: 16px;
  background: #fff;
  font-size: 13px;
  color: #7A6F62;
  border: 1px solid #E8E0D4;
}
</style>
