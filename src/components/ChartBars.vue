<!--
  ChartBars.vue — 报送与发布双柱对比图
  职责：按栏目渲染发布量 / 报送量的双柱纵向对比，柱高按固定量程换算
  依赖：无（纯展示）；对外 props：bars（柱数据 name / pub / rep）；对外 emits：无
-->
<template>
  <!-- ---- 双柱图体 ---- -->
  <div class="chart-bars">
    <div v-for="b in bars" :key="b.name" class="cb-item">
      <div class="cb-bars">
        <div class="cb-pub" :style="{ height: pct(b.pub) + '%' }" :title="b.name + ' 发布量 ' + b.pub"></div>
        <div class="cb-rep" :style="{ height: pct(b.rep) + '%' }" :title="b.name + ' 报送量 ' + b.rep"></div>
      </div>
      <span class="cb-name">{{ b.name }}</span>
    </div>
  </div>
</template>

<script setup lang="ts">
// ---- 柱数据 ----
defineProps({ bars: { type: Array as () => { name: string; pub: number; rep: number }[], default: () => [] } })
// ---- /柱数据 ----

// ---- 柱高换算 ----
// 量程固定 200 条，最高不超 100%；有值的最小 4% 保证柱体可见，零值同样保留 4% 占位
function pct(v: number) { return Math.max(v > 0 ? v / 200 * 100 : 4, 4) }
// ---- /柱高换算 ----
</script>

<style scoped lang="scss">
/* ---- 柱体骨架 ---- */
.chart-bars { display: flex; gap: 12px; align-items: flex-end; height: 220px; padding: 0 8px; }
.cb-item { flex: 1; display: flex; flex-direction: column; align-items: center; gap: 6px; height: 100%; }
.cb-bars { flex: 1; width: 100%; display: flex; align-items: flex-end; justify-content: center; gap: 5px; }
.cb-pub { width: 20px; background: var(--brand); border-radius: 3px 3px 0 0; min-height: 4px; }
.cb-rep { width: 20px; background: #7DD3FC; border-radius: 3px 3px 0 0; min-height: 4px; }
.cb-name { font-size: 12px; color: var(--t2); white-space: nowrap; }
/* ---- 移动端断点 ---- */
@include phone {
  .chart-bars { overflow-x: auto; gap: 8px; padding: 0 4px; }
  .cb-item { min-width: 42px; }
  .cb-pub, .cb-rep { width: 16px; }
}
</style>
