<!--
  Favs.vue — 我的收藏
  职责：按关键词、资源类型与专业分类筛选本人收藏，支持跳转详情与取消收藏
  依赖：KpiCards（指标卡）/ useContentStore（内容仓库）/ useRouter（路由）/ CATS（资源类型字典）/ ITEMS（成果内容索引）/ ContentItem（成果内容条目类型）
-->
<template>
  <div class="mine-page">
    <!-- ---- 页头 ---- -->
    <h1 class="mp-title">我的收藏</h1>
    <KpiCards :items="kpis" />
    <!-- ---- 筛选工具 ---- -->
    <div class="fav-filters">
      <label class="fav-field grow"><span>关键词</span><input v-model="kw" placeholder="搜索成果名称、摘要、单位或完成人" /></label>
      <label class="fav-field"><span>资源类型</span>
        <select v-model="cat">
          <option value="">全部资源</option>
          <option v-for="(c, key) in CATS" :key="key" :value="key">{{ c.name }}</option>
        </select>
      </label>
      <label class="fav-field"><span>专业分类</span>
        <select v-model="prof">
          <option value="">全部专业</option>
          <option v-for="p in profOptions" :key="p" :value="p">{{ p }}</option>
        </select>
      </label>
      <button class="fav-reset" @click="resetFilters">重置</button>
    </div>
    <!-- ---- 收藏列表 ---- -->
    <div class="fav-result-count">共 {{ filteredFavs.length }} 项收藏</div>
    <div v-if="filteredFavs.length" class="fav-grid">
      <div v-for="f in filteredFavs" :key="f.cat + '-' + f.idx" class="fav-card" @click="goDetail(f)">
        <div class="fav-body">
          <b>{{ itemOf(f).t }}</b>
          <p>{{ itemOf(f).s }}</p>
          <div class="fav-meta"><span>{{ CATS[f.cat]?.name }}</span><span>{{ itemOf(f).prof }}</span><span>{{ itemOf(f).unit }}</span></div>
        </div>
        <div class="fav-foot"><span>收藏于 {{ f.date }}</span><a class="op dan" @click.stop="remove(f)">取消收藏</a></div>
      </div>
    </div>
    <!-- ---- 空态 ---- -->
    <div v-else class="fav-empty">
      <b>{{ favs.length ? '未找到符合条件的收藏' : '暂未收藏成果' }}</b>
      <p>{{ favs.length ? '请调整关键词、资源类型或专业分类' : '可在成果详情页收藏需要反复查看的内容' }}</p>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'
import { useRouter } from 'vue-router'
import { useContentStore } from '@/stores/content'
import { CATS, ITEMS, type ContentItem } from '@/mock/contents'
import KpiCards from '@/components/KpiCards.vue'
import type { FavItem } from '@/mock/data'

// ---- 状态 ----
const router = useRouter()
const content = useContentStore()
const favs = computed(() => content.favs)
const kw = ref('')
const cat = ref('')
const prof = ref('')
// ---- /状态 ----

// ---- 计算属性 ----
const profOptions = computed(() => {
  const set = new Set<string>()
  Object.values(ITEMS).forEach(list => list.forEach(it => it.prof && set.add(it.prof)))
  return [...set]
})
const filteredFavs = computed(() => {
  const keyword = kw.value.trim()
  return favs.value.filter(f => {
    const it = itemOf(f)
    // 收藏仅存资源类型与下标，回查不到内容的失效收藏直接剔除，避免空卡片
    if (!it.t) return false
    if (cat.value && f.cat !== cat.value) return false
    if (prof.value && it.prof !== prof.value) return false
    return !keyword || (it.t + it.s + it.unit + it.person).includes(keyword)
  })
})
const kpis = computed(() => [{ l: '我的收藏', v: favs.value.length, c: 'blue', i: 'star' }, { l: '本月新增', v: 2, c: 'green', i: 'check' }])
// ---- /计算属性 ----

// ---- 交互动作 ----
/** 收藏项按「资源类型 + 下标」定位内容，索引失效时返回空对象占位，由筛选与模板各自兜底 */
function itemOf(f: FavItem) { return (ITEMS[f.cat] || [])[f.idx] || ({} as unknown as ContentItem) }
function resetFilters() { kw.value = ''; cat.value = ''; prof.value = '' }
// 取消收藏同步回写仓库，列表由 computed 即时刷新
function remove(f: FavItem) {
  const i = content.favs.indexOf(f)
  if (i >= 0) content.favs.splice(i, 1)
}
function goDetail(f: FavItem) { router.push(`/detail/${f.cat}/${f.idx}`) }
// ---- /交互动作 ----
</script>

<style scoped lang="scss">
/* ---- 筛选栏 ---- */
.fav-filters { display: flex; align-items: flex-end; gap: 10px; margin-bottom: 10px; padding: 12px 14px; background: var(--card); border: 1px solid var(--line); border-radius: var(--r-lg); }
.fav-field { display: flex; flex-direction: column; gap: 4px; min-width: 150px; }
.fav-field.grow { flex: 1; min-width: 220px; }
.fav-field > span { font-size: 11px; color: var(--t3); }
.fav-field input, .fav-field select { width: 100%; height: 32px; min-width: 0; padding: 0 9px; border: 1px solid var(--line); border-radius: var(--r-sm); background: #fff; color: var(--t1); font: inherit; font-size: 12.5px; outline: none; }
.fav-field input:focus, .fav-field select:focus { border-color: var(--brand); box-shadow: 0 0 0 2px rgba(22,119,255,.1); }
.fav-reset { height: 32px; padding: 0 14px; border: 1px solid var(--line); border-radius: var(--r-sm); background: #fff; color: var(--t2); font-size: 12px; cursor: pointer; }
.fav-reset:hover { border-color: #91CAFF; color: var(--brand); }
/* ---- 结果计数 ---- */
.fav-result-count { margin: 0 2px 10px; color: var(--t3); font-size: 12px; }
/* ---- 收藏卡片 ---- */
.fav-grid { display: grid; grid-template-columns: repeat(3, minmax(0,1fr)); gap: 12px; }
.fav-card { background: var(--card); border: 1px solid var(--line); border-radius: var(--r-lg); padding: 12px 14px; cursor: pointer; transition: box-shadow var(--dur) var(--ease); }
.fav-card:hover { box-shadow: var(--shadow-md); }
.fav-body b { font-size: 14px; }
.fav-body p { font-size: 12px; color: var(--t3); margin: 6px 0; display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; }
.fav-meta { display: flex; flex-wrap: wrap; gap: 4px 10px; font-size: 11px; color: var(--t4); }
.fav-foot { display: flex; justify-content: space-between; align-items: center; gap: 10px; margin-top: 10px; padding-top: 8px; border-top: 1px dashed var(--line2); font-size: 11px; color: var(--t4); }
/* ---- 空态 ---- */
.fav-empty { padding: 56px 20px; text-align: center; color: var(--t3); }
.fav-empty b { display: block; margin-bottom: 7px; color: var(--t2); font-size: 15px; }
.fav-empty p { font-size: 12px; }
/* ---- 响应式 ---- */
@include tablet {
  .fav-grid { grid-template-columns: repeat(2, minmax(0,1fr)); }
  .fav-field { flex: 1 1 calc(50% - 10px); }
  .fav-field.grow { flex-basis: 100%; }
}
@include phone {
  .fav-grid { grid-template-columns: minmax(0,1fr); }
  .fav-filters { flex-wrap: wrap; padding: 10px; }
  .fav-field { flex: 1 1 calc(50% - 10px); min-width: 0; }
  .fav-field.grow { flex-basis: 100%; }
  .fav-reset { flex: 1; }
}
</style>
