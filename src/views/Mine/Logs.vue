<!--
  Logs.vue — 日志与审计
  职责：按操作类型、操作人与关键词筛选平台操作日志，展示结果与备注并支持导出
  依赖：KpiCards（指标卡）/ NDataTable（表格）/ useContentStore（内容仓库）/ useMessage（轻提示）
-->
<template>
  <div class="mine-page">
    <!-- ---- 页头 ---- -->
    <h1 class="mp-title">日志与审计</h1>
    <KpiCards :items="kpis" />
    <!-- ---- 筛选工具 ---- -->
    <div class="mp-panel">
      <div class="filters">
        <span class="filter-field"><span>操作类型</span>
          <select v-model="fAct"><option value="">全部类型</option><option v-for="a in acts" :key="a" :value="a">{{ a }}</option></select></span>
        <span class="filter-field"><span>操作人</span><input v-model="fWho" placeholder="操作人" @keydown.enter="apply" /></span>
        <span class="filter-field"><span>关键词</span><input v-model="fKw" placeholder="对象 / IP" @keydown.enter="apply" /></span>
        <button class="filter-search" @click="apply">
          <svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" stroke-width="2.4"><circle cx="11" cy="11" r="7"/><path d="m21 21-4-4"/></svg>搜索
        </button>
        <button class="filter-reset" @click="reset">
          <svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/></svg>重置
        </button>
        <div class="mp-actions"><button class="filter-search" @click="msg.success('日志已导出（原型演示）')">导出</button></div>
      </div>
      <!-- ---- 日志列表 ---- -->
      <n-data-table :columns="cols" :data="rows" :pagination="{ pageSize: 10 }" size="small" :row-key="(r: LogItem) => r.time + r.obj" />
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, ref, h } from 'vue'
import { NDataTable, useMessage } from 'naive-ui'
import type { DataTableColumns } from 'naive-ui'
import { useContentStore } from '@/stores/content'
import KpiCards from '@/components/KpiCards.vue'
import type { LogItem } from '@/mock/data'

// ---- 状态 ----
const msg = useMessage()
const content = useContentStore()
const fAct = ref('')
const fWho = ref('')
const fKw = ref('')
const acts = ['登录', '报送', '审核', '撤回', '修改', '下架', '预览', '播放']
// ---- /状态 ----

// ---- 计算属性 ----
const kpis = computed(() => [
  { l: '今日日志', v: 8, c: 'blue', i: 'chart' },
  { l: '登录', v: content.logs.filter(l => l.act === '登录').length, c: 'green', i: 'check' },
  { l: '异常记录', v: content.logs.filter(l => l.res === '失败').length, c: 'orange', i: 'clock' }
])
const rows = computed(() => content.logs.filter(l =>
  (!fAct.value || l.act === fAct.value) &&
  (!fWho.value || l.who.includes(fWho.value)) &&
  (!fKw.value || (l.obj + l.ip + l.note).includes(fKw.value))))
// ---- /计算属性 ----

// ---- 表格列 ----
const cols: DataTableColumns<LogItem> = [
  { title: '时间', key: 'time', width: 150 },
  { title: '操作人', key: 'who', width: 90 },
  { title: '角色', key: 'role', minWidth: 130 },
  { title: '操作类型', key: 'act', width: 80 },
  { title: '对象', key: 'obj', minWidth: 150 },
  { title: 'IP', key: 'ip', width: 120 },
  { title: '结果', key: 'res', width: 70, render: (l: LogItem) => h('span', { class: 'wk-tag ' + (l.res === '成功' ? 'g' : 'r') }, l.res) },
  { title: '备注', key: 'note', minWidth: 200 }
]
// ---- /表格列 ----

// ---- 筛选动作 ----
function apply() {}
function reset() { fAct.value = ''; fWho.value = ''; fKw.value = '' }
// ---- /筛选动作 ----
</script>

