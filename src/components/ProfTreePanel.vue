<template>
  <div class="prof-panel">
    <div class="prof-search">
      <input v-model="kw" placeholder="搜索专业分类" @keydown.enter="applyKw" />
      <span class="ts-reset" title="重置" @click="resetKw">
        <svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/></svg>
      </span>
    </div>
    <div class="prof-tree">
      <div v-for="n in visible" :key="n.id" :class="['pt-node', { on: n.id === sel }]"
           :style="{ paddingLeft: (depthOf(n) * 14 + 8) + 'px' }" @click="$emit('select', n.id)">
        <span class="pt-caret" :class="{ leaf: !n.children }" @click.stop="toggle(n)">
          <svg v-if="n.children" viewBox="0 0 24 24" width="11" height="11" fill="none" stroke="currentColor" stroke-width="2.4">
            <path :d="expanded.has(n.id) ? 'm6 15 6-6 6 6' : 'm9 6 6 6-6 6'"/></svg>
        </span>
        <span class="pt-name">{{ n.label }}</span>
        <em v-if="n.count" class="pt-count">{{ n.count }}</em>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, ref, watch, type PropType } from 'vue'
import { PROF_TREE, type ProfNode } from '@/mock/proftree'

const props = defineProps({
  sel: { type: String, default: '' },
  tree: { type: Array as PropType<ProfNode[]>, default: () => PROF_TREE }
})
defineEmits(['select'])
const kw = ref('')
const applied = ref('')
const expanded = ref(new Set<string>())

watch(() => props.tree, tree => {
  kw.value = ''
  applied.value = ''
  const ids = new Set<string>()
  ;(function collect(ns: ProfNode[]) {
    ns.forEach(n => {
      if (n.children) {
        ids.add(n.id)
        collect(n.children)
      }
    })
  })(tree)
  expanded.value = ids
}, { immediate: true })

const depthMap = computed(() => {
  const map = new Map<string, number>()
  ;(function walk(ns: ProfNode[], d: number) {
    ns.forEach(n => {
      map.set(n.id, d)
      if (n.children) walk(n.children, d + 1)
    })
  })(props.tree, 0)
  return map
})
function depthOf(n: ProfNode) { return depthMap.value.get(n.id) || 0 }
function toggle(n: ProfNode) { expanded.value.has(n.id) ? expanded.value.delete(n.id) : expanded.value.add(n.id) }

const visible = computed(() => {
  const k = applied.value.trim()
  if (!k) {
    const out: ProfNode[] = []
    ;(function cv(ns: ProfNode[]) { ns.forEach(n => { out.push(n); if (n.children && expanded.value.has(n.id)) cv(n.children) }) })(props.tree)
    return out
  }
  const out: ProfNode[] = []
  ;(function sv(ns: ProfNode[]) { ns.forEach(n => { if (n.label.includes(k)) out.push(n); if (n.children) sv(n.children) }) })(props.tree)
  return out
})
function applyKw() { applied.value = kw.value }
function resetKw() { kw.value = ''; applied.value = '' }
</script>

<style scoped>
.prof-panel { border: 1px solid var(--line); border-radius: var(--r-lg); background: #fff; padding: 8px; }
.prof-search { display: flex; gap: 6px; margin-bottom: 8px; }
.prof-search input { flex: 1; height: 30px; border: 1px solid var(--line); border-radius: var(--r-sm); padding: 0 8px; font-size: 12px; }
.ts-reset { width: 30px; height: 30px; flex: none; display: flex; align-items: center; justify-content: center;
  border: 1px solid var(--line); border-radius: var(--r-sm); color: var(--t3); cursor: pointer; }
.ts-reset:hover { color: var(--brand); border-color: #BBD8F7; }
.prof-tree { max-height: 480px; overflow-y: auto; }
.pt-node { display: flex; align-items: center; gap: 6px; height: 30px; padding-right: 8px; border-radius: var(--r-sm); cursor: pointer; }
.pt-node:hover { background: var(--subtle); }
.pt-node.on { background: var(--brand-bg); color: var(--brand-active); font-weight: 600; box-shadow: inset 3px 0 0 var(--brand); }
.pt-caret { width: 14px; display: inline-flex; align-items: center; justify-content: center; color: var(--t3); }
.pt-name { font-size: 12.5px; }
.pt-count { font-style: normal; font-size: 10.5px; color: var(--t4); margin-left: auto; }
</style>
