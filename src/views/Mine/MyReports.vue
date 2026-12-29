<!--
  MyReports.vue — 我的报送列表
  职责：展示本人报送成果，提供详情/复制/撤回及状态置灰说明
  依赖：KpiCards（指标卡）/ NDataTable（表格）/ useContentStore（内容仓库）/ useMessage（轻提示）/ useDialog（确认框）/ useRouter（路由）/ formatResourceCat（资源类型展示名）
-->
<template>
  <div class="mine-page">
    <!-- ---- 页头 ---- -->
    <h1 class="mp-title">我的报送</h1>
    <KpiCards :items="kpis" />
    <!-- ---- 筛选工具 ---- -->
    <div class="mp-panel">
      <div class="mp-tabs">
        <button v-for="t in tabs" :key="t" :class="{ on: tab === t }" @click="tab = t">{{ t }}</button>
        <div class="mp-actions"><button class="filter-search" @click="$router.push('/mine/report-form')">＋ 成果填报</button></div>
      </div>
      <div class="filters">
        <span class="filter-field"><span>状态</span>
          <select v-model="fState"><option value="">全部状态</option><option v-for="s in states" :key="s" :value="s">{{ s }}</option></select></span>
        <span class="filter-field"><span>关键词</span><input v-model="fKw" placeholder="成果名称 / 编号" @keydown.enter="apply" /></span>
        <button class="filter-search" @click="apply">
          <svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" stroke-width="2.4"><circle cx="11" cy="11" r="7"/><path d="m21 21-4-4"/></svg>搜索
        </button>
        <button class="filter-reset" @click="reset">
          <svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/></svg>重置
        </button>
      </div>
      <!-- ---- 报送列表 ---- -->
      <n-data-table :columns="cols" :data="rows" :pagination="{ pageSize: 8 }" size="small" :row-key="(r: ReportItem) => r.id" />
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, ref, h } from 'vue'
import { useRouter } from 'vue-router'
import { NDataTable, NTooltip, useDialog, useMessage } from 'naive-ui'
import type { DataTableColumns } from 'naive-ui'
import { useContentStore } from '@/stores/content'
import KpiCards from '@/components/KpiCards.vue'
import type { ReportItem } from '@/mock/data'
import { formatResourceCat } from '@/mock/taxonomy'

// ---- 状态 ----
const router = useRouter()
const msg = useMessage()
const dialog = useDialog()
const content = useContentStore()
const tab = ref('报送记录')
const tabs = ['报送记录']
const fState = ref('')
const fKw = ref('')
const states = ['待处理', '提交中', '待审核', '已发布', '未通过', '异常', '已下架', '已撤回']
// ---- /状态 ----

// ---- 计算属性 ----
const kpis = computed(() => [
  { l: '累计报送', v: content.reports.length, c: 'blue', i: 'chart' },
  { l: '待审核', v: content.reports.filter(r => r.status === '待审核').length, c: 'orange', i: 'clock' },
  { l: '待处理', v: content.reports.filter(r => r.status === '待处理').length, c: 'purple', i: 'chart' },
  { l: '已发布', v: content.reports.filter(r => r.status === '已发布').length, c: 'green', i: 'check' }
])
const rows = computed(() => content.reports.filter(r =>
  (!fState.value || r.status === fState.value) &&
  (!fKw.value || (r.t + r.id).includes(fKw.value))))
// ---- /计算属性 ----

// ---- 表格列 ----
const cols: DataTableColumns<ReportItem> = [
  { title: '成果名称', key: 't', minWidth: 220, render: (r: ReportItem) => h('div', [
      h('b', r.t),
      h('div', { class: 'sub' }, r.id + ' · ' + formatResourceCat(r.cat, r.projectCat)),
      r.status === '待处理' ? h('div', { class: 'sub pending-reason' }, '待处理原因：' + (r.pendingReason || r.reason || '请按审核意见修改')) : null
    ]) },
  { title: '专业', key: 'prof', width: 90 },
  { title: '报送单位', key: 'unit', width: 110 },
  { title: '报送人', key: 'person', width: 80 },
  { title: '时间', key: 'date', width: 100 },
  { title: '状态', key: 'status', width: 100, render: (r: ReportItem) => h('span', { class: 'wk-tag ' + statusCls(r.status) }, r.status) },
  { title: '操作', key: 'op', width: 180, render: (r: ReportItem) => h('div', { class: 'ops' }, [
      renderAction('详情', true, '', () => openDetail(r)),
      renderAction('复制', canCopy(r), copyDisabledReason(r), () => copyReport(r)),
      renderAction('撤回', r.status === '待审核', withdrawDisabledReason(r), () => confirmWithdraw(r), true)
    ]) }
]
function renderAction(label: string, enabled: boolean, disabledReason: string, onClick: () => void, danger = false) {
  const cls = ['op', danger ? 'dan' : '', enabled ? '' : 'is-disabled']
  if (!enabled) {
    return h(NTooltip, { trigger: 'hover', placement: 'top' }, {
      trigger: () => h('span', { class: cls, 'aria-disabled': true }, label),
      default: () => disabledReason
    })
  }
  return h('a', { class: cls, onClick }, label)
}
// ---- /表格列 ----

// ---- 状态判定 ----
// 复制重报只在审核终结且允许返工的状态开放：异常、未通过、已下架可复制成新记录重新报送
function canCopy(r: ReportItem) {
  return ['异常', '未通过', '已下架'].includes(r.status)
}
function copyDisabledReason(r: ReportItem) {
  const reasons: Record<string, string> = {
    待处理: '待处理成果请通过详情进入原记录修改，不能复制',
    提交中: '成果正在提交或转码，完成前不能复制',
    待审核: '成果正在审核，仅异常、未通过或已下架的成果可复制后重新报送',
    已发布: '成果已发布，仅异常、未通过或已下架的成果可复制后重新报送',
    已撤回: '成果已撤回关闭，不能复制'
  }
  return reasons[r.status] || '当前状态不可复制，仅异常、未通过或已下架的成果可复制'
}
function withdrawDisabledReason(r: ReportItem) {
  const reasons: Record<string, string> = {
    待处理: '待处理成果尚未进入审核，不能撤回',
    提交中: '成果正在提交或转码，尚未进入审核，不能撤回',
    已发布: '成果已发布，不能撤回',
    未通过: '审核已结束，不能撤回',
    异常: '成果未进入审核，不能撤回',
    已下架: '成果已下架，不能撤回',
    已撤回: '成果已撤回关闭，不能重复撤回'
  }
  return reasons[r.status] || '当前状态不可撤回，仅待审核成果可撤回'
}
function statusCls(s: string) {
  if (s === '已发布') return 'g'
  if (['未通过', '异常', '已下架'].includes(s)) return 'r'
  if (s === '待处理') return 'o'
  if (s === '已撤回') return 'n'
  return 'b'
}
// ---- /状态判定 ----

// ---- 页面交互 ----
function apply() {}
function reset() { fState.value = ''; fKw.value = '' }
function openDetail(r: ReportItem) {
  router.push({ path: '/mine/report-form', query: { id: r.id } })
}
function copyReport(r: ReportItem) {
  router.push({ path: '/mine/report-form', query: { copy: r.id } })
}
function confirmWithdraw(r: ReportItem) {
  dialog.warning({
    title: '确认撤回审核？',
    content: '撤回后审核终止，成果转为“待处理”。可通过详情进入原记录修改并重新提交。',
    positiveText: '确认撤回',
    negativeText: '取消',
    onPositiveClick: () => withdraw(r)
  })
}
/** 撤回：把待审核成果回退到待处理，同步撤销审核待办并写入流转与日志留痕 */
function withdraw(r: ReportItem) {
  const reason = '报送人已撤回审核，可修改后重新提交'
  r.status = '待处理'
  r.audit = '报送人已撤回 · 待处理'
  r.reason = reason
  r.pendingReason = reason
  const auditIndex = content.audits.findIndex(a => a.id === r.id)
  if (auditIndex >= 0) content.audits.splice(auditIndex, 1)
  const down = content.down.find(d => d.id === r.id)
  if (down) {
    down.status = '待处理'
    down.reason = reason
  }
  content.appendFlow(r.id, '撤回至待处理', '审核撤回，待办终止；报送人可修改原记录并重新提交', r.person)
  const time = new Date().toLocaleString('zh-CN', { hour12: false }).replace(/\//g, '-')
  content.logs.unshift({
    time, who: r.person, role: `基层报送员 · ${r.unit}`, act: '撤回', obj: r.t,
    ip: '10.18.51.39', res: '成功', note: '待审核撤回 → 待处理，原记录可修改后重新提交'
  })
  msg.success('已撤回并转为待处理')
}
// ---- /页面交互 ----
</script>

<style scoped>
/* ---- 状态与修饰 ---- */
.pending-reason { color: #A86400; }
</style>

