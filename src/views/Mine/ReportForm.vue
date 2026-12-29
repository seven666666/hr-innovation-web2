<!--
  ReportForm.vue — 成果填报与详情
  职责：承载成果新增、待处理修改、复制重报与只读详情，含资源类型联动、审核分派预览与附件上传
  依赖：OrgTreeSelect（组织选择器）/ NModal（弹窗）/ NSelect（下拉）/ NRadioGroup（单选组）/ NTooltip（提示）/ useContentStore（内容仓库）/ useAuditStore（审核配置仓库）/ useMessage（轻提示）/ profTreeForCat（专业树）/ ORG_INDEX（组织编码索引）/ taxonomy（资源类型与项目类别字典）
-->
<template>
  <div class="mine-page report-form" :class="{ 'is-readonly': readonly }">
    <!-- ---- 页头与提示 ---- -->
    <div class="rf-head">
      <button class="rf-back" @click="$router.push('/mine/reports')">‹ 返回</button>
      <h1>{{ pageTitle }}</h1>
      <span class="rf-sub">{{ pageSub }}</span>
    </div>
    <div v-if="editing && editing.status === '待处理'" class="rf-pending">
      <b>待处理：{{ editing.pendingReason || editing.reason || '请根据审核或管理意见完善后重新提交' }}</b>
      <span>修改前可随时保存草稿，保存后仍为“待处理”。</span>
    </div>
    <div v-if="readonly" class="rf-readonly-tip">当前状态为“{{ editing?.status }}”，仅可查看，表单已整体置灰。</div>
    <div v-if="!readonly" class="rf-tipbar">
      <span>填写前可下载模板与录制规范，减少返工</span>
      <button class="btn-ghost" @click="msg.success('成果说明模板已开始下载（原型演示）')">成果说明模板下载</button>
      <button class="btn-ghost" @click="msg.success('视频录制规范已开始下载（原型演示）')">视频录制要求下载</button>
    </div>
    <fieldset :disabled="readonly" class="rf-fieldset">
      <!-- ---- 基本信息 ---- -->
      <div class="rf-card">
        <h2>基本信息</h2>
        <div class="rf-grid">
          <div class="rf-field span4"><label>成果名称 <b class="req">*</b></label><input v-model="form.name" maxlength="50" placeholder="简明反映改了什么、解决了什么问题" /></div>
          <div class="rf-field"><label class="rf-label">资源类型 <b class="req">*</b>
            <n-tooltip trigger="hover">
              <template #trigger><span class="rf-help">?</span></template>
              资源类型仅支持单选，每项成果只能归属一个资源类型
            </n-tooltip>
          </label>
            <n-select v-model:value="form.cat" :options="typeOpts" placeholder="选择资源类型" size="small" /></div>
          <div v-if="form.cat === '技术创新'" class="rf-field"><label>项目类别 <b class="req">*</b></label>
            <n-select v-model:value="form.projectCat" :options="projectOpts" placeholder="选择项目类别" size="small" /></div>
          <div class="rf-field"><label>主专业 <b class="req">*</b></label>
            <n-select v-model:value="form.mainProf" :options="profOpts" placeholder="选择主专业" size="small" filterable /></div>
          <div class="rf-field"><label>副专业（可多选）</label>
            <n-select v-model:value="form.subProfs" :options="subProfOpts" placeholder="选择一个或多个副专业" size="small" multiple clearable filterable />
            <span class="rf-field-hint">副专业不得与主专业重复，可按成果涉及范围选择多个</span></div>
          <div class="rf-field span4"><label>审核分派</label>
            <div :class="['rf-audit-route', { multi: isMultiProf }]">
              <span class="rar-label">主审部室</span>
              <b>{{ assignment.dept }}</b>
              <span class="rar-desc">
                <template v-if="isMultiProf">已选择 1 个主专业、{{ form.subProfs.length }} 个副专业，按多专业统一规则分派至技术中心。</template>
                <template v-else-if="assignment.deptCode">从主专业节点向上匹配至“{{ assignment.nodeName }}”独立审核节点{{ assignment.inherited ? '（继承上级配置）' : '' }}。</template>
                <template v-else>未匹配到独立审核节点。</template>
                <template v-if="assignment.reviewers.length"> 可处理审核人：{{ assignment.reviewers.join('、') }}。</template>
              </span>
            </div></div>
          <div class="rf-field"><label>报送单位 <b class="req">*</b></label><OrgTreeSelect v-model="form.org" /></div>
          <div class="rf-field"><label>完成班组（选填）</label><input v-model="form.team" placeholder="班组或工作室" /></div>
          <div class="rf-field"><label>完成人 <b class="req">*</b></label><input v-model="form.person" placeholder="请输入主创人姓名，多人请用逗号分隔，如：童虎、张三" /></div>
          <div class="rf-field"><label>完成时间 <b class="req">*</b></label><input v-model="form.date" type="month" /></div>
          <div class="rf-field"><label>应用地点 <b class="req">*</b></label><input v-model="form.place" placeholder="工作面 / 硐室 / 设备型号" /></div>
          <div class="rf-field span4"><label>背景与问题 <b class="req">*</b></label><textarea v-model="form.bg" rows="2" placeholder="改进前存在的问题及影响" /></div>
          <div class="rf-field span4"><label>做法与创新点 <b class="req">*</b></label><textarea v-model="form.method" rows="3" placeholder="具体措施、改造内容，与图纸照片对应" /></div>
          <div class="rf-field span4"><label>效果 <b class="req">*</b></label><textarea v-model="form.effect" rows="2" placeholder="定量或定性描述，注明数据来源与统计时段" /></div>
          <div class="rf-field span4"><label>适用条件（选填）</label><input v-model="form.cond" placeholder="适用设备 / 工况 / 矿井条件" /></div>
          <div class="rf-field span4"><label>公开范围 <b class="req">*</b></label>
            <n-radio-group v-model:value="form.scope">
              <n-radio value="all">全公司可见</n-radio><n-radio value="prof">仅本专业可见</n-radio>
            </n-radio-group></div>
        </div>
      </div>

      <!-- ---- 视频字段 ---- -->
      <div v-if="isVideo" class="rf-card video-fields">
        <h2>视频补充信息</h2>
        <div class="rf-grid">
          <div class="rf-field"><label>视频时长 <b class="req">*</b></label><input v-model="form.videoDuration" placeholder="例如 08:36（分:秒）" /></div>
          <div class="rf-field"><label>讲解人 <b class="req">*</b></label><input v-model="form.speaker" placeholder="姓名、单位、岗位" /></div>
          <div class="rf-field"><label>设备名称 <b class="req">*</b></label><input v-model="form.deviceName" placeholder="例如 主通风机" /></div>
          <div class="rf-field"><label>设备型号 <b class="req">*</b></label><input v-model="form.deviceModel" placeholder="填写设备型号" /></div>
          <div class="rf-field"><label>所属系统 <b class="req">*</b></label><input v-model="form.deviceSystem" placeholder="例如 通风系统" /></div>
          <div class="rf-field"><label>故障现象 <b class="req">*</b></label><input v-model="form.fault" placeholder="对应的故障或检修场景" /></div>
          <div class="rf-field span4">
            <label>视频文件 <b class="req">*</b></label>
            <div class="upload-box">
              <button type="button" class="btn-ghost" @click="pickFile(true)">＋ 选择视频文件</button>
              <span>仅支持单个 MP4 / WebM 视频，最大 100 MB；选择后模拟上传与转码。</span>
            </div>
            <div v-for="(a, i) in videoAttachments" :key="'v' + i" class="ra-row video-row">
              <div class="ra-main">
                <b>{{ a.name }}</b>
                <span>{{ a.size || '大小未知' }} · {{ statusText(a) }}</span>
              </div>
              <input v-model="a.remark" class="remark-input" placeholder="请标明文档用途" />
              <span class="preview-mark">{{ a.previewable === false ? '不可预览' : '可预览' }}</span>
              <a v-if="!readonly" class="op dan" @click="removeAttachment(a)">移除</a>
            </div>
          </div>
        </div>
      </div>

      <!-- ---- 附件与声明 ---- -->
      <div class="rf-card">
        <h2>{{ isVideo ? '配套资料（选填）' : '附件' }}</h2>
        <p class="rf-hint">支持常用文档、PDF、表格、图片，单文件最大 100 MB；备注选填，请标明文件用途。</p>
        <div class="rf-attach">
          <div v-for="(a, i) in supportAttachments" :key="i" class="ra-row">
            <div class="ra-main">
              <b>{{ a.name }}</b>
              <span>{{ a.size || '大小未知' }} · {{ statusText(a) }}</span>
            </div>
            <input v-model="a.remark" class="remark-input" placeholder="请标明文档用途" />
            <span class="preview-mark">{{ a.previewable === false ? '不可预览' : '可预览' }}</span>
            <a v-if="!readonly" class="op dan" @click="removeAttachment(a)">移除</a>
          </div>
          <button type="button" class="btn-ghost" @click="pickFile(false)">＋ 添加附件</button>
        </div>
      </div>
      <div class="rf-card">
        <label class="rf-declare"><input type="checkbox" v-model="form.agree" /> 已确认成果真实性、技术可靠性由报送单位负责</label>
      </div>
    </fieldset>
    <!-- ---- 操作与提交 ---- -->
    <input ref="videoInput" type="file" accept="video/mp4,video/webm" class="file-input" @change="onFileChange($event, true)" />
    <input ref="docInput" type="file" accept=".pdf,.doc,.docx,.xls,.xlsx,.ppt,.pptx,.jpg,.jpeg,.png" multiple class="file-input" @change="onFileChange($event, false)" />
    <div class="rf-foot">
      <button v-if="readonly" class="btn-primary" @click="$router.push('/mine/reports')">返回列表</button>
      <template v-else>
        <button class="btn-draft" @click="saveDraft">保存草稿</button>
        <button class="btn-primary" @click="submit">{{ editing ? '重新提交审核' : '提交发布申请' }}</button>
      </template>
    </div>

    <!-- ---- 提交确认 ---- -->
    <n-modal v-model:show="submitVisible" preset="card" style="width: min(540px, 92vw)" title="确认提交审核">
      <div class="submit-confirm">
        <p>请确认成果信息及附件已完善，提交后将进入审核流程。</p>
        <dl>
          <div><dt>成果名称</dt><dd>{{ form.name }}</dd></div>
          <div><dt>资源类型</dt><dd>{{ form.cat }}</dd></div>
          <div><dt>审核分派</dt><dd>{{ assignment.dept }}<template v-if="assignment.reviewers.length">（{{ assignment.reviewers.join('、') }}）</template></dd></div>
          <div><dt>附件数量</dt><dd>{{ form.attach.length }} 个</dd></div>
        </dl>
        <span>待审核期间如需修改，可先撤回为“待处理”。</span>
      </div>
      <template #footer>
        <div class="submit-confirm-foot">
          <button class="btn-default" @click="submitVisible = false">返回检查</button>
          <button class="btn-primary" @click="confirmSubmit">{{ editing ? '确认重新提交' : '确认提交' }}</button>
        </div>
      </template>
    </n-modal>
  </div>
</template>

<script setup lang="ts">
import { computed, reactive, ref, watch } from 'vue'
import { NModal, NSelect, NRadio, NRadioGroup, NTooltip, useMessage } from 'naive-ui'
import { useRoute, useRouter } from 'vue-router'
import OrgTreeSelect from '@/components/OrgTreeSelect.vue'
import type { ReportAttachment, ReportItem } from '@/mock/data'
import { PROJECT_CATEGORIES, REPORT_TYPES, catKeyForResource, inferProjectCat, normalizeResourceType } from '@/mock/taxonomy'
import { ORG_INDEX } from '@/mock/orgs'
import { profTreeForCat, type ProfNode } from '@/mock/proftree'
import { useContentStore } from '@/stores/content'
import { useAuditStore } from '@/stores/audit'

// ---- 类型与常量 ----
/** 专业下拉选项：value 取专业节点 id，label 按层级用全角空格缩进 */
type ProfOption = { label: string; value: string }
const VIDEO_CAT = '维修技术（维修讲解视频）'
// 单文件上限与填报说明一致，视频与普通附件统一按 100 MB 校验
const MAX_SIZE = 100 * 1024 * 1024
// ---- /类型与常量 ----

// ---- 状态 ----
const msg = useMessage()
const submitVisible = ref(false)
const route = useRoute()
const router = useRouter()
const content = useContentStore()
const auditConfig = useAuditStore()
const videoInput = ref<HTMLInputElement>()
const docInput = ref<HTMLInputElement>()
const typeOpts = REPORT_TYPES.map(t => ({ label: t, value: t }))
const projectOpts = PROJECT_CATEGORIES.map(t => ({ label: t, value: t }))

// ---- /状态 ----

// ---- 专业选项 ----
/** 把专业树摊平成下拉选项，同时产出「专业名称 → 节点 id」与「节点 id → 完整路径」两张索引 */
function flattenProfs(ns: ProfNode[]) {
  const opts: ProfOption[] = []
  const labelIds = new Map<string, string>()
  const paths = new Map<string, string>()
  ;(function flat(nodes: ProfNode[], d = 0, parents: string[] = []) {
    nodes.forEach(n => {
      const path = [...parents, n.label]
      opts.push({ label: '　'.repeat(d) + n.label, value: n.id })
      labelIds.set(n.label, n.id)
      paths.set(n.id, path.join(' / '))
      if (n.children) flat(n.children, d + 1, path)
    })
  })(ns)
  return { opts, labelIds, paths }
}
// ---- /专业选项 ----

// ---- 表单初值 ----
// 复制来源：优先取报送记录，下架/已下架记录按同名成果补全正文后作为副本初值
const copyData = computed<ReportItem | null>(() => {
  const id = String(route.query.copy || '')
  if (!id) return null
  const report = content.reports.find(r => r.id === id)
  if (report) return report
  const down = content.down.find(d => d.id === id)
  if (!down) return null
  const related = content.reports.find(r => r.t === down.t)
  return { ...related, ...down } as ReportItem
})
const editing = computed(() => {
  const id = String(route.query.id || '')
  return id ? content.reports.find(r => r.id === id) || null : null
})
// 只有「待处理」可编辑；提交中/待审核/已发布等状态仅可查看，表单整体置灰
const readonly = computed(() => !!editing.value && editing.value.status !== '待处理')
const source = copyData.value || editing.value
const isCopy = computed(() => !!route.query.copy)
const sourceCat = normalizeResourceType(source?.cat || '')
const sourceProjectCat = inferProjectCat(source?.cat || '', source?.projectCat)
const initialProf = flattenProfs(profTreeForCat(catKeyForResource(sourceCat)))
// 旧数据只存单位名称或简称，按名称反查组织编码，避免报送单位下拉空选
const matchedOrg = source?.org ? null : Object.values(ORG_INDEX).find(n => n.name === source?.unit || n.abbr === source?.unit)
const form = reactive({
  name: source?.t || '',
  cat: sourceCat,
  projectCat: sourceProjectCat,
  mainProf: (source?.prof && initialProf.labelIds.get(source.prof)) || source?.prof || '',
  subProfs: source?.subProfs?.map(p => initialProf.labelIds.get(p) || p) || [] as string[],
  org: source?.org || matchedOrg?.code || source?.unit || '0104000004',
  team: source?.team || '',
  person: source?.person || '',
  date: source?.date?.slice(0, 7) || '',
  place: source?.place || '',
  cond: source?.cond || '',
  bg: source?.bg || '',
  method: source?.method || '',
  effect: source?.effect || '',
  scope: source?.scope || 'all',
  agree: false,
  videoDuration: source?.videoDuration || '',
  speaker: source?.speaker || '',
  deviceName: source?.deviceName || '',
  deviceModel: source?.deviceModel || '',
  deviceSystem: source?.deviceSystem || '',
  fault: source?.fault || '',
  attach: source?.attach?.map(a => ({
    ...a,
    remark: a.remark || '',
    status: a.status || 'done',
    size: a.size || '已有文件',
    previewable: a.previewable ?? true
  })) as ReportAttachment[] || []
})
// ---- /表单初值 ----

// ---- 计算属性 ----
const isVideo = computed(() => form.cat === VIDEO_CAT)
const videoAttachments = computed(() => form.attach.filter(a => a.video))
const supportAttachments = computed(() => form.attach.filter(a => !a.video))
const pageTitle = computed(() => {
  if (isCopy.value) return '复制成果并重新报送'
  if (readonly.value) return '成果详情'
  if (editing.value) return '修改待处理成果'
  return '成果填报'
})
const pageSub = computed(() => {
  if (isCopy.value) return `复制自 ${copyData.value?.id} · 提交后生成新的报送编号`
  if (editing.value) return `${editing.value.id} · ${readonly.value ? '只读查看' : '保存草稿后仍为待处理'}`
  return '字段按资源类型自动调整 · 提交后进入发布准入审核'
})
const activeProfTree = computed(() => profTreeForCat(catKeyForResource(form.cat)))
const profFlat = computed(() => flattenProfs(activeProfTree.value))
const profOpts = computed(() => profFlat.value.opts)
const subProfOpts = computed(() => profOpts.value.map(o => ({ ...o, disabled: o.value === form.mainProf })))
const isMultiProf = computed(() => form.subProfs.length > 0)
// 审核分派规则：选了副专业即按多专业统一分派至技术中心；否则由主专业节点向上找最近独立审核节点并继承其审核人
const assignment = computed(() => isMultiProf.value
  ? auditConfig.multiProfAssignment()
  : auditConfig.resolveAssignment(form.mainProf, activeProfTree.value))
// ---- /计算属性 ----

// ---- 监听与提交 ----
// 资源类型切换后清空不适用字段：项目类别只属于技术创新，视频补充信息只属于维修讲解视频
watch(() => form.cat, cat => {
  if (cat !== '技术创新') form.projectCat = ''
  if (cat !== VIDEO_CAT) {
    form.videoDuration = form.speaker = form.deviceName = form.deviceModel = form.deviceSystem = form.fault = ''
    form.attach = form.attach.filter(a => !a.video)
  }
})
// 专业树随资源类型重建，原有专业节点已失效，必须清空重选
watch(activeProfTree, () => {
  form.mainProf = ''
  form.subProfs = []
})
// 副专业不得与主专业重复，主专业变更后从已选副专业中剔除
watch(() => form.mainProf, mainProf => {
  form.subProfs = form.subProfs.filter(id => id !== mainProf)
})

function pickFile(video: boolean) {
  if (readonly.value) return
  if (video) videoInput.value?.click()
  else docInput.value?.click()
}
function formatSize(bytes: number) {
  if (bytes >= 1024 * 1024) return `${(bytes / 1024 / 1024).toFixed(1)} MB`
  return `${Math.max(1, Math.round(bytes / 1024))} KB`
}
function statusText(a: ReportAttachment) {
  return ({ uploading: '上传中', transcoding: '转码中', done: '已完成', error: '转码失败' } as Record<string, string>)[a.status || 'done']
}
function removeAttachment(a: ReportAttachment) {
  const at = form.attach.indexOf(a)
  if (at >= 0) form.attach.splice(at, 1)
}
function previewable(name: string) {
  return /\.(pdf|doc|docx|xls|xlsx|ppt|pptx|jpg|jpeg|png)$/i.test(name)
}
function onFileChange(event: Event, videoOnly: boolean) {
  const input = event.target as HTMLInputElement
  const files = Array.from(input.files || [])
  input.value = ''
  if (!files.length) return
  // 一条成果只挂一个讲解视频，视频区多选直接拦截
  if (videoOnly && files.length > 1) {
    msg.warning('每条成果只能上传一个视频文件')
    return
  }
  files.forEach(file => {
    const isVideoFile = videoOnly || file.type.startsWith('video/') || /\.(mp4|webm)$/i.test(file.name)
    if (!videoOnly && isVideoFile) {
      msg.warning('视频文件请在“视频文件”区域单独上传')
      return
    }
    // 视频与普通附件统一按 100 MB 上限拦截，超限文件不进入附件列表
    if (file.size > MAX_SIZE) {
      msg.warning(`“${file.name}”超过 100 MB，未添加`)
      return
    }
    // 视频区仅接受 MP4 / WebM，转码链路只处理这两种容器
    if (videoOnly && !/\.(mp4|webm)$/i.test(file.name)) {
      msg.warning('视频文件仅支持 MP4 或 WebM 格式')
      return
    }
    // 普通附件走可在线预览的格式白名单
    if (!videoOnly && !previewable(file.name)) {
      msg.warning(`“${file.name}”格式不支持`)
      return
    }
    if (videoOnly) form.attach = form.attach.filter(a => !a.video)
    const attachment: ReportAttachment = {
      name: file.name,
      remark: '',
      size: formatSize(file.size),
      status: isVideoFile ? 'uploading' : 'done',
      previewable: isVideoFile || previewable(file.name),
      video: isVideoFile
    }
    form.attach.push(attachment)
    if (isVideoFile) {
      window.setTimeout(() => { attachment.status = 'transcoding' }, 500)
      window.setTimeout(() => { attachment.status = 'done' }, 1800)
    }
  })
}
function newId() {
  const now = new Date()
  // 报送编号按当年最大流水号顺延，避免与既有成果冲突
  const maxNo = content.reports.reduce((max, r) => Math.max(max, Number(r.id.split('-').pop()) || 0), 0)
  return `CG-${now.getFullYear()}-${String(maxNo + 1).padStart(4, '0')}`
}
function buildReport(id: string, date: string, status: string): ReportItem {
  const profLabel = profOpts.value.find(p => p.value === form.mainProf)?.label?.trim() || form.mainProf
  const subProfLabels = form.subProfs.map(id => profOpts.value.find(p => p.value === id)?.label?.trim() || id)
  const unitNode = ORG_INDEX[form.org]
  const unit = unitNode?.abbr || unitNode?.name || form.org
  return {
    id, t: form.name || '未命名成果', cat: form.cat,
    projectCat: form.cat === '技术创新' ? form.projectCat : undefined,
    prof: profLabel,
    path: profFlat.value.paths.get(form.mainProf) || `全部专业 / ${profLabel}`,
    unit, person: form.person || '—', date, status,
    audit: status === '待审核' ? `待${assignment.value.dept}审核` : '保存草稿，待处理',
    auditDeptCode: assignment.value.deptCode,
    auditDept: assignment.value.dept,
    auditReviewers: [...assignment.value.reviewers],
    reason: editing.value?.reason || '',
    pendingReason: editing.value?.pendingReason,
    org: form.org, team: form.team, place: form.place, bg: form.bg,
    method: form.method, effect: form.effect, cond: form.cond, scope: form.scope,
    subProfs: subProfLabels,
    videoDuration: isVideo.value ? form.videoDuration : undefined,
    speaker: isVideo.value ? form.speaker : undefined,
    deviceName: isVideo.value ? form.deviceName : undefined,
    deviceModel: isVideo.value ? form.deviceModel : undefined,
    deviceSystem: isVideo.value ? form.deviceSystem : undefined,
    fault: isVideo.value ? form.fault : undefined,
    attach: form.attach.map(a => ({ ...a }))
  }
}
/** 落库：草稿写回待处理、提交写回待审核，两种状态的审核队列与下架记录同步方式不同 */
function persist(status: '待处理' | '待审核') {
  const today = new Date().toISOString().slice(0, 10)
  const id = editing.value?.id || newId()
  const report = buildReport(id, status === '待审核' ? today : (source?.date || today), status)
  if (status === '待审核') {
    report.reason = ''
    report.pendingReason = undefined
  }
  if (editing.value) Object.assign(editing.value, report)
  else content.reports.unshift(report)
  const oldAuditIndex = content.audits.findIndex(a => a.id === id)
  if (oldAuditIndex >= 0) content.audits.splice(oldAuditIndex, 1)
  const down = content.down.find(d => d.id === id)
  if (down && status === '待审核') down.status = '待审核'
  if (down && status === '待处理') down.status = '待处理'
  if (status === '待审核') {
    content.audits.unshift({
      id, t: report.t, cat: report.cat, projectCat: report.projectCat, path: report.path,
      unit: report.unit, person: report.person, date: report.date, status: '待审核',
      auditDeptCode: report.auditDeptCode, auditDept: report.auditDept, auditReviewers: report.auditReviewers,
      attach: report.attach?.map(a => `${a.name}${a.remark ? `（${a.remark}）` : ''}`).join(' / ')
    })
  }
  return report
}
function saveDraft() {
  const report = persist('待处理')
  content.appendFlow(report.id, '保存草稿', '保存为待处理状态，尚未提交审核', report.person)
  content.addLog('保存草稿', report.t, '草稿统一保存为待处理', report.person, `基层报送员 · ${report.unit}`)
  msg.success('已保存，当前状态为待处理')
  router.push('/mine/reports')
}
function submit() {
  // 基础必填按资源类型分别校验：项目类别只对技术创新必填
  if (!form.name) return msg.warning('请填写成果名称')
  if (!form.cat) return msg.warning('请选择资源类型')
  if (form.cat === '技术创新' && !form.projectCat) return msg.warning('请选择项目类别')
  if (!form.mainProf) return msg.warning('请选择主专业')
  if (!form.org) return msg.warning('请选择报送单位')
  // 维修讲解视频类成果必须补齐视频时长、讲解人、设备信息与视频文件，缺项不允许提交
  if (isVideo.value) {
    if (!form.videoDuration) return msg.warning('请填写视频时长')
    if (!form.speaker) return msg.warning('请填写讲解人姓名、单位和岗位')
    if (!form.deviceName || !form.deviceModel || !form.deviceSystem) return msg.warning('请完整填写设备名称、型号和所属系统')
    if (!form.fault) return msg.warning('请填写故障现象')
    if (!videoAttachments.value.length) return msg.warning('请上传视频文件')
  }
  if (!form.attach.length) return msg.warning('请至少上传一个成果附件')
  // 附件状态机未落到 done 的工作（上传中/转码中/失败）一律拦住，避免审核侧看到不可预览的附件
  if (form.attach.some(a => ['uploading', 'transcoding'].includes(a.status || ''))) return msg.warning('附件仍在上传或转码，请完成后再提交')
  if (form.attach.some(a => a.status === 'error')) return msg.warning('存在转码失败的附件，不能提交审核')
  if (!form.agree) return msg.warning('请勾选责任声明')
  submitVisible.value = true
}
function confirmSubmit() {
  submitVisible.value = false
  const report = persist('待审核')
  content.appendFlow(report.id, editing.value ? '修改后重新提交' : '提交审核', `${report.path}；分派至${report.auditDept}，审核人：${report.auditReviewers?.join('、') || '部室审核人'}`, report.person)
  content.addLog('报送', report.t, editing.value ? '待处理成果修改后重新提交审核' : '提交发布准入审核', report.person, `基层报送员 · ${report.unit}`)
  if (isCopy.value) msg.success('已复制生成新成果并提交审核，原记录已保留')
  else if (editing.value) msg.success('已按待处理意见修改并重新提交审核')
  else msg.success(`已提交至${report.auditDept}，由${report.auditReviewers?.join('、') || '部室审核人'}处理`)
  router.push('/mine/reports')
}
// ---- /监听与提交 ----
</script>

<style scoped lang="scss">
/* ---- 页头与提示 ---- */
.rf-head { display: flex; align-items: center; gap: 12px; margin-bottom: 14px; }
.rf-head h1 { font-size: 20px; }
.rf-sub { font-size: 12px; color: var(--t3); }
.rf-back { padding: 5px 12px; border: 1px solid var(--line); border-radius: var(--r-sm); background: #fff; cursor: pointer; font-size: 12px; }
.rf-tipbar { display: flex; align-items: center; gap: 10px; padding: 9px 14px; margin-bottom: 12px; background: var(--brand-bg); border: 1px solid #D4E8FD; border-radius: var(--r-md); font-size: 12px; color: var(--t2); }
.rf-pending, .rf-readonly-tip { display: flex; flex-direction: column; gap: 3px; padding: 10px 14px; margin-bottom: 12px; border-radius: var(--r-md); font-size: 12px; }
.rf-pending { background: #FFF7E6; border: 1px solid #FFE0A3; color: #8A5A00; }
.rf-pending span { color: var(--t3); }
.rf-readonly-tip { background: var(--subtle); border: 1px solid var(--line2); color: var(--t3); }
.btn-ghost { padding: 4px 12px; font-size: 11.5px; border: 1px solid #BBD8F7; border-radius: var(--r-sm); background: #fff; color: var(--brand-active); cursor: pointer; }
/* ---- 表单网格 ---- */
.rf-fieldset { min-width: 0; padding: 0; margin: 0; border: 0; }
.rf-card { background: var(--card); border: 1px solid var(--line); border-radius: var(--r-lg); padding: 14px 16px; margin-bottom: 12px; }
.rf-card h2 { font-size: 14px; margin-bottom: 10px; }
.rf-grid { display: grid; grid-template-columns: repeat(2, minmax(0,1fr)); gap: 10px 14px; }
.rf-field { display: flex; flex-direction: column; gap: 4px; min-width: 0; }
.rf-field.span4 { grid-column: span 2; }
.rf-field label { font-size: 12px; color: var(--t2); }
.rf-label { display: flex; align-items: center; gap: 4px; }
.rf-help { display: inline-flex; align-items: center; justify-content: center; width: 14px; height: 14px; margin-left: 2px; border: 1px solid var(--t4); border-radius: 50%; color: var(--t4); font-size: 10px; line-height: 1; cursor: help; }
.req { color: var(--danger-text); }
.rf-field input, .rf-field textarea { width: 100%; border: 1px solid var(--line); border-radius: var(--r-sm); padding: 7px 9px; font-size: 13px; font-family: inherit; }
.rf-field textarea { resize: vertical; }
.rf-field-hint { font-size: 11px; color: var(--t4); line-height: 1.4; }
.rf-audit-route { display: flex; align-items: center; flex-wrap: wrap; gap: 8px; min-height: 34px; padding: 7px 10px; border: 1px solid var(--line2); border-radius: var(--r-sm); background: var(--subtle); font-size: 12px; }
.rf-audit-route.multi { border-color: #D4E8FD; background: var(--brand-bg); }
.rf-audit-route b { color: var(--brand-active); white-space: nowrap; }
.rar-label { color: var(--t3); white-space: nowrap; }
.rar-desc { color: var(--t2); }
/* ---- 附件与上传 ---- */
.rf-hint { font-size: 11px; color: var(--t4); margin-bottom: 8px; }
.rf-attach { display: flex; flex-direction: column; gap: 7px; }
.ra-row { display: grid; grid-template-columns: minmax(160px, 1.2fr) minmax(180px, 1fr) 70px 34px; align-items: center; gap: 10px; padding: 8px 10px; border: 1px solid var(--line2); border-radius: var(--r-sm); font-size: 12px; }
.ra-main { min-width: 0; display: flex; flex-direction: column; gap: 3px; }
.ra-main b { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; color: var(--brand-deep); font-weight: 600; }
.ra-main span { font-size: 10.5px; color: var(--t4); }
.remark-input { min-width: 0; height: 30px; border: 1px solid var(--line); border-radius: 6px; padding: 0 8px; font: inherit; font-size: 11.5px; }
.preview-mark { font-size: 10.5px; color: var(--success-text); white-space: nowrap; }
.op.dan { color: var(--danger-text); cursor: pointer; }
.upload-box { display: flex; align-items: center; gap: 10px; flex-wrap: wrap; margin-bottom: 8px; }
.upload-box span { font-size: 11px; color: var(--t4); }
/* ---- 页脚与只读态 ---- */
.rf-declare { display: flex; align-items: center; gap: 8px; font-size: 12px; color: var(--t2); }
.rf-foot { display: flex; justify-content: flex-end; gap: 10px; padding: 4px 0 20px; }
.btn-primary, .btn-draft { padding: 9px 20px; border-radius: var(--r-md); font-size: 13px; cursor: pointer; }
.btn-primary { background: var(--brand); color: #fff; border: none; }
.btn-primary:hover { background: var(--brand-deep); }
.btn-draft { background: #fff; color: var(--brand-deep); border: 1px solid #BBD8F7; }
.file-input { display: none; }
.is-readonly .rf-card { background: #F7F8FA; }
.is-readonly .rf-grid, .is-readonly .rf-attach, .is-readonly .rf-declare { opacity: .68; }
.is-readonly :deep(.n-select) { pointer-events: none; opacity: .7; }
.is-readonly .rf-card h2, .is-readonly .rf-field label { color: var(--t3); }
/* ---- 提交确认 ---- */
.submit-confirm > p { margin-bottom: 12px; font-size: 13px; color: var(--t2); }
.submit-confirm dl { margin: 0 0 10px; border-top: 1px solid var(--line2); }
.submit-confirm dl > div { display: grid; grid-template-columns: 84px minmax(0, 1fr); gap: 12px; padding: 9px 0; border-bottom: 1px solid var(--line2); font-size: 12.5px; }
.submit-confirm dt { color: var(--t3); }
.submit-confirm dd { margin: 0; color: var(--t1); font-weight: 600; overflow-wrap: anywhere; }
.submit-confirm > span { font-size: 11.5px; color: var(--t4); }
.submit-confirm-foot { display: flex; justify-content: flex-end; gap: 10px; }
.submit-confirm-foot button { padding: 8px 18px; border-radius: var(--r-md); font-size: 13px; cursor: pointer; }
.submit-confirm-foot .btn-default { border: 1px solid var(--line); background: #fff; color: var(--t2); }
/* ---- 响应式 ---- */
@include phone {
  .rf-grid { grid-template-columns: minmax(0, 1fr); }
  .rf-field.span4 { grid-column: span 1; }
  .rf-head { flex-wrap: wrap; }
  .rf-foot { flex-direction: column-reverse; }
  .rf-foot button { width: 100%; }
  .ra-row { grid-template-columns: minmax(0, 1fr) auto; }
  .ra-main { grid-column: 1 / -1; }
  .remark-input { grid-column: 1; }
}
</style>
