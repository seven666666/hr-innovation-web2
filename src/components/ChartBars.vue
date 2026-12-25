<template>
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
defineProps({ bars: { type: Array as () => { name: string; pub: number; rep: number }[], default: () => [] } })
function pct(v: number) { return Math.max(v > 0 ? v / 200 * 100 : 4, 4) }
</script>

<style scoped lang="scss">
.chart-bars { display: flex; gap: 12px; align-items: flex-end; height: 220px; padding: 0 8px; }
.cb-item { flex: 1; display: flex; flex-direction: column; align-items: center; gap: 6px; height: 100%; }
.cb-bars { flex: 1; width: 100%; display: flex; align-items: flex-end; justify-content: center; gap: 5px; }
.cb-pub { width: 20px; background: var(--brand); border-radius: 3px 3px 0 0; min-height: 4px; }
.cb-rep { width: 20px; background: #7DD3FC; border-radius: 3px 3px 0 0; min-height: 4px; }
.cb-name { font-size: 12px; color: var(--t2); white-space: nowrap; }
@include phone {
  .chart-bars { overflow-x: auto; gap: 8px; padding: 0 4px; }
  .cb-item { min-width: 42px; }
  .cb-pub, .cb-rep { width: 16px; }
}
</style>
