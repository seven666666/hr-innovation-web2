<template>
  <span class="icon-link" :class="{ dim, dan }" @click="$emit('click')">
    <svg viewBox="0 0 24 24" :width="size" :height="size" fill="none" stroke="currentColor" stroke-width="2.2">
      <path v-if="type==='up'" d="m18 15-6-6-6 6"/>
      <path v-else-if="type==='down'" d="m6 9 6 6 6-6"/>
      <path v-else-if="type==='del'" d="M3 6h18M8 6V4h8v2m1 0-1 14H8L7 6"/>
      <path v-else-if="type==='search'" d="m21 21-4-4"/><circle v-else-if="type==='search'" cx="11" cy="11" r="7"/>
      <path v-else-if="type==='reset'" d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path v-else-if="type==='reset'" d="M3 3v5h5"/>
    </svg>
    <span v-if="label">{{ label }}</span>
  </span>
</template>

<script setup lang="ts">
defineProps({
  type: { type: String, default: 'up' },
  size: { type: Number, default: 14 },
  label: { type: String, default: '' },
  dim: { type: Boolean, default: false },
  dan: { type: Boolean, default: false }
})
defineEmits(['click'])
</script>

<style scoped>
.icon-link { display: inline-flex; align-items: center; gap: 5px; color: var(--brand);
  padding: 4px 7px; border-radius: var(--r-sm); cursor: pointer; transition: background var(--dur) var(--ease), transform var(--dur) var(--ease); }
.icon-link:hover { background: var(--brand-bg); }
.icon-link:active { transform: scale(.95); }
.icon-link.dim { color: var(--t3); }
.icon-link.dim:hover { color: var(--brand); }
.icon-link.dan { color: var(--danger-text); }
.icon-link.dan:hover { background: #FDECEC; }
</style>
