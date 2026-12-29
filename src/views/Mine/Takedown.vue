<!--
  Takedown.vue — 内容下架管理
  职责：面向平台管理员展示已发布内容，支持标记待处理、下架、再上架与复制重报
  依赖：KpiCards（指标卡）/ NDataTable（表格）/ NModal（弹窗）/ useContentStore（内容仓库）/ useMessage（轻提示）/ useRouter（路由）/ formatResourceCat（资源类型展示名）
-->
<template>
  <div class="mine-page">
    <!-- ---- 页头 ---- -->
    <h1 class="mp-title">内容下架</h1>
    <KpiCards :items="kpis" />
    <!-- ---- 筛选工具 ---- -->
    <div class="mp-panel">
      <div class="mp-tabs">
        <button v-for="t in tabs" :key="t" :class="{ on: tab === t }" @click="tab = t">{{ t }}</button>
      </div>
      <div class="filters">
        <span class="filter-field"><span>发布状态</span>
          <select v-model="fState"><option value="">全部状态</option><option>已发布</option><option>待处理</option><option>待审核</option><option>未通过</option><option>已下架</option></select></span>
        <span class="filter-field"><span>关键词</span><input v-model="fKw" placeholder="成果名称 / 编号" @keydown.enter="apply" /></span>
        <button class="filter-search" @click="apply">
          <svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" stroke-width="2.4"><circle cx="11" cy="11" r="7"/><path d="m21 21-4-4"/></svg>搜索
        </button>
        <button class="filter-reset" @click="reset">
          <svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/></svg>重置
        </button>
      </div>
      <!-- ---- 内容列表 ---- -->
      <n-data-table :columns="cols" :data="rows" :pagination="{ pageSize: 8 }" size="small" :row-key="(r: DownItem) => r.id" />
    </div>

    <!-- ---- 待处理弹窗 ---- -->
    <n-modal v-model:show="pendingVisible" preset="card" style="width: min(520px, 92vw)" title="标记为待处理">
      <div class="pending-dialog">
        <p>{{ pendingTarget?.t }}</p>
        <label>处理原因<b>*</b></label>
        <textarea v-model="pendingReason" rows="4" placeholder="说明需要报送人补充、修改或核实的内容"></textarea>
      </div>
      <template #footer>
        <div class="dialog-foot">
          <button class="btn-default" @click="pendingVisible = false">取消</button>
          <button class="btn-primary" @click="confirmPending">确认标记</button>
        </div>
      </template>
    </n-modal>
  </div>
</template>

<script setup lang="ts">
import { computed, ref, h } from 'vue'
import { useRouter } from 'vue-router'
import { NDataTable, NModal, useMessage } from 'naive-ui'
import type { DataTableColumns } from 'naive-ui'
import { useContentStore } from '@/stores/content'
import KpiCards from '@/components/KpiCards.vue'
import type { DownItem } from '@/mock/data'
import { formatResourceCat } from '@/mock/taxonomy'

// ---- 状态 ----
const router = useRouter()
const msg = useMessage()
const content = useContentStore()
const tab = ref('已发布内容')
const tabs = ['已发布内容']
const fState = ref('')
const fKw = ref('')
// ---- /状态 ----

// ---- 计算属性 ----
const kpis = computed(() => [
  { l: '已发布内容', v: content.down.filter(d => d.status === '已发布').length, c: 'blue', i: 'chart' },
  { l: '待处理', v: content.down.filter(d => d.status === '待处理').length, c: 'purple', i: 'chart' },
  { l: '已下架', v: content.down.filter(d => d.status === '已下架').length, c: 'orange', i: 'down' }
])
const rows = computed(() => content.down.filter(d =>
  (!fState.value || d.status === fState.value) &&
  (!fKw.value || (d.t + d.id).includes(fKw.value))))
// ---- /计算属性 ----

// ---- 表格列 ----
const cols: DataTableColumns<DownItem> = [
  { title: '成果名称', key: 't', minWidth: 200, render: (r: DownItem) => h('div', [
      h('b', r.t),
      h('div', { class: 'sub' }, r.id + ' · ' + formatResourceCat(r.cat, r.projectCat)),
      r.status === '待处理' ? h('div', { class: 'sub pending-reason' }, '原因：' + (r.reason || '待报送人处理')) : null
    ]) },
  { title: '报送单位', key: 'unit', width: 110 },
  { title: '审核部室', key: 'dept', width: 110 },
  { title: '发布时间', key: 'date', width: 100 },
  { title: '状态', key: 'status', width: 90, render: (r: DownItem) => h('span', { class: 'wk-tag ' + statusCls(r.status) }, r.status) },
  { title: '操作', key: 'op', width: 245, render: (r: DownItem) => h('div', { class: 'ops' }, actions(r)) }
]
// ---- /表格列 ----

// ---- 状态操作 ----
// 可执行动作由发布状态机决定：已发布可标记待处理或下架，已下架可再上架或复制，未通过仅可复制重报
function actions(r: DownItem) {
  if (r.status === '已发布') return [
    h('a', { class: 'op', onClick: () => openPending(r) }, '标记待处理'),
    h('a', { class: 'op dan', onClick: () => doDown(r) }, '下架')
  ]
  if (r.status === '已下架') return [
    h('a', { class: 'op', onClick: () => republish(r) }, '再上架'),
    h('a', { class: 'op', onClick: () => copyDown(r) }, '复制'),
    h('a', { class: 'op', onClick: () => msg.info('下架原因：' + r.reason) }, '下架原因')
  ]
  if (r.status === '未通过') return [
    h('a', { class: 'op', onClick: () => copyDown(r) }, '复制重报'),
    h('a', { class: 'op', onClick: () => msg.info('审核意见：' + (r.reason || '—')) }, '审核意见')
  ]
  return [h('a', { class: 'op', onClick: () => msg.info(r.status + '原因：' + (r.reason || '—')) }, '处理记录')]
}
function statusCls(status: string) {
  if (status === '已发布') return 'g'
  if (status === '已下架') return 'r'
  if (status === '待处理') return 'o'
  return 'b'
}
function apply() {}
function reset() { fState.value = ''; fKw.value = '' }
function copyDown(r: DownItem) {
  router.push({ path: '/mine/report-form', query: { copy: r.id } })
}
function doDown(r: DownItem) {
  r.status = '已下架'
  r.by = '平台管理员 李工'
  r.time = new Date().toLocaleString()
  r.reason = '内容不适宜公开，已下架'
  content.appendFlow(r.id, '下架', r.reason)
  content.addLog('下架', r.t, r.reason)
  msg.success('已下架，下架原因已留痕')
}
function republish(r: DownItem) {
  r.status = '已发布'
  // 再上架走管理员直通，不重新进入审核队列，原下架原因作为留痕保留
  content.appendFlow(r.id, '再上架', '管理员确认后直接恢复发布，无需重新审核')
  content.addLog('再上架', r.t, '已下架成果直接再上架，原下架原因保留')
  const report = content.reports.find(x => x.id === r.id)
  if (report) {
    report.status = '已发布'
    report.pendingReason = undefined
  }
  msg.success('已再上架，无需重新审核')
}
// ---- /状态操作 ----

// ---- 待处理弹窗 ----
const pendingVisible = ref(false)
const pendingTarget = ref<DownItem | null>(null)
const pendingReason = ref('')
function openPending(r: DownItem) {
  pendingTarget.value = r
  pendingReason.value = ''
  pendingVisible.value = true
}
function confirmPending() {
  if (!pendingTarget.value) return
  if (!pendingReason.value.trim()) return msg.warning('请填写待处理原因')
  const r = pendingTarget.value
  const reason = pendingReason.value.trim()
  r.status = '待处理'
  r.reason = reason
  content.ensureReport(r, '待处理', reason)
  content.appendFlow(r.id, '标记待处理', reason)
  content.addLog('待处理', r.t, reason)
  pendingVisible.value = false
  msg.success('已标记待处理，并同步到报送人的“我的报送”')
}
// ---- /待处理弹窗 ----
</script>

<style scoped>
/* ---- 状态与修饰 ---- */
.pending-reason { color: #A86400; }
/* ---- 待处理弹窗 ---- */
.pending-dialog p { margin: 0 0 14px; font-weight: 600; }
.pending-dialog label { display: flex; flex-direction: column; gap: 7px; font-size: 12px; color: var(--t2); }
.pending-dialog label b { color: var(--danger-text); }
.pending-dialog textarea { width: 100%; resize: vertical; border: 1px solid var(--line); border-radius: 7px; padding: 9px; font: inherit; font-size: 13px; }
.dialog-foot { display: flex; justify-content: flex-end; gap: 9px; }
.btn-primary, .btn-default { padding: 7px 16px; border-radius: 7px; font-size: 12px; cursor: pointer; }
.btn-primary { border: 1px solid var(--brand); background: var(--brand); color: #fff; }
.btn-default { border: 1px solid var(--line); background: #fff; color: var(--t2); }
</style>
