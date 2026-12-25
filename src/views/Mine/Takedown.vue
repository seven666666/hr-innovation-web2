<template>
  <div class="mine-page">
    <h1 class="mp-title">内容下架</h1>
    <KpiCards :items="kpis" />
    <div class="mp-panel">
      <div class="mp-tabs">
        <button v-for="t in tabs" :key="t" :class="{ on: tab === t }" @click="tab = t">{{ t }}</button>
      </div>
      <div class="filters">
        <span class="filter-field"><span>发布状态</span>
          <select v-model="fState"><option value="">全部状态</option><option>已发布</option><option>已下架</option></select></span>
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
import type { DownItem } from '@/mock/data'

const msg = useMessage()
const content = useContentStore()
const tab = ref('已发布内容')
const tabs = ['已发布内容']
const fState = ref('')
const fKw = ref('')
const kpis = computed(() => [
  { l: '已发布内容', v: content.down.filter(d => d.status === '已发布').length, c: 'blue', i: 'chart' },
  { l: '已下架', v: content.down.filter(d => d.status === '已下架').length, c: 'orange', i: 'down' },
  { l: '本月下架', v: 2, c: 'purple', i: 'chart' }
])
const rows = computed(() => content.down.filter(d =>
  (!fState.value || d.status === fState.value) &&
  (!fKw.value || (d.t + d.id).includes(fKw.value))))
const cols = [
  { title: '成果名称', key: 't', minWidth: 180, render: (r: DownItem) => h('div', [h('b', r.t), h('div', { class: 'sub' }, r.id + ' · ' + r.cat)]) },
  { title: '报送单位', key: 'unit', width: 110 },
  { title: '审核部室', key: 'dept', width: 110 },
  { title: '发布时间', key: 'date', width: 100 },
  { title: '状态', key: 'status', width: 90, render: (r: DownItem) => h('span', { class: 'wk-tag ' + (r.status === '已下架' ? 'r' : 'g') }, r.status) },
  { title: '操作', key: 'op', width: 120, render: (r: DownItem) => h('div', { class: 'ops' }, [
      r.status === '已发布' ? h('a', { class: 'op dan', onClick: () => doDown(r) }, '下架') :
      h('a', { class: 'op', onClick: () => msg.info('下架原因：' + r.reason) }, '下架原因')
    ]) }
]
function apply() {}
function reset() { fState.value = ''; fKw.value = '' }
function doDown(r: DownItem) { r.status = '已下架'; r.by = '平台管理员 李工'; r.time = new Date().toLocaleString(); r.reason = '内容不适宜公开，已下架'; msg.success('已下架并通知报送单位与审核部室') }
</script>

