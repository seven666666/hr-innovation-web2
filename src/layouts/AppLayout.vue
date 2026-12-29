<template>
  <div class="app-shell">
    <SiteHeader />
    <main class="app-main"><router-view /></main>
    <MobileTabbar />
    <div v-if="content.watermarkText" class="global-watermark" aria-hidden="true">
      <div class="watermark-grid">
        <span v-for="i in 12" :key="i" class="watermark-item">
          <b>{{ user.name }}（{{ user.acc }}） · {{ userUnit }}</b>
          <em>{{ content.watermarkText }} · {{ currentTime }}</em>
        </span>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
import SiteHeader from './SiteHeader.vue'
import MobileTabbar from './MobileTabbar.vue'
import { useContentStore } from '@/stores/content'
import { useUserStore } from '@/stores/user'
import { ORG_INDEX } from '@/mock/orgs'

const content = useContentStore()
const user = useUserStore()
const userUnit = computed(() => {
  const org = ORG_INDEX[user.org]
  return org?.abbr || org?.name || '华荣公司'
})
function formatTime() {
  const d = new Date()
  const p = (n: number) => String(n).padStart(2, '0')
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())} ${p(d.getHours())}:${p(d.getMinutes())}`
}
const currentTime = ref(formatTime())
let timer: number | undefined
function clearTimer() {
  if (timer !== undefined) window.clearTimeout(timer)
  timer = undefined
}
function scheduleMinuteUpdate() {
  clearTimer()
  if (document.hidden) return
  const delay = 60000 - (Date.now() % 60000) + 80
  timer = window.setTimeout(() => {
    if (document.hidden) return
    currentTime.value = formatTime()
    scheduleMinuteUpdate()
  }, delay)
}
function handleVisibility() {
  if (document.hidden) {
    clearTimer()
    return
  }
  currentTime.value = formatTime()
  scheduleMinuteUpdate()
}
onMounted(() => {
  document.addEventListener('visibilitychange', handleVisibility)
  scheduleMinuteUpdate()
})
onBeforeUnmount(() => {
  clearTimer()
  document.removeEventListener('visibilitychange', handleVisibility)
})
</script>

<style scoped lang="scss">
.app-shell { display: flex; flex-direction: column; min-height: 100vh; }
.app-main { flex: 1; width: 100%; min-width: 0; }
.global-watermark { position: fixed; inset: 0; z-index: 10000; overflow: hidden; pointer-events: none; }
.watermark-grid { position: absolute; inset: -45%; display: grid; grid-template-columns: repeat(2, 580px); gap: 190px 180px;
  align-content: center; justify-content: center; transform: rotate(-24deg); opacity: .055; }
.watermark-item { display: flex; flex-direction: column; gap: 9px; color: #161719; white-space: nowrap; text-align: center; }
.watermark-item b { font-size: 20px; font-weight: 700; }
.watermark-item em { font-style: normal; font-size: 16px; font-weight: 500; }
@include phone {
  .app-main { padding-bottom: calc(var(--tabbar-h) + env(safe-area-inset-bottom)); }
  .watermark-grid { grid-template-columns: minmax(0, 270px); gap: 118px 0; opacity: .05; }
  .watermark-item { max-width: 270px; white-space: normal; }
  .watermark-item b { font-size: 13px; line-height: 1.4; }
  .watermark-item em { font-size: 10px; line-height: 1.4; white-space: normal; overflow-wrap: anywhere; }
}
</style>
