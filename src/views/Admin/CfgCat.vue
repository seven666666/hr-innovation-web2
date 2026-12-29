<!--
  CfgCat.vue — 栏目与专业配置
  职责：维护资源类型、技术创新项目类别、三套专业树与设备类型/常见故障字典项
  依赖：useDictStore（字典仓库）/ PROF_TREES（三套专业树集合）/ PROJECT_CATEGORIES（项目类别常量）/ useMessage（消息提示）
-->
<template>
  <div class="mine-page admin-page">
    <!-- ---- 页头与页签 ---- -->
    <h1 class="mp-title">栏目与专业配置</h1>
    <div class="mp-panel">
      <div class="mp-tabs">
        <button v-for="t in tabs" :key="t" :class="{ on: tab === t }" @click="tab = t">{{ t }}</button>
      </div>
      <!-- ---- 资源类型 ---- -->
      <template v-if="tab === '资源类型'">
        <div class="tbl">
          <div class="tbl-row head"><div>资源类型</div><div>典型附件形式</div><div>平台呈现方式</div><div>操作</div></div>
          <div v-for="(t, i) in types" :key="i" class="tbl-row">
            <div><b>{{ t.n }}</b></div><div>{{ t.a }}</div><div>{{ t.v }}</div>
            <div class="ops"><a class="op" @click="msg.info('编辑资源类型（原型演示）')">编辑</a></div>
          </div>
        </div>
        <div class="project-cat-config">
          <div class="pc-head"><h2>技术创新 · 项目类别</h2><span>仅资源类型为「技术创新」时显示且必填，不参与审核分派</span></div>
          <div class="pc-list">
            <div v-for="(p, i) in projectCats" :key="i" class="pc-row">
              <input v-model="p.name" class="inline-input" @blur="msg.success('已保存：' + p.name)" />
              <a class="op dan" @click="projectCats.splice(i, 1)">删除</a>
            </div>
          </div>
          <button class="btn-ghost pc-add" @click="projectCats.push({ name: '新项目类别' })">＋ 新增项目类别</button>
        </div>
      </template>
      <!-- ---- 专业树 ---- -->
      <template v-else-if="tab === '专业树'">
        <div class="prof-subtabs">
          <button v-for="g in profGroups" :key="g.key" :class="{ on: profGroup === g.key }" @click="profGroup = g.key">{{ g.label }}</button>
        </div>
        <div class="tree-tip">{{ activeProfGroup.tip }}</div>
        <div class="prof-list">
          <div v-for="n in profVisible" :key="n.id" class="prof-node"
               :style="{ paddingLeft: (n.d * 22 + 14) + 'px' }">
            <span :class="['prof-caret', { leaf: !n.children }]" @click="toggleProf(n)">
              <svg v-if="n.children" viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" stroke-width="2.4">
                <path :d="profExpanded.has(n.id) ? 'm6 15 6-6 6 6' : 'm9 6 6 6-6 6'"/>
              </svg>
            </span>
            <div class="prof-name" :title="n.label"><b>{{ n.label }}</b><em class="cnt">{{ n.count }} 项</em></div>
            <div class="ops"><a class="op" @click="msg.info('新增子节点（原型演示）')">＋ 子节点</a></div>
          </div>
        </div>
      </template>
      <!-- ---- 字典项 ---- -->
      <template v-else>
        <div class="tbl">
          <div class="tbl-row head"><div>字典项名称</div><div>操作</div></div>
          <div v-for="(d, i) in dictItems" :key="i" class="tbl-row">
            <div><input v-model="d.name" class="inline-input" @blur="msg.success('已保存：' + d.name)" /></div>
            <div class="ops"><a class="op dan" @click="dictItems.splice(i, 1)">删除</a></div>
          </div>
          <div class="tbl-add"><button class="btn-ghost" @click="dictItems.push({ name: '未命名字典项' })">＋ 新增字典项</button></div>
        </div>
      </template>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { useMessage } from 'naive-ui'
import { useDictStore } from '@/stores/dict'
import { PROF_TREES, type ProfNode, type ProfTreeKey } from '@/mock/proftree'
import { PROJECT_CATEGORIES } from '@/mock/taxonomy'

// ---- 类型与常量 ----
type ProfRow = ProfNode & { d: number }
const msg = useMessage()
const dict = useDictStore()
const tabs = ['资源类型', '专业树', '设备类型', '常见故障类别']
const profGroups: { key: ProfTreeKey; label: string; tip: string }[] = [
  { key: 'general', label: '一般专业', tip: '维护技术创新各项目类别、小改小革、规程措施等一般成果使用的专业分类；是否独立审核统一在「用户与权限 · 部门审核人配置」维护' },
  { key: 'weixiu', label: '维修视频专业', tip: '单独维护「维修技术」栏目左侧的视频专业分类，当前包括变频类、采煤机类' },
  { key: 'forum', label: '论坛专业', tip: '单独维护「专业论坛」栏目左侧的论坛专业分类，与其他专业树互不影响' }
]
// ---- /类型与常量 ----

// ---- 资源类型 ----
const tab = ref('资源类型')
const types = dict.types
const projectCats = ref(PROJECT_CATEGORIES.map(name => ({ name })))
// ---- /资源类型 ----

// ---- 专业树 ----
const profGroup = ref<ProfTreeKey>('general')
const activeProfGroup = computed(() => profGroups.find(g => g.key === profGroup.value)!)
const activeProfTree = computed(() => PROF_TREES[profGroup.value])
const profExpanded = ref(new Set<string>())
// 切换专业分组时重建展开集合，默认展开全部含子节点的层级
watch(profGroup, () => {
  const ids = new Set<string>()
  ;(function initProfTree(ns: ProfNode[]) {
    ns.forEach(n => {
      if (n.children) {
        ids.add(n.id)
        initProfTree(n.children)
      }
    })
  })(activeProfTree.value)
  profExpanded.value = ids
}, { immediate: true })
const profVisible = computed(() => {
  const out: ProfRow[] = []
  ;(function collect(ns: ProfNode[], d: number) {
    ns.forEach(n => {
      out.push({ ...n, d })
      if (n.children && profExpanded.value.has(n.id)) collect(n.children, d + 1)
    })
  })(activeProfTree.value, 0)
  return out
})
function toggleProf(n: ProfRow) {
  if (!n.children) return
  profExpanded.value.has(n.id) ? profExpanded.value.delete(n.id) : profExpanded.value.add(n.id)
}
// ---- /专业树 ----

// ---- 字典项 ----
const dictItems = ref([{ name: '主通风机' }, { name: '提升机' }, { name: '高压开关柜' }, { name: '矿用防爆开关' }])
// ---- /字典项 ----
</script>

<style scoped>
/* ---- 表格行 ---- */
.tbl-row { display: grid; grid-template-columns: 1.4fr 1.2fr 1.2fr 90px; gap: 8px; padding: 10px 14px; border-bottom: 1px solid var(--line2); align-items: center; font-size: 13px; }
.tbl-row.head { font-weight: 600; color: var(--t2); background: var(--subtle); font-size: 12px; }
.cnt { font-style: normal; font-size: 11px; color: var(--t4); margin-left: 6px; }
/* ---- 专业树 ---- */
.prof-subtabs { display: flex; flex-wrap: wrap; gap: 6px; padding: 10px 14px; border-bottom: 1px solid var(--line2); }
.prof-subtabs button { height: 28px; padding: 0 13px; border: 1px solid var(--line); border-radius: var(--r-sm); background: #fff; color: var(--t2); font-size: 12px; cursor: pointer; }
.prof-subtabs button:hover { color: var(--brand); border-color: #91CAFF; }
.prof-subtabs button.on { color: var(--brand-active); background: var(--brand-bg); border-color: #91CAFF; font-weight: 600; }
.tree-tip { padding: 10px 14px; font-size: 12px; line-height: 1.7; color: var(--t2); background: var(--brand-bg); border-bottom: 1px solid var(--line2); }
.prof-node { display: grid; grid-template-columns: 16px minmax(0, 1fr) 90px; gap: 8px; align-items: center; padding-top: 9px; padding-bottom: 9px; padding-right: 14px; border-bottom: 1px solid var(--line2); font-size: 13px; }
.prof-node:hover { background: var(--subtle); }
.prof-caret { width: 16px; height: 24px; display: inline-flex; align-items: center; justify-content: center; color: var(--t3); cursor: pointer; }
.prof-caret.leaf { cursor: default; }
.prof-caret.leaf::before { content: ''; width: 4px; height: 4px; border-radius: 50%; background: var(--line); }
.prof-name { min-width: 0; display: flex; align-items: center; gap: 6px; }
.prof-name b { white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.prof-node .ops { justify-content: flex-end; }
.tbl-add { padding: 10px 14px; }
/* ---- 项目类别 ---- */
.project-cat-config { margin: 16px 14px 14px; border: 1px solid var(--line2); border-radius: 8px; overflow: hidden; }
.pc-head { display: flex; align-items: baseline; gap: 12px; flex-wrap: wrap; padding: 11px 14px; background: var(--subtle); border-bottom: 1px solid var(--line2); }
.pc-head h2 { margin: 0; font-size: 13px; color: var(--t1); }
.pc-head span { font-size: 11.5px; color: var(--t3); }
.pc-list { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 0 18px; padding: 6px 14px; }
.pc-row { display: flex; align-items: center; justify-content: space-between; gap: 10px; min-height: 38px; border-bottom: 1px dashed var(--line2); }
.pc-row:last-child { border-bottom: 0; }
.pc-row .inline-input { flex: 1; }
.pc-add { margin: 8px 14px 12px; }
/* ---- 通用控件 ---- */
.btn-ghost { padding: 5px 12px; border: 1px solid var(--line); border-radius: var(--r-sm); background: #fff; color: var(--t2); cursor: pointer; font-size: 12px; }
.inline-input { min-width: 0; max-width: 100%; border: 1px solid transparent; border-radius: 4px; padding: 4px 6px; font-size: 13px; background: transparent; }
.inline-input:focus { border-color: var(--brand); background: #fff; outline: none; }
</style>
