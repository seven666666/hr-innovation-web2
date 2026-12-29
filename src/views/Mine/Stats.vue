<!--
  Stats.vue — 统计与分析
  职责：按单位与年度口径展示报送/发布统计图表，并提供按矿点或片区聚合的统计明细
  依赖：KpiCards（指标卡）/ ChartBars（柱状图）/ ChartDonut（环形图）/ NDataTable（表格）/ useContentStore（内容仓库）
-->
<template>
  <div class="mine-page">
    <!-- ---- 页头 ---- -->
    <h1 class="mp-title">统计与分析</h1>
    <KpiCards :items="kpis" />
    <!-- ---- 筛选工具 ---- -->
    <div class="mp-panel">
      <div class="mp-tabs">
        <button v-for="t in tabs" :key="t" :class="{ on: tab === t }" @click="tab = t">{{ t }}</button>
        <div class="mp-actions" v-if="tab === '统计明细'">
          <label class="rd-radio"><input type="radio" name="dim" :checked="dim === 'mine'" @change="dim = 'mine'" /> 按矿点</label>
          <label class="rd-radio"><input type="radio" name="dim" :checked="dim === 'area'" @change="dim = 'area'" /> 按区</label>
        </div>
      </div>
      <template v-if="tab === '统计口径'">
        <div class="filters">
          <span class="filter-field"><span>单位</span>
            <select v-model="unitSel">
              <option value="0104">华荣公司（全部）</option><option value="area-1">攀枝花片区</option>
              <option value="area-2">广元片区</option><option value="mine-1">大宝顶煤矿</option><option value="mine-2">花山煤矿</option>
            </select></span>
          <span class="filter-field"><span>年度</span><select v-model="year"><option>2026</option><option>2025</option></select></span>
        </div>
        <!-- ---- 统计图表 ---- -->
        <div class="charts">
          <div class="chart-card">
            <div class="cc-head"><h3>各单位报送量 / 发布量</h3><span class="cc-sub">上：发布量（粗）&emsp;下：报送量（细）；图表展示上方所选单位的下一级</span></div>
            <ChartBars :bars="unitBars" />
          </div>
          <div class="chart-card">
            <div class="cc-head"><h3>资源类型分布</h3><span class="cc-sub">共 94 项</span></div>
            <div class="donut-row">
              <ChartDonut value="42%" label="小改小革" color="#0066CC" :seg="42" />
              <ChartDonut value="31%" label="维修视频" color="#08979C" :seg="31" />
              <ChartDonut value="27%" label="其它" color="#722ED1" :seg="27" />
            </div>
          </div>
          <div class="chart-card">
            <div class="cc-head"><h3>浏览量 / 视频播放量排行</h3><span class="cc-sub">TOP 5</span></div>
            <div v-for="(r, i) in topViews" :key="i" class="rank-row">
              <span class="rk">{{ i + 1 }}</span><b>{{ r.t }}</b><em>{{ r.views }}</em>
            </div>
          </div>
        </div>
      </template>
      <!-- ---- 统计明细 ---- -->
      <template v-else>
        <div class="detail-tip">统计结果以上方筛选为准 · 按最近发布时间倒序</div>
        <n-data-table :columns="detailCols" :data="detailRows" :pagination="{ pageSize: 8 }" size="small" :row-key="(r: StatRow) => r.id || r.t" />
      </template>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'
import { NDataTable } from 'naive-ui'
import type { DataTableColumns } from 'naive-ui'
import KpiCards from '@/components/KpiCards.vue'
import ChartBars from '@/components/ChartBars.vue'
import ChartDonut from '@/components/ChartDonut.vue'
import { useContentStore } from '@/stores/content'

// ---- 类型 ----
/** 统计明细行：按矿点或片区聚合；id / t 与其它列表共用行主键取值口径，明细行通常不填 */
interface StatRow { name: string; rep: number; pub: number; views: number; last: string; id?: string; t?: string }
// ---- /类型 ----

// ---- 状态 ----
const content = useContentStore()
const tab = ref('统计口径')
const tabs = ['统计口径', '统计明细']
const dim = ref('mine')
const unitSel = ref('0104')
const year = ref('2026')
// ---- /状态 ----

// ---- 计算属性 ----
const kpis = computed(() => [
  { l: '本年报送', v: 94, c: 'blue', i: 'chart' },
  { l: '本年发布', v: 76, c: 'green', i: 'check' },
  { l: '平均审核时长', v: '1.8 天', c: 'orange', i: 'clock' }
])
const unitBars = computed(() => [
  { name: '攀枝花片区', pub: 52, rep: 68 },
  { name: '广元片区', pub: 18, rep: 26 },
  { name: '总部片区', pub: 9, rep: 12 },
  { name: '达州片区', pub: 6, rep: 8 }
])
const topViews = computed(() => Object.values(content.items).flat().sort((a, b) => (b.views || 0) - (a.views || 0)).slice(0, 5))
// ---- /计算属性 ----

// ---- 明细表 ----
// 矿点口径与片区口径行集合不同，排序统一按最近发布时间倒序
const detailRows = computed<StatRow[]>(() => {
  const mineRows = [
    { name: '大宝顶煤矿', rep: 26, pub: 20, views: 3200, last: '2026-09-15' },
    { name: '花山煤矿', rep: 24, pub: 19, views: 2800, last: '2026-09-12' },
    { name: '代池坝煤矿', rep: 8, pub: 6, views: 900, last: '2026-09-10' },
    { name: '华荣总部', rep: 12, pub: 9, views: 1500, last: '2026-09-02' },
    { name: '石板选煤发电厂', rep: 6, pub: 5, views: 700, last: '2026-08-28' },
    { name: '渡市煤电', rep: 4, pub: 3, views: 500, last: '2026-08-20' }
  ]
  const areaRows = [
    { name: '攀枝花片区', rep: 52, pub: 40, views: 6200, last: '2026-09-15' },
    { name: '广元片区', rep: 22, pub: 17, views: 2400, last: '2026-09-10' },
    { name: '总部片区', rep: 12, pub: 9, views: 1500, last: '2026-09-02' },
    { name: '达州片区', rep: 8, pub: 6, views: 900, last: '2026-08-28' }
  ]
  return (dim.value === 'mine' ? mineRows : areaRows).sort((a, b) => b.last.localeCompare(a.last))
})
const detailCols: DataTableColumns<StatRow> = [
  { title: dim.value === 'mine' ? '矿点' : '片区', key: 'name', width: 140 },
  { title: '报送量', key: 'rep', width: 90 },
  { title: '发布量', key: 'pub', width: 90 },
  { title: '浏览量', key: 'views', width: 100 },
  { title: '最近发布时间', key: 'last', width: 110 }
]
// ---- /明细表 ----
</script>

<style scoped lang="scss">
/* ---- 标签工具栏 ---- */
.mp-actions { display: flex; gap: 12px; }
.rd-radio { font-size: 12px; color: var(--t2); display: flex; align-items: center; gap: 4px; cursor: pointer; }
/* ---- 图表卡片 ---- */
.charts { display: grid; grid-template-columns: repeat(2, minmax(0,1fr)); gap: 12px; padding: 14px; }
.chart-card { min-width: 0; border: 1px solid var(--line); border-radius: var(--r-lg); padding: 12px 14px; }
.cc-head { display: flex; justify-content: space-between; align-items: center; gap: 8px; margin-bottom: 10px; }
.cc-head h3 { font-size: 13.5px; }
.cc-sub { font-size: 11px; color: var(--t4); }
.donut-row { display: flex; justify-content: space-around; }
.rank-row { display: flex; align-items: center; gap: 10px; padding: 7px 0; border-bottom: 1px dashed var(--line2); }
.rank-row .rk { width: 20px; height: 20px; border-radius: 6px; background: var(--subtle); display: flex; align-items: center; justify-content: center; font-size: 11px; color: var(--t3); }
.rank-row b { flex: 1; min-width: 0; font-size: 12.5px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.rank-row em { font-style: normal; font-size: 12px; color: var(--t2); }
/* ---- 明细提示 ---- */
.detail-tip { padding: 10px 14px; font-size: 11px; color: var(--t4); }
/* ---- 响应式 ---- */
@include tablet { .charts { grid-template-columns: minmax(0,1fr); } }
@include phone { .charts { padding: 10px; } }
</style>
