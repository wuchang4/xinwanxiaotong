<!-- 皖校通 - 毕业租房页 -->
<template>
  <div class="rental sub-page-content">
    <div class="rental__header hui-gradient-header">
      <van-nav-bar title="毕业租房" left-arrow @click-left="$router.back()" background="transparent" />
    </div>

    <div v-for="r in rentals" :key="r.id" class="hui-card rental__card">
      <div class="rental__card-img" :style="{ background: 'linear-gradient(135deg, #E8E0D4, #F0EAE0)' }">
        <van-icon name="home-o" size="32" color="#D4C8B8" />
      </div>
      <div class="rental__card-info">
        <div class="rental__title">{{ r.title }}</div>
        <div class="rental__price">¥{{ r.price }}<span class="rental__price-unit">/月</span></div>
        <div class="rental__meta">{{ r.area }} · {{ r.location }}</div>
        <div class="rental__tags">
          <span v-for="t in r.tags" :key="t" class="rental__tag">{{ t }}</span>
        </div>
      </div>
      <van-button size="small" plain round color="#5B7B7A" @click="onContact(r)">联系</van-button>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { mockRentals } from '@/mock'
import { showToast } from 'vant'

const rentals = ref(mockRentals)

function onContact(r) {
  showToast('联系方式：138****5678')
}
</script>

<style scoped>
.rental__header { padding: 0 16px 16px; }
.rental__card { display: flex; gap: 12px; padding: 14px 16px; align-items: flex-start; }
.rental__card-img { width: 80px; height: 60px; border-radius: 8px; display: flex; align-items: center; justify-content: center; flex-shrink: 0; }
.rental__card-info { flex: 1; }
.rental__title { font-size: 14px; font-weight: 600; color: #3D3229; margin-bottom: 4px; }
.rental__price { font-size: 18px; font-weight: 700; color: #B85C38; margin-bottom: 4px; }
.rental__price-unit { font-size: 12px; font-weight: 400; color: #9B8E7E; }
.rental__meta { font-size: 12px; color: #9B8E7E; margin-bottom: 6px; }
.rental__tags { display: flex; gap: 4px; }
.rental__tag { font-size: 11px; padding: 1px 6px; border-radius: 4px; background: rgba(91,123,122,0.08); color: #5B7B7A; }
</style>
