<!--
  KpiCards.vue — 指标卡宫格
  职责：以四列宫格渲染运营指标（标签 + 数值 + 主题图标），只做展示不做取数
  依赖：无（纯展示）；对外 props：items（指标数组 l / v / c / i）；对外 emits：无
-->
<template>
  <!-- ---- 指标宫格 ---- -->
  <div class="kpi-cards">
    <div v-for="k in items" :key="k.l" class="kpi" :class="'k-' + (k.c || 'blue')">
      <div class="kpi-body">
        <span class="kpi-label">{{ k.l }}</span>
        <b class="kpi-val">{{ k.v }}</b>
      </div>
      <div class="kpi-ico">
        <svg viewBox="0 0 24 24" :width="16" :height="16" fill="none" stroke="currentColor" stroke-width="1.9">
          <template v-if="k.i==='clock'">
            <path d="M12 8v4l3 2"/><circle cx="12" cy="12" r="9"/>
          </template>
          <template v-else-if="k.i==='check'">
            <path d="M9 11l3 3 8-8"/><path d="M20 12v7a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h9"/>
          </template>
          <path v-else-if="k.i==='chart'" d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>
          <path v-else-if="k.i==='down'" d="M3 6h18M8 6V4h8v2M6 6l1 14h10l1-14"/>
        </svg>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
// ---- 数据结构 ----
// 字段沿用内容侧简称命名：l 标签、v 数值、c 主题色、i 图标
interface KpiItem { l: string; v: string | number; c?: string; i?: string }
defineProps({ items: { type: Array as () => KpiItem[], default: () => [] } })
// ---- /数据结构 ----
</script>

<style scoped lang="scss">
/* ---- 宫格骨架 ---- */
.kpi-cards { display: grid; grid-template-columns: repeat(4, minmax(0,1fr)); gap: 12px; margin-bottom: 14px; }
.kpi { background: var(--card); border: 1px solid var(--line); border-radius: var(--r-lg);
  padding: 8px 12px; display: flex; align-items: center; justify-content: space-between; gap: 10px;
  box-shadow: var(--shadow-sm); transition: transform var(--dur) var(--ease), box-shadow var(--dur) var(--ease); }
.kpi:hover { transform: translateY(-1px); box-shadow: var(--shadow-md); }
.kpi-label { display: block; font-size: 12px; color: var(--t3); margin-bottom: 2px; }
.kpi-val { font-size: 19px; font-weight: 700; color: var(--t1); font-variant-numeric: tabular-nums; }
.kpi-ico { width: 30px; height: 30px; border-radius: 9px; display: flex; align-items: center; justify-content: center; flex-shrink: 0; }
/* ---- 主题配色 ---- */
.k-blue .kpi-ico { background: var(--brand-bg); color: var(--brand-active); }
.k-orange .kpi-ico { background: #FFF7ED; color: #B45309; }
.k-green .kpi-ico { background: #F0FDF4; color: #16A34A; }
.k-purple .kpi-ico { background: #F5F3FF; color: #6D28D9; }
/* ---- 移动端断点 ---- */
@include phone { .kpi-cards { grid-template-columns: repeat(2, minmax(0,1fr)); gap: 8px; } }
</style>
