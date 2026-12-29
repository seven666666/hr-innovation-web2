<!--
  ChartDonut.vue — 环形指标图
  职责：以 SVG 圆环弧长占比渲染单一指标，中心叠加数值与说明
  依赖：无（纯展示）；对外 props：value（中心数值）、label（中心说明）、color（弧线色）、seg（弧长百分比）；对外 emits：无
-->
<template>
  <!-- ---- 环形图体 ---- -->
  <div class="donut">
    <svg viewBox="0 0 42 42" width="120" height="120">
      <circle cx="21" cy="21" r="15.9" fill="none" stroke="#F2F2F7" stroke-width="4.5"/>
      <circle cx="21" cy="21" r="15.9" fill="none" :stroke="color" stroke-width="4.5"
        :stroke-dasharray="`${seg} 100`" stroke-linecap="round" transform="rotate(-90 21 21)"/>
    </svg>
    <div class="donut-center"><b>{{ value }}</b><span>{{ label }}</span></div>
  </div>
</template>

<script setup lang="ts">
defineProps({ value: { type: [Number, String], default: 0 }, label: { type: String, default: '' }, color: { type: String, default: '#0066CC' }, seg: { type: Number, default: 60 } })
</script>

<style scoped>
/* ---- 环形定位 ---- */
.donut { position: relative; display: inline-flex; }
.donut-center { position: absolute; inset: 0; display: flex; flex-direction: column; align-items: center; justify-content: center; }
.donut-center b { font-size: 18px; color: var(--t1); }
.donut-center span { font-size: 11px; color: var(--t3); }
</style>
