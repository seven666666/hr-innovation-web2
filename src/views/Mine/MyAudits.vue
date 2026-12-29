<!--
  MyAudits.vue — 我的审核
  职责：呈现本部室待办审核与已审记录，支持预览、结论提交、转办与流转留痕
  依赖：KpiCards（指标卡）/ NDataTable（表格）/ NModal（弹窗）/ useContentStore（内容仓库）/ useMessage（轻提示）/ formatResourceCat（资源类型展示名）/ REPORT_TYPES（资源类型字典）
-->
<template>
  <div class="mine-page">
    <!-- ---- 页头 ---- -->
    <h1 class="mp-title">我的审核</h1>
    <KpiCards :items="kpis" />
    <!-- ---- 筛选工具 ---- -->
    <div class="mp-panel">
      <div class="mp-tabs">
        <button v-for="t in tabs" :key="t" :class="{ on: tab === t }" @click="tab = t">{{ t }}</button>
      </div>
      <div v-if="tab === '待办清单'" class="filters">
        <span class="filter-field"><span>专业分类</span>
          <select v-model="fProf"><option value="">全部专业</option><option v-for="p in profs" :key="p" :value="p">{{ p }}</option></select></span>
        <span class="filter-field"><span>报送单位</span><input v-model="fUnit" placeholder="单位名称" @keydown.enter="apply" /></span>
        <span class="filter-field"><span>资源类型</span>
          <select v-model="fCat"><option value="">全部类型</option><option v-for="c in catOptions" :key="c" :value="c">{{ c }}</option></select></span>
        <button class="filter-search" @click="apply">
          <svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" stroke-width="2.4"><circle cx="11" cy="11" r="7"/><path d="m21 21-4-4"/></svg>搜索
        </button>
        <button class="filter-reset" @click="reset">
          <svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/></svg>重置
        </button>
      </div>
      <!-- ---- 待办列表 ---- -->
      <n-data-table :columns="cols" :data="rows" :pagination="{ pageSize: 8 }" size="small" :row-key="(r: AuditItem | AuditDoneItem) => r.id" />
    </div>

    <!-- ---- 审核弹窗 ---- -->
    <n-modal v-model:show="auditVisible" preset="card" class="audit-modal" style="width: min(1120px, 95vw)" :title="previewOnly ? '成果预览' : '审核办理'">
      <div v-if="current" class="audit-dialog">
        <div class="ad-title">
          <div>
            <h2>{{ current.t }}</h2>
            <p>{{ current.id }} · {{ formatResourceCat(current.cat, current.projectCat) }} · {{ current.path }}</p>
          </div>
          <span class="wk-tag b">{{ current.status }}</span>
        </div>
        <div class="ad-scroll">
          <div class="ad-meta">
            <span><b>报送单位</b>{{ current.unit }}</span>
            <span><b>完成人</b>{{ current.person || currentReport?.person || '—' }}</span>
            <span><b>提交时间</b>{{ current.date }}</span>
            <span><b>审核部室</b>{{ current.auditDept || currentReport?.auditDept || '—' }}</span>
            <span><b>可处理审核人</b>{{ (current.auditReviewers || currentReport?.auditReviewers || []).join('、') || '部室审核人' }}</span>
            <span><b>应用地点</b>{{ currentReport?.place || '—' }}</span>
          </div>
          <div class="ad-columns">
            <div class="ad-content">
              <h3>成果正文</h3>
              <section><b>背景与问题</b><p>{{ currentReport?.bg || '暂无补充正文' }}</p></section>
              <section><b>做法与创新点</b><p>{{ currentReport?.method || '暂无补充正文' }}</p></section>
              <section><b>实施效果</b><p>{{ currentReport?.effect || '暂无补充正文' }}</p></section>
              <section><b>适用条件</b><p>{{ currentReport?.cond || '—' }}</p></section>
              <template v-if="current.cat === VIDEO_CAT">
                <h3>视频信息</h3>
                <div class="ad-meta video-meta">
                  <span><b>视频时长</b>{{ currentReport?.videoDuration || '—' }}</span>
                  <span><b>讲解人</b>{{ currentReport?.speaker || '—' }}</span>
                  <span><b>设备</b>{{ [currentReport?.deviceName, currentReport?.deviceModel].filter(Boolean).join(' / ') || '—' }}</span>
                  <span><b>所属系统</b>{{ currentReport?.deviceSystem || '—' }}</span>
                  <span><b>故障现象</b>{{ currentReport?.fault || '—' }}</span>
                </div>
              </template>
            </div>
            <aside class="ad-files">
              <h3>全部附件（{{ attachments.length }}）</h3>
              <div v-for="(a, i) in attachments" :key="a.name + i" class="ad-file">
                <b>{{ a.name }}</b>
                <span>用途备注：{{ a.remark || '—' }}</span>
                <em>{{ a.size || '已有文件' }} · {{ a.status === 'done' || !a.status ? '可预览' : a.status }}</em>
              </div>
              <div v-if="!attachments.length" class="ad-empty">暂无附件</div>
            </aside>
          </div>
        </div>

        <div v-if="!previewOnly" class="ad-handle">
          <template v-if="!transferMode">
            <div class="ad-conclusion">
              <label><input type="radio" value="同意发布" v-model="conclusion" /> 同意发布</label>
              <label><input type="radio" value="不同意发布" v-model="conclusion" /> 不同意发布</label>
            </div>
            <div class="ad-opinion">
              <select v-model="opinionTemplate" @change="applyTemplate">
                <option value="">选择常用意见模板</option>
                <option v-for="t in opinionTemplates" :key="t" :value="t">{{ t }}</option>
              </select>
              <textarea v-model="opinion" rows="3" :placeholder="conclusion === '不同意发布' ? '请填写不同意原因（必填）' : '审核意见（选填）'"></textarea>
            </div>
          </template>
          <div v-else class="ad-transfer">
            <label>接收部室
              <select v-model="targetDept"><option value="">请选择接收部室</option><option v-for="d in depts" :key="d" :value="d">{{ d }}</option></select>
            </label>
            <label class="transfer-reason">转办理由
              <textarea v-model="transferReason" rows="2" placeholder="请说明转办原因及需协同审核的内容"></textarea>
            </label>
          </div>
        </div>
      </div>
      <template #footer>
        <div class="ad-footer">
          <button class="btn-default" @click="closeAudit">关闭</button>
          <template v-if="!previewOnly">
            <button v-if="!transferMode" class="btn-transfer" @click="transferMode = true">转办</button>
            <template v-else>
              <button class="btn-default" @click="transferMode = false">返回审核</button>
              <button class="btn-transfer" @click="submitTransfer">确认转办</button>
            </template>
            <button v-if="!transferMode" class="btn-primary" @click="submitAudit">提交审核结论</button>
          </template>
        </div>
      </template>
    </n-modal>

    <!-- ---- 流转记录 ---- -->
    <n-modal v-model:show="flowVisible" preset="card" style="width: min(720px, 92vw)" title="成果流转记录">
      <div v-if="flowId" class="flow-panel">
        <h3>{{ flowTitle }}</h3>
        <div v-for="(f, i) in flowEntries(flowId)" :key="i" class="flow-item">
          <i></i>
          <div><b>{{ f.action }}</b><span>{{ f.time }} · {{ f.actor }}</span><p>{{ f.detail }}</p></div>
        </div>
      </div>
    </n-modal>
  </div>
</template>

<script setup lang="ts">
import { computed, h, ref } from 'vue'
import { NDataTable, NModal, useMessage } from 'naive-ui'
import type { DataTableColumns } from 'naive-ui'
import { useContentStore } from '@/stores/content'
import KpiCards from '@/components/KpiCards.vue'
import type { AuditDoneItem, AuditItem, FlowEntry, ReportAttachment } from '@/mock/data'
import { REPORT_TYPES, formatResourceCat } from '@/mock/taxonomy'

// ---- 状态 ----
const VIDEO_CAT = '维修技术（维修讲解视频）'
const msg = useMessage()
const content = useContentStore()
const tab = ref('待办清单')
const tabs = ['待办清单', '审核记录']
const fProf = ref('')
const fUnit = ref('')
const fCat = ref('')
const profs = ['一通三防', '地测', '生产技术']
const catOptions = REPORT_TYPES
// ---- /状态 ----

// ---- 计算属性 ----
const kpis = computed(() => [
  { l: '待办申请', v: content.audits.length, c: 'orange', i: 'clock' },
  { l: '今日已审', v: 5, c: 'green', i: 'check' },
  { l: '平均审核时长', v: '1.8 天', c: 'blue', i: 'chart' },
  { l: '本月同意率', v: '86%', c: 'purple', i: 'chart' }
])
const rows = computed(() => {
  if (tab.value === '审核记录') return content.auditsDone
  return content.audits.filter(a =>
    (!fProf.value || a.path.includes(fProf.value)) &&
    (!fUnit.value || a.unit.includes(fUnit.value)) &&
    (!fCat.value || a.cat === fCat.value))
})
const cols = computed<DataTableColumns<AuditItem | AuditDoneItem>>(() => tab.value === '审核记录' ? [
  { title: '成果名称', key: 't', minWidth: 160, render: (r: AuditDoneItem) => hName(r) },
  { title: '完整专业路径', key: 'path', minWidth: 140 },
  { title: '报送单位', key: 'unit', width: 110 },
  { title: '审核结论', key: 'result', width: 100, render: (r: AuditDoneItem) => tag(r.result, r.result === '同意发布' ? 'g' : 'r') },
  { title: '审核人', key: 'by', width: 150 },
  { title: '审核意见', key: 'opinion', minWidth: 180 },
  { title: '操作', key: 'op', width: 90, render: (r: AuditDoneItem) => h('a', { class: 'op', onClick: () => openFlow(r) }, '流转记录') }
] : [
  { title: '成果名称', key: 't', minWidth: 160, render: (r: AuditItem) => hName(r, true) },
  { title: '完整专业路径', key: 'path', minWidth: 140 },
  { title: '报送单位 / 完成人', key: 'unit', minWidth: 110, render: (r: AuditItem) => `${r.unit} / ${r.person}` },
  { title: '资源类型', key: 'cat', width: 150, render: (r: AuditItem) => formatResourceCat(r.cat, r.projectCat) },
  { title: '提交时间', key: 'date', width: 100 },
  // 审核部室以待办记录为准，早期待办未落部室字段时继承原报送记录的分派部室
  { title: '审核部室', key: 'auditDept', width: 120, render: (r: AuditItem) => r.auditDept || currentReportFor(r)?.auditDept || '—' },
  { title: '状态', key: 'status', width: 80, render: () => tag('待审核', 'b') },
  { title: '操作', key: 'op', width: 170, render: (r: AuditItem) => h('div', { class: 'ops' }, [
      h('a', { class: 'op', onClick: () => openAudit(r, true) }, '预览'),
      h('a', { class: 'op', onClick: () => openAudit(r, false) }, '审核'),
      h('a', { class: 'op', onClick: () => openFlow(r) }, '流转')
    ]) }
])
// ---- /计算属性 ----

// ---- 筛选与渲染 ----
function hName(r: AuditItem | AuditDoneItem, withId = false) {
  return h('div', [h('b', r.t), h('div', { class: 'sub' }, withId ? r.id : formatResourceCat(r.cat, r.projectCat))])
}
function tag(text: string, cls: string) { return h('span', { class: 'wk-tag ' + cls }, text) }
function apply() {}
function reset() { fProf.value = ''; fUnit.value = ''; fCat.value = '' }
// ---- /筛选与渲染 ----

// ---- 审核弹窗 ----
const auditVisible = ref(false)
const previewOnly = ref(false)
const current = ref<AuditItem | null>(null)
const currentReport = computed(() => current.value ? currentReportFor(current.value) : null)
function currentReportFor(r: AuditItem) {
  return content.reports.find(x => x.id === r.id) || null
}
// 部室与审核人按「待办记录 → 原报送记录 → 兜底文案」继承，历史数据缺字段时仍能给出处理人
function auditHandler(r: AuditItem) {
  const report = currentReportFor(r)
  const dept = r.auditDept || report?.auditDept || '审核部室'
  const reviewers = r.auditReviewers?.length ? r.auditReviewers : report?.auditReviewers || []
  const name = reviewers[0] || '审核人'
  return { dept, name, by: `${dept} ${name}` }
}
const conclusion = ref('同意发布')
const opinion = ref('')
const opinionTemplate = ref('')
const transferMode = ref(false)
const targetDept = ref('')
const transferReason = ref('')
const depts = ['通风防突部', '生产技术部', '安全监管部', '机电运输部', '地质测量部', '技术中心']
const opinionTemplates = ['资料齐全，内容符合公开展示要求，同意发布。', '内容不适宜公开，请调整敏感信息后重新报送。', '资料不全，请补充成果说明、应用效果及相关证明材料。', '附件无法正常打开或视频不清晰，请检查后重新上传。']
// 附件优先取原报送记录的结构化明细，待办仅存「名称 / 名称」串时按分隔符还原为只读条目
const attachments = computed<ReportAttachment[]>(() => {
  if (currentReport.value?.attach?.length) return currentReport.value.attach
  const text = current.value?.attach
  return text ? text.split(' / ').map(name => ({ name, remark: '' })) : []
})
function openAudit(r: AuditItem, preview: boolean) {
  current.value = r
  previewOnly.value = preview
  conclusion.value = '同意发布'
  opinion.value = ''
  opinionTemplate.value = ''
  transferMode.value = false
  targetDept.value = ''
  transferReason.value = ''
  auditVisible.value = true
}
function closeAudit() { auditVisible.value = false }
function applyTemplate() { if (opinionTemplate.value) opinion.value = opinionTemplate.value }
function submitAudit() {
  if (!current.value) return
  // 不同意发布必须写明原因，作为退回报送人修改的依据；同意发布时意见可留空
  if (conclusion.value === '不同意发布' && !opinion.value.trim()) return msg.warning('不同意发布时必须填写审核意见')
  const r = current.value
  const handler = auditHandler(r)
  const approved = conclusion.value === '同意发布'
  const report = currentReportFor(r)
  if (report) {
    report.status = approved ? '已发布' : '未通过'
    report.audit = `${conclusion.value} · ${handler.by}`
    report.reason = opinion.value
    report.pendingReason = undefined
  }
  const down = content.down.find(x => x.id === r.id)
  if (down) {
    down.status = approved ? '已发布' : '未通过'
    if (!approved) down.reason = opinion.value
  }
  const oldDone = content.auditsDone.findIndex(x => x.id === r.id)
  if (oldDone >= 0) content.auditsDone.splice(oldDone, 1)
  content.auditsDone.unshift({
    id: r.id, t: r.t, cat: r.cat, projectCat: r.projectCat, path: r.path,
    unit: r.unit, date: new Date().toISOString().slice(0, 10), result: conclusion.value,
    opinion: opinion.value || (approved ? '同意发布' : ''), by: handler.by
  })
  const at = content.audits.findIndex(x => x.id === r.id)
  if (at >= 0) content.audits.splice(at, 1)
  content.appendFlow(r.id, conclusion.value, `${handler.dept}；${opinion.value || '审核通过，同意发布'}`, handler.name)
  content.addLog('审核', r.t, `${handler.dept} · ${conclusion.value} · ${opinion.value || '意见未填写'}`, handler.name, `机关部室审核人 · ${handler.dept}`)
  auditVisible.value = false
  msg.success(approved ? '已同意发布，审核记录已留痕' : '已不同意发布，审核意见已留痕')
}
function submitTransfer() {
  if (!targetDept.value) return msg.warning('请选择接收部室')
  if (!transferReason.value.trim()) return msg.warning('请填写转办理由')
  if (!current.value) return
  const r = current.value
  const handler = auditHandler(r)
  // 转办后本部室待办出队，处理权移交接收部室，流转记录保留原部室与接收部室
  const detail = `${handler.dept} → ${targetDept.value}；理由：${transferReason.value}`
  content.appendFlow(r.id, '审核转办', detail, handler.name)
  content.addLog('审核转办', r.t, detail, handler.name, `机关部室审核人 · ${handler.dept}`)
  const report = content.reports.find(x => x.id === r.id)
  if (report) report.audit = `已转办至${targetDept.value}`
  const at = content.audits.findIndex(x => x.id === r.id)
  if (at >= 0) content.audits.splice(at, 1)
  auditVisible.value = false
  msg.success(`已转办至${targetDept.value}`)
}
// ---- /审核弹窗 ----

// ---- 流转记录 ----
const flowVisible = ref(false)
const flowId = ref('')
const flowTitle = ref('')
function openFlow(r: AuditItem | AuditDoneItem) {
  flowId.value = r.id
  flowTitle.value = r.t
  flowVisible.value = true
}
function flowEntries(id: string): FlowEntry[] {
  const entries: FlowEntry[] = []
  const report = content.reports.find(r => r.id === id)
  const audit = content.audits.find(a => a.id === id)
  const base = report || audit
  if (base) {
    entries.push({
      time: `${base.date} 09:00`, actor: report?.person || base.unit,
      action: '提交审核', detail: `报送至${base.path || '审核部室'}`
    })
  }
  const done = content.auditsDone.find(a => a.id === id)
  if (done) entries.push({ time: `${done.date} 16:30`, actor: done.by, action: done.result, detail: done.opinion || '审核完成' })
  if (report?.status === '已撤回') entries.push({ time: report.date, actor: report.person, action: '撤回关闭', detail: report.reason || '成果已关闭' })
  return [...entries, ...(content.flows[id] || [])]
}
// ---- /流转记录 ----
</script>

<style scoped lang="scss">
/* ---- 弹窗骨架 ---- */
.audit-dialog { font-size: 12px; }
.ad-title { display: flex; align-items: flex-start; justify-content: space-between; gap: 12px; padding-bottom: 10px; border-bottom: 1px solid var(--line2); }
.ad-title h2 { font-size: 17px; margin: 0 0 5px; }
.ad-title p { color: var(--t3); margin: 0; }
.ad-scroll { max-height: 56vh; overflow: auto; padding-right: 4px; }
.ad-meta { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 8px 14px; padding: 11px 0; }
.ad-meta span { display: flex; flex-direction: column; gap: 3px; color: var(--t2); }
.ad-meta b { color: var(--t4); font-size: 10.5px; font-weight: 400; }
.ad-columns { display: grid; grid-template-columns: minmax(0, 1.45fr) minmax(260px, .75fr); gap: 14px; align-items: start; }
/* ---- 正文与附件 ---- */
.ad-content, .ad-files { border: 1px solid var(--line2); border-radius: 8px; padding: 12px; }
.ad-content h3, .ad-files h3 { font-size: 13px; margin: 0 0 10px; }
.ad-content section { margin-bottom: 10px; }
.ad-content section b { color: var(--t2); }
.ad-content section p { margin: 4px 0 0; padding: 8px 10px; background: var(--subtle); border-radius: 6px; line-height: 1.7; color: var(--t2); }
.video-meta { grid-template-columns: repeat(2, minmax(0, 1fr)); }
.ad-file { display: flex; flex-direction: column; gap: 3px; padding: 8px 0; border-top: 1px dashed var(--line2); }
.ad-file:first-of-type { border-top: 0; }
.ad-file b { color: var(--brand-deep); overflow-wrap: anywhere; }
.ad-file span { color: var(--t2); }
.ad-file em { font-style: normal; color: var(--t4); font-size: 10.5px; }
.ad-empty { color: var(--t4); padding: 16px 0; text-align: center; }
/* ---- 审核办理 ---- */
.ad-handle { margin-top: 12px; padding-top: 12px; border-top: 1px solid var(--line2); }
.ad-conclusion { display: flex; gap: 20px; margin-bottom: 9px; }
.ad-conclusion label { display: flex; align-items: center; gap: 6px; font-weight: 600; }
.ad-opinion { display: flex; flex-direction: column; gap: 7px; }
.ad-opinion select, .ad-opinion textarea, .ad-transfer select, .ad-transfer textarea { width: 100%; border: 1px solid var(--line); border-radius: 7px; padding: 7px 9px; font: inherit; font-size: 12px; }
.ad-opinion textarea, .ad-transfer textarea { resize: vertical; }
.ad-transfer { display: grid; grid-template-columns: 220px minmax(0, 1fr); gap: 12px; }
.ad-transfer label { display: flex; flex-direction: column; gap: 5px; color: var(--t2); }
.ad-footer { display: flex; justify-content: flex-end; gap: 9px; }
.btn-primary, .btn-default, .btn-transfer { padding: 7px 15px; border-radius: 7px; font-size: 12px; cursor: pointer; }
.btn-primary { border: 1px solid var(--brand); background: var(--brand); color: #fff; }
.btn-default { border: 1px solid var(--line); background: #fff; color: var(--t2); }
.btn-transfer { border: 1px solid #E8B35C; background: #FFF7E6; color: #9A6200; }
/* ---- 流转记录 ---- */
.flow-panel h3 { font-size: 14px; margin: 0 0 16px; }
.flow-item { position: relative; display: grid; grid-template-columns: 14px minmax(0, 1fr); gap: 9px; padding-bottom: 17px; }
.flow-item::before { content: ''; position: absolute; left: 4px; top: 10px; bottom: -2px; width: 1px; background: var(--line2); }
.flow-item:last-child::before { display: none; }
.flow-item i { width: 9px; height: 9px; margin-top: 4px; border-radius: 50%; background: var(--brand); z-index: 1; }
.flow-item b { font-size: 13px; }
.flow-item span { display: block; color: var(--t4); font-size: 11px; margin: 3px 0; }
.flow-item p { color: var(--t2); line-height: 1.6; margin: 0; }
/* ---- 响应式 ---- */
@include phone {
  .ad-meta, .ad-columns, .ad-transfer { grid-template-columns: minmax(0, 1fr); }
  .ad-footer { flex-wrap: wrap; }
}
</style>
