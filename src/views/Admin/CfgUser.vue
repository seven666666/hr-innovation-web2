<!--
  CfgUser.vue — 用户与权限配置
  职责：维护组织与用户、部门审核人、角色权限点与数据权限四类配置
  依赖：MDM_ORG（组织主数据）/ PROF_TREE（专业树）/ useAuditStore（审核配置仓库）/ NDataTable（表格）
-->
<template>
  <div class="mine-page admin-page">
    <!-- ---- 页头与页签 ---- -->
    <h1 class="mp-title">用户与权限</h1>
    <div class="mp-note">组织与人员来源于智慧川煤 MDM，平台不维护人员基础信息；平台角色、数据权限及审核人关系由平台管理员配置</div>
    <div class="mp-panel">
      <div class="mp-tabs">
        <button v-for="t in tabs" :key="t" :class="{ on: tab === t }" @click="tab = t">{{ t }}</button>
      </div>
      <!-- ---- 组织与用户 ---- -->
      <template v-if="tab === '组织与用户'">
        <div class="org-split">
          <div class="org-tree">
            <div class="org-search">
              <input v-model="orgKw" placeholder="搜索机构名称 / 姓名 / 账号" @keydown.enter="applyOrg" />
              <button class="filter-search" @click="applyOrg">
                <svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" stroke-width="2.4"><circle cx="11" cy="11" r="7"/><path d="m21 21-4-4"/></svg>搜索
              </button>
              <button class="filter-reset" @click="resetOrg">
                <svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/></svg>重置
              </button>
            </div>
            <div class="org-nodes">
              <div v-for="n in orgVisible" :key="n.code" :class="['on-row', { on: selOrg === n.code }]"
                   :style="{ paddingLeft: (n.d * 14 + 8) + 'px' }" @click="pickOrg(n)">
                <span class="on-caret" @click.stop="toggleOrg(n)">
                  <svg v-if="n.children" viewBox="0 0 24 24" width="11" height="11" fill="none" stroke="currentColor" stroke-width="2.4">
                    <path :d="expanded.has(n.code) ? 'm6 15 6-6 6 6' : 'm9 6 6 6-6 6'"/></svg>
                </span>
                <span class="on-name">🏢 {{ n.name }}</span>
              </div>
            </div>
          </div>
          <div class="org-table">
            <n-data-table :columns="userCols" :data="userRows" :pagination="{ pageSize: 8 }" size="small" :row-key="u => u.acc" />
          </div>
        </div>
      </template>
      <!-- ---- 部门审核人配置 ---- -->
      <template v-else-if="tab === '部门审核人配置'">
        <div class="multi-audit-tip">
          <svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2">
            <circle cx="12" cy="12" r="9"/><path d="M12 11v5"/><path d="M12 8h.01"/>
          </svg>
          <div class="mat-copy">
            <b>多专业成果默认由技术中心审核</b>
            <p>成果同时选择主专业和副专业（即 2 个及以上专业）时，统一分派至技术中心，不按各专业分别流转；请在技术中心节点维护审核人。</p>
          </div>
          <button class="btn-ghost" @click="selectMultiAudit">配置技术中心审核人</button>
        </div>
        <div class="aud-split">
          <div class="aud-tree">
            <div :class="['at-row', 'multi-audit-node', { on: isMultiAudit }]" @click="selectMultiAudit">
              <span class="at-caret leaf"></span>
              <span class="at-name">技术中心</span>
              <span class="at-default">多专业默认</span>
            </div>
            <div class="aud-tree-caption">专业审核配置</div>
            <div v-for="n in audVisible" :key="n.id" :class="['at-row', { on: selAud === n.id }]"
                 :style="{ paddingLeft: (n.d * 16 + 8) + 'px' }" @click="pickAud(n)">
              <span :class="['at-caret', { leaf: !n.children }]" @click.stop="toggleAud(n)">
                <svg v-if="n.children" viewBox="0 0 24 24" width="11" height="11" fill="none" stroke="currentColor" stroke-width="2.4">
                  <path :d="audExpanded.has(n.id) ? 'm6 15 6-6 6 6' : 'm9 6 6 6-6 6'"/>
                </svg>
              </span>
              <span class="at-name" :title="n.label">{{ n.label }}</span>
              <AuditTag :status="audStatus(n.id)" />
            </div>
          </div>
          <div class="aud-detail">
            <div class="ad-head">
              <b>{{ selProfLabel }}</b>
              <span v-if="!isMultiAudit" class="ad-switch">
                <label class="switch"><input type="checkbox" v-model="isIndep" @change="onSwitchIndep" /><i></i></label>
                是否独立审核
              </span>
              <span v-else class="at-default">系统默认规则</span>
            </div>
            <div v-if="isIndep" class="ad-form">
              <div class="filter-field"><span>审核部室</span>
                <n-select v-model:value="audDept" :options="deptOpts" size="small" placeholder="选择机关部室" :disabled="isMultiAudit" /></div>
              <p v-if="isMultiAudit" class="ad-rule-hint">主专业 + 任意副专业的成果均进入此审核节点，由下方技术中心审核人处理。</p>
              <div class="ad-people">
                <div class="tbl-row head"><div>姓名 / 账号</div><div>岗位</div><div>状态</div><div>操作</div></div>
                <div v-for="(p, i) in audPeople" :key="i" class="tbl-row">
                  <div><b>{{ p.name }}</b><em class="cnt">{{ p.acc }}</em></div><div>{{ p.job }}</div>
                  <div><span class="wk-tag g">{{ p.state }}</span></div>
                  <div class="ops"><a class="op dan" @click="audPeople.splice(i, 1)">移除</a></div>
                </div>
                <div class="tbl-add"><button class="btn-ghost" @click="addAuditor">＋ 配置审核人</button></div>
              </div>
            </div>
            <div v-else class="ad-empty">
              <p>关闭独立审核后，本专业向上继承最近独立审核节点的审核部室与审核人。</p>
              <p class="sub">继承配置为只读展示，不在本专业复制名单。</p>
            </div>
          </div>
        </div>
      </template>
      <!-- ---- 角色与权限点 ---- -->
      <template v-else-if="tab === '角色与权限点'">
        <div class="role-matrix">
          <div class="matrix-head">
            <b>功能权限矩阵</b>
            <span class="matrix-legend">
              <i class="yes"><svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" stroke-width="2.6"><path d="m5 12 4 4L19 6"/></svg></i>有权限
              <i class="no">—</i>无权限
            </span>
          </div>
          <div class="matrix-scroll">
            <table class="perm-table">
              <thead>
                <tr>
                  <th class="point-col">功能点</th>
                  <th v-for="r in roles" :key="r.key">{{ r.name }}</th>
                </tr>
              </thead>
              <tbody>
                <tr v-for="p in permissionRows" :key="p.name">
                  <th class="point-col" scope="row">{{ p.name }}</th>
                  <td v-for="r in roles" :key="r.key">
                    <span v-if="p.allow.includes(r.key)" class="yes" title="有权限">
                      <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2.4"><path d="m5 12 4 4L19 6"/></svg>
                    </span>
                    <span v-else class="no" title="无权限">—</span>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
          <p class="matrix-note">同一账号拥有多个角色时，功能权限取并集；数据可见范围在「数据权限」页签单独配置。</p>
        </div>
      </template>
      <!-- ---- 数据权限 ---- -->
      <template v-else>
        <div class="tbl">
          <div class="tbl-row head"><div>角色 / 场景</div><div>数据可见范围</div></div>
          <div v-for="r in dataScopes" :key="r.role" class="tbl-row"><div><b>{{ r.role }}</b></div><div>{{ r.scope }}</div></div>
        </div>
      </template>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, ref, h } from 'vue'
import { NDataTable, NSelect, useMessage } from 'naive-ui'
import { MDM_ORG, type OrgNode } from '@/mock/orgs'
import { PROF_TREE, type ProfNode } from '@/mock/proftree'
import { WK_DATA, type UserItem } from '@/mock/data'
import { useAuditStore } from '@/stores/audit'
import AuditTag from '@/components/AuditTag.vue'

// ---- 类型与常量 ----
type OrgRow = OrgNode & { d: number }
type ProfRow = ProfNode & { d: number }
const msg = useMessage()
const audit = useAuditStore()
const tab = ref('组织与用户')
const tabs = ['组织与用户', '部门审核人配置', '角色与权限点', '数据权限']
// ---- /类型与常量 ----

// ---- 组织与用户 ----
const orgKw = ref('')
const appliedOrgKw = ref('')
const expanded = ref(new Set<string>(['0104']))
const selOrg = ref('')
const orgDepth = new Map<string, number>()
// 预先缓存每个节点所在层级，渲染与配人员时直接取深度做缩进，避免逐行回溯父链
;(function w(ns: OrgNode[], d: number) { ns.forEach(n => { orgDepth.set(n.code, d); if (n.children) w(n.children, d + 1) }) })([MDM_ORG], 0)
const orgVisible = computed(() => {
  const k = appliedOrgKw.value.trim()
  const out: OrgRow[] = []
  // 有关键词时临时展开全部层级，保证命中节点及其下级都能被检索到
  ;(function cv(ns: OrgNode[], d: number) {
    ns.forEach(n => {
      if (!k || n.name.includes(k) || n.code.includes(k)) out.push({ ...n, d })
      if (n.children && (expanded.value.has(n.code) || k)) cv(n.children, d + 1)
    })
  })([MDM_ORG], 0)
  return out
})
function toggleOrg(n: OrgRow) { expanded.value.has(n.code) ? expanded.value.delete(n.code) : expanded.value.add(n.code) }
function pickOrg(n: OrgRow) { selOrg.value = n.code }
function applyOrg() { appliedOrgKw.value = orgKw.value }
function resetOrg() { orgKw.value = ''; appliedOrgKw.value = '' }

const userCols = [
  { title: '姓名 / 账号', key: 'name', minWidth: 120, render: (u: UserItem) => h('div', [h('b', u.name), h('div', { class: 'sub' }, u.acc)]) },
  { title: '专业', key: 'prof', width: 80 },
  { title: '岗位', key: 'job', width: 100 },
  { title: '平台角色', key: 'role', minWidth: 120 },
  { title: '状态', key: 'state', width: 70, render: (u: UserItem) => h('span', { class: 'wk-tag ' + (u.state === '正常' ? 'g' : 'r') }, u.state) },
  { title: '操作', key: 'op', width: 70, render: () => h('a', { class: 'op', onClick: () => msg.info('查看（只读）') }, '查看') }
]
// 未选中机构时展示全量人员，选中后按组织编码精确过滤（子机构不自动带入）
const userRows = computed(() => WK_DATA.users.filter(u => !selOrg.value || u.org === selOrg.value))
// ---- /组织与用户 ----

// ---- 部门审核人配置 ----
const audExpanded = ref(new Set<string>())
const profLabels = new Map<string, string>()
// 审核树默认全展开，并缓存专业名称供右侧详情标题回显（配置里只存专业 id）
;(function initAudTree(ns: ProfNode[]) {
  ns.forEach(n => {
    profLabels.set(n.id, n.label)
    if (n.children) {
      audExpanded.value.add(n.id)
      initAudTree(n.children)
    }
  })
})(PROF_TREE)
// 只收集展开集合覆盖到的分支，收起节点的子级不参与渲染
const audVisible = computed(() => {
  const out: ProfRow[] = []
  ;(function collect(ns: ProfNode[], d: number) {
    ns.forEach(n => {
      out.push({ ...n, d })
      if (n.children && audExpanded.value.has(n.id)) collect(n.children, d + 1)
    })
  })(PROF_TREE, 0)
  return out
})
function toggleAud(n: ProfRow) {
  if (!n.children) return
  audExpanded.value.has(n.id) ? audExpanded.value.delete(n.id) : audExpanded.value.add(n.id)
}
const MULTI_AUDIT_ID = '__multi-prof__'
const selAud = ref('ytsf')
const isIndep = ref(true)
const audDept = ref('0104003905')
const deptOpts = [
  { label: '生产技术部', value: '0104003903' }, { label: '安全监管部', value: '0104003904' },
  { label: '通风防突部', value: '0104003905' }, { label: '机电运输部', value: '0104003906' },
  { label: '地质测量部', value: '0104003907' }, { label: '技术中心', value: '0104003908' }
]
const baseAudPeople = ref(WK_DATA.users.filter(u => u.role.includes('审核')).map(u => ({ name: u.name, acc: u.acc, job: u.job, state: u.state })))
const techAudPeople = ref([
  { name: '郑国栋', acc: 'zheng.gd', job: '主任工程师', state: '正常' },
  { name: '何建民', acc: 'he.jm', job: '主管工程师', state: '正常' }
])
const isMultiAudit = computed(() => selAud.value === MULTI_AUDIT_ID)
// 主专业 + 副专业的多专业成果统一由技术中心集中审核，不按各专业分别流转
const audPeople = computed(() => isMultiAudit.value ? techAudPeople.value : baseAudPeople.value)
const selProfLabel = computed(() => isMultiAudit.value ? '技术中心 · 多专业统一审核' : (profLabels.get(selAud.value) || selAud.value))
function audStatus(id: string) { const r = audit.resolve(id); return r.status }
function pickAud(n: ProfRow) {
  selAud.value = n.id
  // 开关与部室只取本专业自身配置，未配置独立审核即向上继承最近独立审核节点
  const cfg = audit.resolve(n.id).cfg
  isIndep.value = !!cfg?.on
  if (cfg?.dept) audDept.value = cfg.dept
}
function selectMultiAudit() {
  selAud.value = MULTI_AUDIT_ID
  isIndep.value = true
  audDept.value = '0104003908'
}
function onSwitchIndep() { msg.success(isIndep.value ? '已标记为独立审核，请选择审核部室与审核人' : '已恢复继承上级审核') }
function addAuditor() { audPeople.value.push({ name: '新审核人', acc: 'new.auditor', job: '主管工程师', state: '正常' }) }
// ---- /部门审核人配置 ----

// ---- 角色与权限 ----
const roles = [
  { key: 'reporter', name: '基层报送员' },
  { key: 'unitAdmin', name: '本单位管理员' },
  { key: 'auditor', name: '机关部室审核人' },
  { key: 'viewer', name: '浏览学习用户' },
  { key: 'leader', name: '公司领导 / 管理部门' },
  { key: 'admin', name: '平台管理员' }
]
const permissionRows = [
  { name: '成果填报', allow: ['reporter', 'unitAdmin'] },
  { name: '我的报送 / 查看本单位', allow: ['reporter', 'unitAdmin'] },
  { name: '发布准入审核', allow: ['auditor'] },
  { name: '内容下架', allow: ['admin'] },
  { name: '查看统计', allow: ['leader', 'admin'] },
  { name: '日志审计', allow: ['admin'] },
  { name: '分类字典维护', allow: ['admin'] },
  { name: '用户与权限维护', allow: ['admin'] }
]
// ---- /角色与权限 ----

// ---- 数据权限 ----
const dataScopes = [
  { role: '矿井人员', scope: '仅见本单位报送内容' },
  { role: '本单位管理员', scope: '本单位报送成果' },
  { role: '机关部室人员（审核人）', scope: '本专业全公司内容' },
  { role: '公司领导', scope: '全部内容与统计' }
]
// ---- /数据权限 ----
</script>

<style scoped lang="scss">
/* ---- 审核提示条 ---- */
.multi-audit-tip { display: flex; align-items: center; gap: 10px; margin: 12px 12px 0; padding: 10px 12px; border: 1px solid #D4E8FD; border-radius: var(--r-md); background: var(--brand-bg); color: var(--brand-active); }
.mat-copy { flex: 1; min-width: 0; }
.mat-copy b { font-size: 13px; }
.mat-copy p { margin-top: 3px; font-size: 12px; line-height: 1.6; color: var(--t2); }
.multi-audit-node { margin-bottom: 6px; }
.at-default { flex: none; padding: 2px 6px; border-radius: 4px; background: #fff; color: var(--brand-active); font-size: 10px; line-height: 1.4; white-space: nowrap; }
.aud-tree-caption { margin: 8px 8px 4px; color: var(--t4); font-size: 11px; }
.ad-rule-hint { margin: -4px 0 10px; color: var(--brand-active); font-size: 12px; line-height: 1.6; }
/* ---- 树与详情分栏 ---- */
.org-split, .aud-split { display: grid; grid-template-columns: 280px minmax(0,1fr); }
.aud-split { grid-template-columns: 300px minmax(0,1fr); }
.org-tree, .aud-tree { min-width: 0; border-right: 1px solid var(--line2); padding: 10px; max-height: 520px; overflow-y: auto; }
.org-search { display: flex; gap: 6px; margin-bottom: 8px; }
.org-search input { flex: 1; min-width: 0; height: 30px; border: 1px solid var(--line); border-radius: var(--r-sm); padding: 0 8px; font-size: 12px; }
.on-row, .at-row { display: flex; align-items: center; gap: 6px; height: 30px; padding-right: 8px; border-radius: var(--r-sm); cursor: pointer; }
.on-row:hover, .at-row:hover { background: var(--subtle); }
.on-row.on, .at-row.on { background: var(--brand-bg); color: var(--brand-active); font-weight: 600; }
.on-caret, .at-caret { width: 14px; flex: none; display: inline-flex; justify-content: center; align-items: center; color: var(--t3); }
.at-caret { height: 24px; }
.at-caret.leaf::before { content: ''; width: 4px; height: 4px; border-radius: 50%; background: var(--line); }
.on-name, .at-name { min-width: 0; font-size: 12.5px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.at-name { flex: 1; }
.at-row :deep(.audit-tag) { flex: none; white-space: nowrap; }
.org-table { min-width: 0; padding: 10px; }
.aud-detail { min-width: 0; padding: 12px 14px; }
/* ---- 审核详情 ---- */
.ad-head { display: flex; align-items: center; justify-content: space-between; gap: 10px; margin-bottom: 12px; }
.ad-head b { font-size: 15px; }
.ad-switch { display: flex; align-items: center; gap: 6px; font-size: 12px; color: var(--t2); }
.switch { position: relative; display: inline-flex; }
.switch input { display: none; }
.switch i { width: 34px; height: 18px; border-radius: 9px; background: var(--line); position: relative; transition: background var(--dur) var(--ease); }
.switch i::after { content: ''; position: absolute; left: 2px; top: 2px; width: 14px; height: 14px; border-radius: 50%; background: #fff; transition: transform var(--dur) var(--ease); }
.switch input:checked + i { background: var(--brand); }
.switch input:checked + i::after { transform: translateX(16px); }
.filter-field { display: flex; flex-direction: column; gap: 4px; margin-bottom: 10px; max-width: 300px; }
.filter-field span { font-size: 11px; color: var(--t3); }
.tbl-row { display: grid; grid-template-columns: 1.4fr 1fr 90px 70px; gap: 8px; padding: 9px 4px; border-bottom: 1px solid var(--line2); align-items: center; font-size: 13px; }
.tbl-row.head { font-weight: 600; color: var(--t2); font-size: 12px; }
.cnt { font-style: normal; font-size: 11px; color: var(--t4); margin-left: 6px; }
.sub { font-size: 12px; color: var(--t3); }
.ad-empty { padding: 20px; color: var(--t2); font-size: 13px; background: var(--subtle); border-radius: var(--r-md); }
.tbl-add { padding: 10px 0; }
.btn-ghost { padding: 5px 12px; border: 1px solid var(--line); border-radius: var(--r-sm); background: #fff; color: var(--t2); cursor: pointer; font-size: 12px; }
/* ---- 权限矩阵 ---- */
.role-matrix { padding: 16px; }
.matrix-head { display: flex; align-items: center; justify-content: space-between; gap: 12px; margin-bottom: 12px; }
.matrix-head > b { font-size: 14px; }
.matrix-legend { display: flex; align-items: center; gap: 5px; color: var(--t3); font-size: 12px; }
.matrix-legend i { font-style: normal; }
.matrix-legend .no { margin-left: 10px; }
.matrix-scroll { overflow-x: auto; border: 1px solid var(--line); border-radius: var(--r-md); }
.perm-table { width: 100%; min-width: 1040px; border-collapse: collapse; table-layout: fixed; }
.perm-table th, .perm-table td { padding: 13px 10px; border-bottom: 1px solid var(--line2); text-align: center; font-size: 13px; }
.perm-table thead th { background: #F8FAFC; color: var(--t2); font-size: 12px; font-weight: 600; line-height: 1.5; }
.perm-table thead th:first-child, .perm-table tbody th { text-align: left; }
.perm-table tbody th { background: #fff; color: var(--t1); font-weight: 500; }
.perm-table tbody tr:hover th, .perm-table tbody tr:hover td { background: var(--subtle); }
.perm-table tbody tr:last-child th, .perm-table tbody tr:last-child td { border-bottom: none; }
.perm-table .point-col { width: 260px; border-right: 1px solid var(--line2); }
.role-matrix .yes { display: inline-flex; align-items: center; justify-content: center; width: 22px; height: 22px; border-radius: 50%; background: #F0FDF4; color: var(--success-text); }
.role-matrix .no { color: var(--t4); }
.matrix-note { margin: 10px 2px 0; color: var(--t3); font-size: 12px; line-height: 1.7; }
/* ---- 响应式断点 ---- */
@include tablet {
  .org-split, .aud-split { grid-template-columns: minmax(0,1fr); }
  .org-tree, .aud-tree { max-height: 320px; border-right: none; border-bottom: 1px solid var(--line2); }
}
@include phone {
  .multi-audit-tip { align-items: flex-start; flex-wrap: wrap; margin: 10px 10px 0; }
  .multi-audit-tip .btn-ghost { margin-left: 27px; }
  .aud-detail, .role-matrix { padding: 12px 10px; }
  .ad-head { align-items: flex-start; flex-direction: column; }
  .matrix-head { align-items: flex-start; }
  .matrix-legend { flex-wrap: wrap; justify-content: flex-end; }
}
</style>
