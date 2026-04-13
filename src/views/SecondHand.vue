<!-- 皖校通 - 二手市场页 -->
<template>
  <div class="second-hand sub-page-content">
    <!-- 顶部 -->
    <div class="second-hand__header hui-gradient-header">
      <van-nav-bar title="二手市场" left-arrow @click-left="$router.back()" background="transparent" />
      <div class="second-hand__header-actions">
        <van-button size="small" round icon="plus" @click="showPublish = true" style="background:rgba(255,255,255,0.2);border:1px solid rgba(255,255,255,0.5);color:#fff">发布</van-button>
      </div>
    </div>

    <!-- 搜索框 -->
    <div class="second-hand__search">
      <van-search v-model="searchKey" placeholder="搜索商品..." shape="round" />
    </div>

    <!-- 分类导航 -->
    <div class="second-hand__categories">
      <div class="hui-scroll-x second-hand__cat-scroll">
        <span
          v-for="cat in categories"
          :key="cat"
          :class="['second-hand__cat-item', { 'second-hand__cat-item--active': activeCategory === cat }]"
          @click="activeCategory = cat"
        >{{ cat }}</span>
      </div>
    </div>

    <!-- 商品瀑布流 -->
    <div class="second-hand__grid">
      <div v-for="p in filteredProducts" :key="p.id" class="second-hand__product-card" @click="onProductClick(p)">
        <div class="second-hand__product-img" :style="{ background: 'linear-gradient(135deg, #E8E0D4, #F0EAE0)' }">
          <van-icon name="photo-o" size="32" color="#D4C8B8" />
        </div>
        <div class="second-hand__product-info">
          <div class="second-hand__product-title">{{ p.title }}</div>
          <div class="second-hand__product-price-row">
            <span class="second-hand__product-price">¥{{ p.price }}</span>
            <span class="second-hand__product-original">¥{{ p.originalPrice }}</span>
          </div>
          <div class="second-hand__product-meta">
            <span class="second-hand__product-condition">{{ p.condition }}</span>
            <van-icon :name="p.isCollected ? 'star' : 'star-o'" :color="p.isCollected ? '#C89B3C' : '#D4C8B8'" size="16" @click.stop="toggleCollect(p)" />
          </div>
        </div>
      </div>
    </div>

    <!-- 发布弹窗 -->
    <van-popup v-model:show="showPublish" position="bottom" round :style="{ maxHeight: '80%' }">
      <div class="second-hand__publish">
        <div class="second-hand__publish-header">
          <span @click="showPublish = false">取消</span>
          <span class="second-hand__publish-title">发布商品</span>
          <van-button size="small" round type="primary" @click="onPublish">发布</van-button>
        </div>
        <van-field v-model="publishTitle" label="商品名称" placeholder="请输入商品名称" />
        <van-field v-model="publishPrice" label="售价" placeholder="元" type="digit" />
        <van-field v-model="publishOriginalPrice" label="原价" placeholder="元" type="digit" />
        <van-field v-model="publishCondition" label="成色" placeholder="如：九成新" />
        <van-field v-model="publishCategory" label="分类" placeholder="教材/电子/生活/服饰/其他" />
        <van-field v-model="publishDesc" type="textarea" label="描述" placeholder="描述商品详情" rows="3" />
        <div class="second-hand__publish-upload">
          <span class="second-hand__upload-label">上传图片</span>
          <van-uploader v-model="publishImages" :max-count="4" />
        </div>
      </div>
    </van-popup>

    <!-- 商品详情弹窗 -->
    <van-popup v-model:show="showDetail" position="bottom" round :style="{ maxHeight: '70%' }">
      <div class="second-hand__detail" v-if="selectedProduct">
        <div class="second-hand__detail-img" :style="{ background: 'linear-gradient(135deg, #E8E0D4, #F0EAE0)' }">
          <van-icon name="photo-o" size="48" color="#D4C8B8" />
        </div>
        <div class="second-hand__detail-info">
          <div class="second-hand__detail-title">{{ selectedProduct.title }}</div>
          <div class="second-hand__detail-price">
            <span class="second-hand__detail-current">¥{{ selectedProduct.price }}</span>
            <span class="second-hand__detail-original">原价 ¥{{ selectedProduct.originalPrice }}</span>
          </div>
          <div class="second-hand__detail-tags">
            <span class="hui-tag hui-tag--primary">{{ selectedProduct.condition }}</span>
            <span class="hui-tag hui-tag--gold">{{ selectedProduct.category }}</span>
          </div>
        </div>
        <div class="second-hand__detail-actions">
          <van-button block round type="primary" @click="onBuy">我想要</van-button>
        </div>
      </div>
    </van-popup>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { mockSecondHandCategories, mockProducts } from '@/mock'
import { showToast } from 'vant'

const categories = mockSecondHandCategories
const activeCategory = ref('全部')
const products = ref(JSON.parse(JSON.stringify(mockProducts)))
const searchKey = ref('')
const showPublish = ref(false)
const showDetail = ref(false)
const selectedProduct = ref(null)

// 发布表单
const publishTitle = ref('')
const publishPrice = ref('')
const publishOriginalPrice = ref('')
const publishCondition = ref('')
const publishCategory = ref('')
const publishDesc = ref('')
const publishImages = ref([])

// 过滤商品
const filteredProducts = computed(() => {
  let list = products.value
  if (activeCategory.value !== '全部') {
    list = list.filter(p => p.category === activeCategory.value)
  }
  if (searchKey.value) {
    list = list.filter(p => p.title.includes(searchKey.value))
  }
  return list
})

// 收藏
function toggleCollect(p) {
  p.isCollected = !p.isCollected
  showToast(p.isCollected ? '已收藏' : '取消收藏')
}

// 点击商品
function onProductClick(p) {
  selectedProduct.value = p
  showDetail.value = true
}

// 购买
function onBuy() {
  showToast('已发送购买请求')
  showDetail.value = false
}

// 发布
function onPublish() {
  if (!publishTitle.value || !publishPrice.value) {
    showToast('请填写必要信息')
    return
  }
  showToast('发布成功')
  showPublish.value = false
}
</script>

<style scoped>
.second-hand__header {
  padding: 0 16px 16px;
}
.second-hand__header-actions {
  display: flex;
  justify-content: flex-end;
  margin-top: 8px;
}
.second-hand__search {
  padding: 8px 16px;
}

/* 分类 */
.second-hand__categories {
  padding: 0 16px 8px;
}
.second-hand__cat-scroll {
  gap: 8px;
}
.second-hand__cat-item {
  flex-shrink: 0;
  padding: 4px 14px;
  border-radius: 14px;
  font-size: 13px;
  color: #7A6F62;
  background: #F7F3EE;
  border: 1px solid #E8E0D4;
}
.second-hand__cat-item--active {
  background: #5B7B7A;
  color: #fff;
  border-color: #5B7B7A;
}

/* 商品网格 */
.second-hand__grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 10px;
  padding: 8px 16px 24px;
}
.second-hand__product-card {
  background: #fff;
  border-radius: 12px;
  overflow: hidden;
  box-shadow: 0 2px 8px rgba(61,50,41,0.06);
}
.second-hand__product-img {
  width: 100%;
  aspect-ratio: 1;
  display: flex;
  align-items: center;
  justify-content: center;
}
.second-hand__product-info {
  padding: 10px;
}
.second-hand__product-title {
  font-size: 13px;
  color: #3D3229;
  font-weight: 500;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.second-hand__product-price-row {
  margin-top: 4px;
}
.second-hand__product-price {
  font-size: 16px;
  font-weight: 700;
  color: #B85C38;
}
.second-hand__product-original {
  font-size: 11px;
  color: #9B8E7E;
  text-decoration: line-through;
  margin-left: 4px;
}
.second-hand__product-meta {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-top: 4px;
}
.second-hand__product-condition {
  font-size: 11px;
  color: #9B8E7E;
}

/* 发布弹窗 */
.second-hand__publish {
  padding: 16px;
}
.second-hand__publish-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 12px;
  font-size: 14px;
  color: #7A6F62;
}
.second-hand__publish-title {
  font-size: 16px;
  font-weight: 600;
  color: #3D3229;
}
.second-hand__publish-upload {
  padding: 12px 16px;
}
.second-hand__upload-label {
  font-size: 14px;
  color: #3D3229;
  display: block;
  margin-bottom: 8px;
}

/* 详情弹窗 */
.second-hand__detail-img {
  width: 100%;
  aspect-ratio: 4/3;
  display: flex;
  align-items: center;
  justify-content: center;
}
.second-hand__detail-info {
  padding: 16px;
}
.second-hand__detail-title {
  font-size: 16px;
  font-weight: 600;
  color: #3D3229;
  margin-bottom: 8px;
}
.second-hand__detail-price {
  margin-bottom: 8px;
}
.second-hand__detail-current {
  font-size: 22px;
  font-weight: 700;
  color: #B85C38;
}
.second-hand__detail-original {
  font-size: 13px;
  color: #9B8E7E;
  text-decoration: line-through;
  margin-left: 8px;
}
.second-hand__detail-tags {
  display: flex;
  gap: 6px;
}
.second-hand__detail-actions {
  padding: 0 16px 16px;
}
</style>
