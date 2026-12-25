<template>
  <div class="mine-page">
    <h1 class="mp-title">我的审核</h1>
    <KpiCards :items="kpis" />
    <div class="mp-panel">
      <div class="mp-tabs">
        <button v-for="t in tabs" :key="t" :class="{ on: tab === t }" @click="tab = t">{{ t }}</button>
      </div>
      <div v-if="tab === '待办清单'" class="filters">
        <span class="filter-field"><span>专业分类</span>
          <select v-model="fProf"><option value="">全部专业</option><option v-for="p in profs" :key="p" :value="p">{{ p }}</option></select></span>
        <span class="filter-field"><span>报送单位</span><input v-model="fUnit" placeholder="单位名称" @keydown.enter="apply" /></span>
        <button class="filter-search" @click="apply">
          <svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" stroke-width="2.4"><circle cx="11" cy="11" r="7"/><path d="m21 21-4-4"/></svg>搜索
        </button>
        <button class="filter-reset" @click="reset">
          <svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/></svg>重置
        </button>
      </div>
      <n-data-table :columns="cols" :data="rows" :pagination="{ pageSize: 8 }" size="small" :row-key="r => r.id" />
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, ref, h } from 'vue'
import { NDataTable, useMessage } from 'naive-ui'
import { useContentStore } from '@/stores/content'
import KpiCards from '@/components/KpiCards.vue'
import type { AuditItem } from '@/mock/data'

const msg = useMessage()
const content = useContentStore()
const tab = ref('待办清单')
const tabs = ['待办清单', '审核记录']
const fProf = ref('')
const fUnit = ref('')
const profs = ['一通三防', '地测', '生产技术']
const kpis = computed(() => [
  { l: '待办申请', v: content.audits.length, c: 'orange', i: 'clock' },
  { l: '今日已审', v: 5, c: 'green', i: 'check' },
  { l: '平均审核时长', v: '1.8 天', c: 'blue', i: 'chart' },
  { l: '本月同意率', v: '86%', c: 'purple', i: 'chart' }
])
const rows = computed(() => {
  if (tab.value === '审核记录') return content.auditsDone as any
  return content.audits.filter(a => (!fProf.value || a.path.includes(fProf.value)) && (!fUnit.value || a.unit.includes(fUnit.value)))
})
const cols = tab.value === '审核记录' ? [
  { title: '成果名称', key: 't', minWidth: 160, render: (r: any) => h('b', r.t) },
  { title: '完整专业路径', key: 'path', minWidth: 140 },
  { title: '报送单位', key: 'unit', width: 110 },
  { title: '审核结论', key: 'result', width: 100, render: (r: any) => h('span', { class: 'wk-tag ' + (r.result === '同意发布' ? 'g' : 'r') }, r.result) },
  { title: '审核人 / 时间', key: 'by', width: 150 },
  { title: '审核意见', key: 'opinion', minWidth: 180 }
] : [
  { title: '成果名称', key: 't', minWidth: 160, render: (r: AuditItem) => h('div', [h('b', r.t), h('div', { class: 'sub' }, r.id)]) },
  { title: '完整专业路径', key: 'path', minWidth: 140 },
  { title: '报送单位 / 完成人', key: 'unit', minWidth: 100 },
  { title: '资源类型', key: 'cat', width: 90 },
  { title: '提交时间', key: 'date', width: 100 },
  { title: '状态', key: 'status', width: 80, render: (r: AuditItem) => h('span', { class: 'wk-tag b' }, r.status) },
  { title: '操作', key: 'op', width: 120, render: (r: AuditItem) => h('div', { class: 'ops' }, [
      h('a', { class: 'op', onClick: () => msg.info('预览（原型演示）') }, '预览'),
      h('a', { class: 'op', onClick: () => openAudit(r) }, '审核')
    ]) }
]
function apply() {}
function reset() { fProf.value = ''; fUnit.value = '' }
function openAudit(r: AuditItem) { msg.success('已同意发布：' + r.t) }
</script>

