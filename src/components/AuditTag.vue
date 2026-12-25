<template>
  <span class="audit-tag" :class="status">
    <i></i>{{ label }}
  </span>
</template>

<script setup lang="ts">
import { computed } from 'vue'

const props = defineProps({ status: { type: String, default: 'none' } })
const label = computed(() => props.status === 'ok' ? '已配置' : props.status === 'inherit' ? '依赖上级审核' : '未配置')
</script>

<style scoped>
.audit-tag { display: inline-flex; align-items: center; gap: 4px; padding: 1px 7px; border-radius: 4px; font-size: 11px; font-weight: 500; border: 1px solid transparent; }
.audit-tag i { width: 5px; height: 5px; border-radius: 50%; background: currentColor; }
.ok { background: #F0FDF4; color: var(--success-text); border-color: #BBF7D0; }
.inherit { background: #FFFBEB; color: var(--warning-text); border-color: #FDE68A; }
.none { background: #FEF2F2; color: var(--danger-text); border-color: #FECACA; }
</style>
