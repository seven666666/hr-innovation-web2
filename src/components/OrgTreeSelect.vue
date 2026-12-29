<!--
  OrgTreeSelect.vue — 机构树下拉选择
  职责：以可搜索、可展开的机构树替代原生下拉，回传选中机构编码；不负责机构数据维护
  依赖：MDM_ORG（集团根节点）/ ORG_INDEX（组织编码索引）/ OrgNode（机构节点类型）；对外 props：modelValue（选中机构编码）；对外 emits：update:modelValue（选中编码变更）
-->
<template>
  <!-- ---- 触发器与面板 ---- -->
  <div class="ots" :class="{ open }">
    <button type="button" class="ots-trigger" @click="toggle">
      <span>{{ selLabel }}</span>
      <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2"><path d="m6 9 6 6 6-6"/></svg>
    </button>
    <div class="ots-panel" @click.stop>
      <div class="ots-search">
        <input v-model="kw" placeholder="搜索机构名称 / 简称 / 编码" @keydown.enter="applyKw" />
        <span class="ots-btn" @click="applyKw">
          <svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" stroke-width="2.4"><circle cx="11" cy="11" r="7"/><path d="m21 21-4-4"/></svg>搜索
        </span>
        <span class="ots-btn dim" @click="resetKw">
          <svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/></svg>重置
        </span>
      </div>
      <div class="ots-tree">
        <div v-for="n in visible" :key="n.code" :class="['ot-node', { sel: n.code === modelValue }]"
             :style="{ paddingLeft: (depth(n) * 16 + 8) + 'px' }" @click="pick(n)">
          <span class="ot-caret" :class="{ leaf: isLeaf(n) }" @click.stop="toggleExpand(n)">
            <svg v-if="!isLeaf(n)" viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" stroke-width="2.4">
              <path :d="expanded.has(n.code) ? 'm6 15 6-6 6 6' : 'm9 6 6 6-6 6'"/></svg>
          </span>
          <span class="ot-name">{{ n.name }}</span>
          <em class="ot-code">{{ n.code }}</em>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'
import { MDM_ORG, ORG_INDEX, type OrgNode } from '@/mock/orgs'

// ---- 面板状态 ----
const props = defineProps({ modelValue: { type: String, default: '' } })
const emit = defineEmits(['update:modelValue'])
const open = ref(false)
const kw = ref('')
const appliedKw = ref('')
const expanded = ref(new Set<string>([MDM_ORG.code]))
// ---- /面板状态 ----

// ---- 机构索引 ----
// 机构树是静态数据，只在初始化时遍历一次，把节点层级摊平成 Map 供渲染时 O(1) 取缩进
function collect(ns: OrgNode[], d: number, map: Map<OrgNode, number>) {
  ns.forEach(n => { map.set(n, d); if (n.children) collect(n.children, d + 1, map) })
}
const depthMap = new Map<OrgNode, number>()
collect([MDM_ORG], 0, depthMap)
function depth(n: OrgNode) { return depthMap.get(n) || 0 }
function isLeaf(n: OrgNode) { return !n.children || n.children.length === 0 }
// ---- /机构索引 ----

// ---- 可见节点 ----
const visible = computed(() => {
  const k = appliedKw.value.trim()
  if (!k) { expandAll(); return collectVisible([MDM_ORG]) }
  return searchNodes([MDM_ORG], k)
})
function collectVisible(ns: OrgNode[]): OrgNode[] {
  const out: OrgNode[] = []
  ns.forEach(n => {
    out.push(n)
    if (n.children && expanded.value.has(n.code)) out.push(...collectVisible(n.children))
  })
  return out
}
function searchNodes(ns: OrgNode[], k: string): OrgNode[] {
  const out: OrgNode[] = []
  ns.forEach(n => {
    if (n.name.includes(k) || (n.abbr || '').includes(k) || n.code.includes(k)) out.push(n)
    if (n.children) out.push(...searchNodes(n.children, k))
  })
  return out
}
// 搜索态需要命中子孙节点，故清空搜索时同步展开全部层级，保证命中的深层节点不被折叠隐藏
function expandAll() { const s = new Set<string>(); (function walk(ns: OrgNode[]) { ns.forEach(n => { s.add(n.code); if (n.children) walk(n.children) }) })([MDM_ORG]); expanded.value = s }
// ---- /可见节点 ----

// ---- 交互方法 ----
function toggleExpand(n: OrgNode) { expanded.value.has(n.code) ? expanded.value.delete(n.code) : expanded.value.add(n.code) }
function toggle() { open.value = !open.value }
function pick(n: OrgNode) { emit('update:modelValue', n.code); open.value = false }
function applyKw() { appliedKw.value = kw.value }
function resetKw() { kw.value = ''; appliedKw.value = '' }
const selLabel = computed(() => ORG_INDEX[props.modelValue]?.name || '请选择机构')
// ---- /交互方法 ----
</script>

<style scoped>
/* ---- 选择器样式 ---- */
.ots { position: relative; }
.ots-trigger { width: 100%; height: 32px; border: 1px solid var(--line); border-radius: var(--r-md);
  background: #fff; display: flex; align-items: center; justify-content: space-between; padding: 0 10px; font-size: 13px; color: var(--t1); cursor: pointer; }
.ots-panel { display: none; position: absolute; top: 36px; left: 0; right: 0; z-index: 30; background: #fff;
  border: 1px solid var(--line); border-radius: var(--r-lg); box-shadow: var(--shadow-lg); padding: 6px; }
.ots.open .ots-panel { display: block; }
.ots-search { display: flex; gap: 6px; margin-bottom: 6px; }
.ots-search input { flex: 1; min-width: 0; height: 30px; border: 1px solid var(--line); border-radius: var(--r-sm); padding: 0 8px; font-size: 12px; }
.ots-btn { flex: none; display: inline-flex; align-items: center; gap: 4px; height: 30px; padding: 0 10px;
  border-radius: var(--r-sm); background: var(--brand); color: #fff; font-size: 12px; cursor: pointer; }
.ots-btn.dim { background: #fff; color: var(--t2); border: 1px solid var(--line); }
.ots-tree { max-height: 240px; overflow-y: auto; }
.ot-node { display: flex; align-items: center; gap: 6px; height: 30px; padding-right: 8px; cursor: pointer; border-radius: var(--r-sm); }
.ot-node:hover { background: var(--subtle); }
.ot-node.sel { background: var(--brand-bg); color: var(--brand-active); font-weight: 600; }
.ot-caret { width: 16px; display: inline-flex; align-items: center; justify-content: center; color: var(--t3); }
.ot-name { flex: 1; min-width: 0; font-size: 12.5px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.ot-code { flex-shrink: 0; font-style: normal; font-size: 10.5px; color: var(--t4); margin-left: auto; }
</style>
