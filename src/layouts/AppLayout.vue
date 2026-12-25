<template>
  <div class="app-shell">
    <SiteHeader />
    <main class="app-main"><router-view /></main>
    <MobileTabbar />
  </div>
</template>

<script setup lang="ts">
import SiteHeader from './SiteHeader.vue'
import MobileTabbar from './MobileTabbar.vue'
</script>

<style scoped lang="scss">
.app-shell { display: flex; flex-direction: column; min-height: 100vh; }
.app-main { flex: 1; width: 100%; min-width: 0; }
@include phone {
  .app-main { padding-bottom: calc(var(--tabbar-h) + env(safe-area-inset-bottom)); }
}
</style>
