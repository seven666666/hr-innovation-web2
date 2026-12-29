<!--
  ListView.vue — 栏目列表页
  职责：按栏目展示成果列表，提供专业树、单位、人员、年份、内容筛选与排序，并支撑移动端专业树抽屉
  依赖：CATS（栏目字典）/ ITEMS（成果数据）/ PROJECT_CATEGORIES（项目类别）/ profTreeForCat（栏目专业树）/ ProfNode（专业树节点）/ ProfTreePanel（专业树面板）/ ResourceCard（成果卡片）
-->
<template>
  <div class="list-view">
    <!-- ---- 专业树栏 ---- -->
    <div :class="['lv-wrap', { 'no-prof': !hasProfTree }]">
      <aside v-if="hasProfTree" class="lv-tree">
        <ProfTreePanel :tree="profTree" :sel="profSel" @select="onSelectProf" />
      </aside>
      <div class="lv-main">
        <!-- ---- 移动端栏目条 ---- -->
        <div class="mobile-cats-wrap">
          <button class="mcat-arrow left" type="button" @click="scrollCats(-1)" aria-label="向左滚动">
            <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.4"><path d="m15 18-6-6 6-6"/></svg>
          </button>
          <div class="mobile-cats" ref="mobileCatsEl">
            <button v-for="(c, k) in CATS" :key="k" class="mcat" :class="{ on: cat === k }" type="button" @click="goCat(k)">{{ c.name }}</button>
          </div>
          <button class="mcat-arrow right" type="button" @click="scrollCats(1)" aria-label="向右滚动">
            <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.4"><path d="m9 18 6-6-6-6"/></svg>
          </button>
        </div>
        <!-- ---- 项目类别 ---- -->
        <div v-if="cat === 'tech'" class="project-cats">
          <button type="button" :class="{ on: activeProject === '' }" @click="goProject('')">全部</button>
          <button v-for="p in PROJECT_CATEGORIES" :key="p" type="button" :class="{ on: activeProject === p }" @click="goProject(p)">{{ p }}</button>
        </div>
        <!-- ---- 筛选栏 ---- -->
        <div class="filters">
          <button v-if="hasProfTree" class="mobile-tree-toggle" type="button" @click="toggleMobileTree()" :aria-expanded="mobileTree">
            <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 6h16M4 12h16M4 18h16"/></svg>专业
          </button>
          <label class="filter-field" v-if="cat === 'weixiu'"><span>内容</span><input v-model="fContent" placeholder="输入标题或内容关键词" @keydown.enter="applyFilter" /></label>
          <label class="filter-field"><span>单位</span><input v-model="fUnit" placeholder="输入单位名称" @keydown.enter="applyFilter" /></label>
          <label class="filter-field"><span>人员</span><input v-model="fPerson" placeholder="输入完成人" @keydown.enter="applyFilter" /></label>
          <label class="filter-field"><span>年份</span><input v-model="fYear" placeholder="如 2026" inputmode="numeric" maxlength="4" @keydown.enter="applyFilter" /></label>
          <label class="filter-field"><span>排序</span>
            <select v-model="sortBy" @change="applyFilter">
              <option value="date">发布时间</option><option value="views">浏览量</option>
            </select>
          </label>
          <button class="filter-search" @click="applyFilter">
            <svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" stroke-width="2.4"><circle cx="11" cy="11" r="7"/><path d="m21 21-4-4"/></svg>搜索
          </button>
          <button class="filter-reset" @click="resetFilter">
            <svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/></svg>重置
          </button>
        </div>
        <!-- ---- 卡片列表 ---- -->
        <div class="cp-list">
          <div class="cards">
            <ResourceCard v-for="it in filtered" :key="it.__idx" :item="it" @open="goDetail(it)" />
          </div>
          <div v-if="!filtered.length" class="empty">
            <svg viewBox="0 0 24 24" width="46" height="46" fill="none" stroke="currentColor" stroke-width="1.4"><circle cx="11" cy="11" r="7"/><path d="m21 21-4-4M8 11h6"/></svg>
            <b>暂无符合条件的成果</b><p>请调整单位、人员或年份筛选条件</p>
            <button type="button" @click="resetFilter">清空筛选</button>
          </div>
          <div class="list-foot">共 {{ filtered.length }} 条记录 <span class="pager"><button class="on">1</button><button>2</button><button>3</button><button>›</button></span></div>
        </div>
      </div>
    </div>
    <!-- ---- 专业树抽屉 ---- -->
    <div class="mobile-tree-mask" :class="{ show: mobileTree }" @click="toggleMobileTree(false)"></div>
    <div class="mobile-tree-drawer" :class="{ open: mobileTree }">
      <div class="tree-head">
        <span class="th-title">专业树</span>
        <button class="mobile-tree-close" type="button" aria-label="关闭专业树" @click="toggleMobileTree(false)"><svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 6 6 18M6 6l12 12"/></svg></button>
      </div>
      <ProfTreePanel :tree="profTree" :sel="profSel" @select="onSelectProfMobile" />
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { CATS, ITEMS } from '@/mock/contents'
import { PROJECT_CATEGORIES } from '@/mock/taxonomy'
import { profTreeForCat, type ProfNode } from '@/mock/proftree'
import ProfTreePanel from '@/components/ProfTreePanel.vue'
import ResourceCard from '@/components/ResourceCard.vue'

// ---- 数据来源 ----
const route = useRoute()
const router = useRouter()
// ---- /数据来源 ----

// ---- 栏目与专业树 ----
const cat = computed(() => route.params.cat as string)
// 非法的 project 参数一律回退为「全部」，避免无效参数把列表筛空
const activeProject = computed(() => {
  const p = String(route.query.project || '')
  return PROJECT_CATEGORIES.includes(p) ? p : ''
})
const profTree = computed(() => profTreeForCat(cat.value))
const hasProfTree = computed(() => profTree.value.length > 0)
// ---- /栏目与专业树 ----

// ---- 筛选状态 ----
const profSel = ref('')
const fContent = ref('')
const fUnit = ref('')
const fPerson = ref('')
const fYear = ref('')
const sortBy = ref('date')
const mobileTree = ref(false)
const mobileCatsEl = ref<HTMLElement | null>(null)
// ---- /筛选状态 ----

// ---- 筛选计算 ----
// 选中专业节点及其全部后代节点的 label 集合（用于过滤）；首节点「全部专业」等同不过滤
const profLabels = computed(() => {
  const id = profSel.value
  if (!id || id === profTree.value[0]?.id) return null as Set<string> | null
  const set = new Set<string>()
  ;(function walk(ns: ProfNode[]): boolean {
    for (const n of ns) {
      if (n.id === id) {
        ;(function collect(node: ProfNode) {
          set.add(node.label)
          node.children?.forEach(collect)
        })(n)
        return true
      }
      if (n.children && walk(n.children)) return true
    }
    return false
  })(profTree.value)
  return set
})

const items = computed(() => ITEMS[cat.value] || [])
// __idx 是条目在原栏目数组中的下标，过滤前记录，详情页据此定位条目
const filtered = computed(() => {
  let list = items.value.map((x, __idx) => ({ ...x, __idx }))
  if (cat.value === 'tech' && activeProject.value) list = list.filter(x => x.projectCat === activeProject.value)
  if (profLabels.value) list = list.filter(x => profLabels.value!.has(x.prof))
  if (cat.value === 'weixiu' && fContent.value.trim()) {
    const kw = fContent.value.trim().toLowerCase()
    list = list.filter(x => [x.t, x.s, x.device, x.system, x.fault].filter(Boolean).join(' ').toLowerCase().includes(kw))
  }
  if (fUnit.value.trim()) list = list.filter(x => x.unit.includes(fUnit.value.trim()))
  if (fPerson.value.trim()) list = list.filter(x => x.person.includes(fPerson.value.trim()))
  if (fYear.value.trim()) list = list.filter(x => x.date.startsWith(fYear.value.trim()))
  return list.slice().sort((a, b) => sortBy.value === 'views' ? (b.views || 0) - (a.views || 0) : b.date.localeCompare(a.date))
})
// ---- /筛选计算 ----

// ---- 交互方法 ----
function onSelectProf(id: string) { profSel.value = id; mobileTree.value = false }
function onSelectProfMobile(id: string) { profSel.value = id; mobileTree.value = false }
function toggleMobileTree(v?: boolean) { mobileTree.value = typeof v === 'boolean' ? v : !mobileTree.value }
function scrollCats(dir: number) {
  const box = mobileCatsEl.value
  if (!box) return
  box.scrollBy({ left: dir * Math.max(150, Math.round(box.clientWidth * .7)), behavior: 'smooth' })
}
function goCat(k: string) { router.push(`/list/${k}`) }
function goProject(p: string) { router.push({ path: `/list/${cat.value}`, query: p ? { project: p } : {} }) }
function applyFilter() { /* 数据为响应式，直接触发重渲染 */ }
function resetFilter() { fContent.value = ''; fUnit.value = ''; fPerson.value = ''; fYear.value = ''; sortBy.value = 'date' }
function goDetail(item: { __idx: number }) {
  router.push({ path: `/detail/${cat.value}/${item.__idx}`, query: activeProject.value ? { project: activeProject.value } : {} })
}
// ---- /交互方法 ----

// ---- 路由监听 ----
// 切换栏目或项目类别后专业选中态与抽屉都不再适用，统一复位
watch([() => route.params.cat, activeProject], () => { profSel.value = ''; mobileTree.value = false })
// ---- /路由监听 ----
</script>

<style scoped lang="scss">
/* ---- 页面骨架 ---- */
.list-view { width: 100%; min-width: 0; margin: 0 auto; padding-inline: var(--gutter-pc); }
.lv-wrap { display: grid; grid-template-columns: 260px minmax(0, 1fr); }
.lv-wrap.no-prof { grid-template-columns: minmax(0, 1fr); }
.lv-tree { border-right: 1px solid var(--line); background: #fff; padding: 10px; }
.lv-main { min-width: 0; display: flex; flex-direction: column; background: var(--bg); }

/* ---- 移动端栏目条 ---- */
.mobile-cats-wrap { display: none; }
.mobile-tree-toggle { display: none; }
.project-cats { display: flex; align-items: center; gap: 6px; padding: 8px 16px; background: #fff; border-bottom: 1px solid var(--line2); overflow-x: auto; scrollbar-width: none; }
.project-cats::-webkit-scrollbar { display: none; }
.project-cats button { flex-shrink: 0; height: 28px; padding: 0 13px; border: 1px solid var(--line); border-radius: 14px; background: var(--subtle); color: var(--t2); font-size: 11.5px; white-space: nowrap; cursor: pointer; }
.project-cats button:hover { color: var(--brand); border-color: #91CAFF; }
.project-cats button.on { color: #fff; background: var(--brand); border-color: var(--brand); font-weight: 600; }
/* ---- 筛选栏 ---- */
.filters { flex-shrink: 0; display: flex; align-items: flex-end; gap: 8px; padding: 7px 16px 8px; background: #fff; border-bottom: 1px solid var(--line); }
.filter-field { display: flex; flex-direction: column; gap: 3px; min-width: 0; flex: 1; max-width: 150px; }
.filter-field span { font-size: 10px; color: var(--t3); line-height: 1.2; }
.filter-field input, .filter-field select { width: 100%; height: 28px; border: 1px solid var(--line); border-radius: var(--r-sm); padding: 0 8px; font: inherit; font-size: 11.5px; color: var(--t1); background: var(--subtle); outline: none; }
.filter-field input:focus, .filter-field select:focus { border-color: #91CAFF; background: #fff; box-shadow: 0 0 0 2px rgba(22,119,255,.08); }
.filter-search { display: inline-flex; align-items: center; gap: 4px; height: 28px; padding: 0 12px; border-radius: var(--r-sm); font-size: 11px; font-weight: 500; color: #fff; background: var(--brand); flex-shrink: 0; cursor: pointer; }
.filter-search:hover { background: var(--brand-deep); }
.filter-reset { display: inline-flex; align-items: center; gap: 4px; height: 28px; padding: 0 10px; border: 1px solid var(--line); border-radius: var(--r-sm); font-size: 11px; color: var(--t2); background: #fff; flex-shrink: 0; cursor: pointer; }
.filter-reset:hover { border-color: #BADAFF; color: var(--brand-deep); background: var(--brand-bg); }
/* ---- 卡片列表 ---- */
.cp-list { flex: 1; padding: 8px 16px 14px; }
.cards { display: flex; flex-direction: column; gap: 6px; }
.empty { display: flex; flex-direction: column; align-items: center; justify-content: center; padding: 70px 20px; color: var(--t3); text-align: center; }
.empty svg { color: var(--t4); margin-bottom: 14px; }
.empty b { font-size: 16px; color: var(--t2); font-weight: 600; margin-bottom: 6px; }
.empty p { font-size: 13px; margin-bottom: 14px; }
.empty button { padding: 7px 16px; background: var(--brand); color: #fff; border: none; border-radius: var(--r-md); font-size: 13px; cursor: pointer; }
.list-foot { display: flex; align-items: center; justify-content: center; gap: 6px; padding: 8px 0 2px; font-size: 11px; color: var(--t3); }
.pager { display: inline-flex; gap: 4px; margin-left: 8px; }
.pager button { min-width: 26px; height: 26px; border: 1px solid var(--line); border-radius: var(--r-md); font-size: 11px; color: var(--t2); background: #fff; padding: 0 7px; cursor: pointer; }
.pager button.on { background: var(--brand); color: #fff; border-color: var(--brand); }
/* ---- 专业树抽屉 ---- */
.mobile-tree-mask { display: none; }
.mobile-tree-drawer { display: none; }

/* ---- 响应式断点 ---- */
@include tablet {
  .list-view { padding-inline: var(--gutter-tablet); }
  .lv-wrap { grid-template-columns: minmax(0, 1fr); }
  .lv-tree { display: none; }
  .mobile-tree-toggle { display: inline-flex; align-items: center; gap: 5px; height: 30px; padding: 0 10px; border: 1px solid #BAE0FF; border-radius: var(--r-md); background: var(--brand-bg); color: var(--brand-active); font-size: 12px; font-weight: 600; flex-shrink: 0; }
  .mobile-tree-toggle:hover { background: #D9ECFF; }
  .mobile-tree-mask { display: block; position: fixed; inset: 0; background: rgba(15,30,55,.38); z-index: 60;
    opacity: 0; visibility: hidden; transition: .2s; }
  .mobile-tree-mask.show { opacity: 1; visibility: visible; }
  .mobile-tree-drawer { display: block; position: fixed; left: 0; top: 0; bottom: 0; width: min(84vw, 320px);
    background: #fff; z-index: 61; transform: translateX(-100%); transition: transform .22s ease;
    box-shadow: 12px 0 32px rgba(15,40,80,.16); }
  .mobile-tree-drawer.open { transform: translateX(0); }
  .tree-head { height: 46px; padding: 0 12px; display: flex; align-items: center; gap: 8px; border-bottom: 1px solid var(--line2); }
  .th-title { font-size: 12px; font-weight: 600; color: var(--t2); }
  .mobile-tree-close { margin-left: auto; width: 28px; height: 28px; display: flex; align-items: center;
    justify-content: center; border-radius: var(--r-md); color: var(--t3); cursor: pointer; background: none; border: none; }
}
@include phone {
  .list-view { padding-inline: 0; }
  .mobile-cats-wrap { display: flex; align-items: center; gap: 2px; position: relative; background: #fff; border-bottom: 1px solid var(--line2); }
  .mobile-cats { flex: 1; min-width: 0; display: flex; gap: 7px; overflow-x: auto; padding: 8px 0; scrollbar-width: none; scroll-behavior: smooth; }
  .mobile-cats::-webkit-scrollbar { display: none; }
  .mcat-arrow { flex-shrink: 0; display: flex; align-items: center; justify-content: center; width: 26px; height: 26px; border-radius: 50%; background: #fff; color: var(--brand); border: 1px solid var(--line2); cursor: pointer; }
  .mcat { flex-shrink: 0; height: 28px; padding: 0 12px; border-radius: 14px; font-size: 12px; color: var(--t2); background: var(--subtle); border: 1px solid var(--line); white-space: nowrap; cursor: pointer; }
  .mcat.on { background: var(--brand); color: #fff; border-color: var(--brand); font-weight: 600; }
  .project-cats { padding: 7px 10px; gap: 6px; }
  .project-cats button { height: 27px; padding: 0 11px; font-size: 11px; }
  .cp-list { padding: 7px 10px 12px; }
  .filters { gap: 5px 6px; padding: 6px 10px 7px; flex-wrap: wrap; }
  .filter-field { flex: 1 1 calc(33.333% - 6px); max-width: none; }
  .filter-field input, .filter-field select { height: 27px; padding: 0 6px; font-size: 11px; }
  .filter-search, .filter-reset { height: 27px; padding: 0 8px; font-size: 10.5px; }
  .mobile-tree-toggle { height: 27px; padding: 0 8px; font-size: 11px; }
}
@include small {
  .filter-field { flex-basis: calc(50% - 6px); }
  .pager { flex-wrap: wrap; justify-content: center; }
}
</style>
