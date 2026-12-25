<template>
  <img :src="src" :alt="alt" loading="lazy" />
</template>

<script setup lang="ts">
import { computed } from 'vue'

// 与原型 COVER_PHOTOS 一致：type → 封面图
const MAP: Record<string, string> = {
  belt: new URL('@/assets/cover-belt.jpg', import.meta.url).href,
  support: new URL('@/assets/cover-face.jpg', import.meta.url).href,
  fan: new URL('@/assets/cover-tech.jpg', import.meta.url).href,
  drill: new URL('@/assets/cover-electric.jpg', import.meta.url).href,
  cable: new URL('@/assets/cover-electric.jpg', import.meta.url).href,
  spray: new URL('@/assets/cover-tech.jpg', import.meta.url).href,
  drawing: new URL('@/assets/cover-design.jpg', import.meta.url).href,
  rule: new URL('@/assets/cover-rule.jpg', import.meta.url).href
}
const props = defineProps({ type: { type: String, default: 'belt' }, alt: { type: String, default: '' } })
const src = computed(() => MAP[props.type] || new URL('@/assets/hero-mine.jpg', import.meta.url).href)
</script>
