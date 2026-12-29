<!--
  IconLink.vue — 行内图标按钮
  职责：按 type 渲染上下移 / 删除 / 搜索 / 重置的线性图标，可选文案与灰化、危险两种状态
  依赖：无（纯展示）；对外 props：type（图标类型）、size（图标尺寸）、label（文案）、dim（灰化）、dan（危险色）；对外 emits：click（点击）
-->
<template>
  <!-- ---- 图标与文案 ---- -->
  <span class="icon-link" :class="{ dim, dan }" @click="$emit('click')">
    <svg viewBox="0 0 24 24" :width="size" :height="size" fill="none" stroke="currentColor" stroke-width="2.2">
      <path v-if="type==='up'" d="m18 15-6-6-6 6"/>
      <path v-else-if="type==='down'" d="m6 9 6 6 6-6"/>
      <path v-else-if="type==='del'" d="M3 6h18M8 6V4h8v2m1 0-1 14H8L7 6"/>
      <template v-else-if="type==='search'">
        <path d="m21 21-4-4"/><circle cx="11" cy="11" r="7"/>
      </template>
      <template v-else-if="type==='reset'">
        <path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/>
      </template>
    </svg>
    <span v-if="label">{{ label }}</span>
  </span>
</template>

<script setup lang="ts">
// ---- 交互契约 ----
defineProps({
  type: { type: String, default: 'up' },
  size: { type: Number, default: 14 },
  label: { type: String, default: '' },
  dim: { type: Boolean, default: false },
  dan: { type: Boolean, default: false }
})
defineEmits(['click'])
// ---- /交互契约 ----
</script>

<style scoped>
/* ---- 按钮骨架 ---- */
.icon-link { display: inline-flex; align-items: center; gap: 5px; color: var(--brand);
  padding: 4px 7px; border-radius: var(--r-sm); cursor: pointer; transition: background var(--dur) var(--ease), transform var(--dur) var(--ease); }
.icon-link:hover { background: var(--brand-bg); }
.icon-link:active { transform: scale(.95); }
/* ---- 状态修饰 ---- */
.icon-link.dim { color: var(--t3); }
.icon-link.dim:hover { color: var(--brand); }
.icon-link.dan { color: var(--danger-text); }
.icon-link.dan:hover { background: #FDECEC; }
</style>
