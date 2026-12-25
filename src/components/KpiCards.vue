<template>
  <div class="kpi-cards">
    <div v-for="k in items" :key="k.l" class="kpi" :class="'k-' + (k.c || 'blue')">
      <div class="kpi-body">
        <span class="kpi-label">{{ k.l }}</span>
        <b class="kpi-val">{{ k.v }}</b>
      </div>
      <div class="kpi-ico">
        <svg viewBox="0 0 24 24" :width="16" :height="16" fill="none" stroke="currentColor" stroke-width="1.9">
          <path v-if="k.i==='clock'" d="M12 8v4l3 2"/><circle v-if="k.i==='clock'" cx="12" cy="12" r="9"/>
          <path v-else-if="k.i==='check'" d="M9 11l3 3 8-8"/><path v-else-if="k.i==='check'" d="M20 12v7a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h9"/>
          <path v-else-if="k.i==='chart'" d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>
          <path v-else-if="k.i==='down'" d="M3 6h18M8 6V4h8v2M6 6l1 14h10l1-14"/>
        </svg>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
defineProps({ items: { type: Array as () => any[], default: () => [] } })
</script>

<style scoped lang="scss">
.kpi-cards { display: grid; grid-template-columns: repeat(4, minmax(0,1fr)); gap: 12px; margin-bottom: 14px; }
.kpi { background: var(--card); border: 1px solid var(--line); border-radius: var(--r-lg);
  padding: 8px 12px; display: flex; align-items: center; justify-content: space-between; gap: 10px;
  box-shadow: var(--shadow-sm); transition: transform var(--dur) var(--ease), box-shadow var(--dur) var(--ease); }
.kpi:hover { transform: translateY(-1px); box-shadow: var(--shadow-md); }
.kpi-label { display: block; font-size: 12px; color: var(--t3); margin-bottom: 2px; }
.kpi-val { font-size: 19px; font-weight: 700; color: var(--t1); font-variant-numeric: tabular-nums; }
.kpi-ico { width: 30px; height: 30px; border-radius: 9px; display: flex; align-items: center; justify-content: center; flex-shrink: 0; }
.k-blue .kpi-ico { background: var(--brand-bg); color: var(--brand-active); }
.k-orange .kpi-ico { background: #FFF7ED; color: #B45309; }
.k-green .kpi-ico { background: #F0FDF4; color: #16A34A; }
.k-purple .kpi-ico { background: #F5F3FF; color: #6D28D9; }
@include phone { .kpi-cards { grid-template-columns: repeat(2, minmax(0,1fr)); gap: 8px; } }
</style>
