<template>
  <div class="search-view">
    <div class="search-toolbar">
      <div class="search-title-row"><h1>全部搜索</h1><span class="search-count">共 {{ results.length }} 项成果</span></div>
      <div class="f-search">
        <svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="7"/><path d="m21 21-4-4"/></svg>
        <input v-model="kw" placeholder="搜索成果名称、摘要、完成人、单位、正文内容…" @keydown.enter="doSearch" />
        <button type="button" class="filter-search" @click="doSearch">
          <svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" stroke-width="2.4"><circle cx="11" cy="11" r="7"/><path d="m21 21-4-4"/></svg>搜索
        </button>
      </div>
      <div class="search-filters">
        <span class="search-f"><label>栏目</label>
          <select v-model="cat">
            <option value="">全部栏目</option>
            <option v-for="(c, k) in CATS" :key="k" :value="k">{{ c.name }}</option>
          </select></span>
        <span class="search-f"><label>专业</label>
          <select v-model="prof">
            <option value="">全部专业</option>
            <option v-for="p in profOptions" :key="p.value" :value="p.value">{{ p.label }}</option>
          </select></span>
        <span class="search-f grow"><label>报送单位</label><input v-model="unit" placeholder="输入单位名称" /></span>
        <span class="search-f"><label>发布年度</label>
          <select v-model="year">
            <option value="">全部年度</option>
            <option>2026</option><option>2025</option><option>2024</option>
          </select></span>
        <span class="search-f"><label>排序</label>
          <select v-model="sort">
            <option value="date-desc">发布时间：由新到旧</option><option value="date-asc">发布时间：由旧到新</option>
            <option value="views-desc">浏览量：由高到低</option><option value="views-asc">浏览量：由低到高</option>
          </select></span>
        <button class="filter-reset" @click="resetAll">
          <svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/></svg>重置
        </button>
      </div>
    </div>
    <div class="search-results">
      <ResourceCard v-for="(it, i) in results" :key="i" :item="it" @open="goDetail(it)" />
      <div v-if="!results.length" class="empty">
        <svg viewBox="0 0 24 24" width="46" height="46" fill="none" stroke="currentColor" stroke-width="1.4"><circle cx="11" cy="11" r="7"/><path d="m21 21-4-4M8 11h6"/></svg>
        <b>未找到相关成果</b><p>试试调整关键词或重置筛选条件</p>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { CATS, ITEMS } from '@/mock/contents'
import ResourceCard from '@/components/ResourceCard.vue'
import { PROF_TREES, type ProfNode } from '@/mock/proftree'

const route = useRoute()
const router = useRouter()
const kw = ref(String(route.query.kw || ''))
const cat = ref(String(route.query.cat || ''))
const sort = ref(String(route.query.sort || 'date-desc'))
const prof = ref('')
const unit = ref('')
const year = ref('')

const profOptions = computed(() => {
  const options: { value: string; label: string; labels: Set<string> }[] = []
  function walk(nodes: ProfNode[], parents: string[] = [], depth = 0) {
    nodes.forEach(node => {
      if (node.label !== '全部专业') {
        const path = [...parents, node.label]
        const labels = new Set<string>()
        ;(function collect(n: ProfNode) {
          labels.add(n.label)
          n.children?.forEach(collect)
        })(node)
        options.push({ value: path.join('/'), label: '　'.repeat(depth) + node.label, labels })
        if (node.children) walk(node.children, path, depth + 1)
      } else if (node.children) {
        walk(node.children, parents, depth)
      }
    })
  }
  Object.values(PROF_TREES).forEach(tree => walk(tree))
  return options
})
const selectedProfLabels = computed(() => profOptions.value.find(p => p.value === prof.value)?.labels)

const results = computed(() => {
  let list: any[] = []
  Object.keys(ITEMS).forEach(k => list.push(...ITEMS[k].map(it => ({ ...it, __cat: k }))))
  const k = kw.value.trim()
  if (k) list = list.filter(x => (x.t + x.s + x.person + x.unit + (x.device || '')).includes(k))
  if (cat.value) list = list.filter(x => x.__cat === cat.value)
  if (selectedProfLabels.value) list = list.filter(x => selectedProfLabels.value?.has(x.prof))
  if (unit.value.trim()) list = list.filter(x => x.unit.includes(unit.value.trim()))
  if (year.value) list = list.filter(x => x.date.startsWith(year.value))
  return list.slice().sort((a, b) => {
    if (sort.value === 'date-desc') return b.date.localeCompare(a.date)
    if (sort.value === 'date-asc') return a.date.localeCompare(b.date)
    if (sort.value === 'views-desc') return (b.views || 0) - (a.views || 0)
    return (a.views || 0) - (b.views || 0)
  })
})
function doSearch() { /* 数据为响应式，直接触发重渲染 */ }
function resetAll() { kw.value = ''; cat.value = ''; sort.value = 'date-desc'; prof.value = ''; unit.value = ''; year.value = '' }
function goDetail(it: any) { const idx = ITEMS[it.__cat].findIndex(x => x.t === it.t); router.push(`/detail/${it.__cat}/${idx}`) }
</script>

<style scoped lang="scss">
.search-view { max-width: none; margin: 0 auto; padding: 14px var(--gutter-pc) 36px; }
.search-toolbar { background: #fff; border-bottom: 1px solid var(--line); padding: 16px 20px 12px; border-radius: var(--r-lg); margin-bottom: 14px; }
.search-title-row { display: flex; align-items: baseline; gap: 10px; margin-bottom: 12px; }
.search-title-row h1 { font-size: 18px; font-weight: 700; color: var(--t1); margin: 0; }
.search-count { font-size: 12px; color: var(--t3); font-variant-numeric: tabular-nums; }
.f-search { display: flex; align-items: center; gap: 9px; padding: 0 12px; border: 1px solid var(--line);
  border-radius: var(--r-md); background: var(--subtle); color: var(--t4); height: 38px; }
.f-search:focus-within { border-color: #91CAFF; box-shadow: 0 0 0 3px rgba(22,119,255,.1); }
.f-search svg { flex-shrink: 0; }
.f-search input { width: 100%; min-width: 0; border: 0; outline: 0; background: transparent; color: var(--t1);
  font-family: inherit; font-size: 14px; }
.f-search input::placeholder { color: var(--t4); }
.f-search .filter-search { display: inline-flex; align-items: center; gap: 4px; height: 28px; padding: 0 12px;
  border-radius: var(--r-sm); font-size: 11px; font-weight: 500; color: #fff; background: var(--brand); flex-shrink: 0; cursor: pointer; }
.search-filters { display: flex; align-items: flex-end; gap: 8px; flex-wrap: wrap; margin-top: 12px; }
.search-f { display: flex; flex-direction: column; gap: 4px; min-width: 120px; }
.search-f.grow { flex: 1; min-width: 170px; }
.search-f label { font-size: 11px; color: var(--t3); }
.search-f input, .search-f select { height: 30px; border: 1px solid var(--line); border-radius: var(--r-md);
  padding: 0 8px; font-size: 12px; color: var(--t1); background: #fff; outline: none; font-family: inherit; min-width: 0; }
.search-f input:focus, .search-f select:focus { border-color: var(--brand); box-shadow: 0 0 0 2px rgba(22,119,255,.1); }
.search-f input::placeholder { color: var(--t4); }
.filter-reset { display: inline-flex; align-items: center; gap: 4px; height: 30px; padding: 0 10px;
  border: 1px solid var(--line); border-radius: var(--r-md); font-size: 12px; color: var(--t2); background: #fff;
  flex-shrink: 0; cursor: pointer; }
.filter-reset:hover { border-color: #91CAFF; color: var(--brand); }
.search-results { display: flex; flex-direction: column; gap: 6px; }
.empty { display: flex; flex-direction: column; align-items: center; justify-content: center; padding: 70px 20px;
  color: var(--t3); text-align: center; }
.empty svg { color: var(--t4); margin-bottom: 14px; }
.empty b { font-size: 16px; color: var(--t2); font-weight: 600; margin-bottom: 6px; }
.empty p { font-size: 13px; }
@include tablet {
  .search-view { padding-right: var(--gutter-tablet); padding-left: var(--gutter-tablet); }
}
@include phone {
  .search-view { padding: 10px 10px 24px; }
  .search-toolbar { padding: 12px 12px 10px; border-radius: var(--r-lg); }
  .search-filters { gap: 7px; margin-top: 10px; }
  .search-f { flex: 1 1 calc(50% - 7px); min-width: 0; }
  .search-f.grow { flex: 1 1 100%; }
  .search-f input, .search-f select { height: 32px; font-size: 12.5px; }
  .f-search { height: 36px; padding-left: 10px; }
  .f-search input { font-size: 13px; }
  .f-search .filter-search { height: 30px; }
  .search-filters .filter-reset { flex: 0 0 calc(50% - 4px); height: 32px; }
}
</style>
