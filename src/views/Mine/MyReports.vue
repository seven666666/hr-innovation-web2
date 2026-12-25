<template>
  <div class="mine-page">
    <h1 class="mp-title">我的报送</h1>
    <KpiCards :items="kpis" />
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
      <n-data-table :columns="cols" :data="rows" :pagination="{ pageSize: 8 }" size="small" :row-key="r => r.id" />
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, ref, h } from 'vue'
import { NDataTable, useMessage } from 'naive-ui'
import { useContentStore } from '@/stores/content'
import KpiCards from '@/components/KpiCards.vue'
import type { ReportItem } from '@/mock/data'

const msg = useMessage()
const content = useContentStore()
const tab = ref('报送记录')
const tabs = ['报送记录']
const fState = ref('')
const fKw = ref('')
const states = ['提交中', '待审核', '已发布', '未通过', '异常', '已下架']
const kpis = computed(() => [
  { l: '累计报送', v: content.reports.length, c: 'blue', i: 'chart' },
  { l: '待审核', v: content.reports.filter(r => r.status === '待审核').length, c: 'orange', i: 'clock' },
  { l: '已发布', v: content.reports.filter(r => r.status === '已发布').length, c: 'green', i: 'check' },
  { l: '未通过', v: content.reports.filter(r => r.status === '未通过').length, c: 'purple', i: 'chart' }
])
const rows = computed(() => content.reports.filter(r =>
  (!fState.value || r.status === fState.value) &&
  (!fKw.value || (r.t + r.id).includes(fKw.value))))
const cols = [
  { title: '成果名称', key: 't', minWidth: 180, render: (r: ReportItem) => h('div', [h('b', r.t), h('div', { class: 'sub' }, r.id + ' · ' + r.cat)]) },
  { title: '专业', key: 'prof', width: 90 },
  { title: '报送单位', key: 'unit', width: 110 },
  { title: '报送人', key: 'person', width: 80 },
  { title: '时间', key: 'date', width: 100 },
  { title: '状态', key: 'status', width: 90, render: (r: ReportItem) => h('span', { class: 'wk-tag ' + statusCls(r.status) }, r.status) },
  { title: '操作', key: 'op', width: 140, render: (r: ReportItem) => h('div', { class: 'ops' }, [
      h('a', { class: 'op', onClick: () => msg.info('查看详情（原型演示）') }, '详情'),
      r.status === '待审核' ? h('a', { class: 'op dan', onClick: () => withdraw(r) }, '撤回') : null
    ]) }
]
function statusCls(s: string) { return s === '已发布' ? 'g' : s === '未通过' || s === '异常' ? 'r' : 'b' }
function apply() {}
function reset() { fState.value = ''; fKw.value = '' }
function withdraw(r: ReportItem) { r.status = '未通过'; msg.success('已撤回，进入未通过终态') }
</script>

