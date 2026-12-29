<!--
  AppLayout.vue — 全站应用外壳
  职责：组合页头、路由出口、移动端底部导航，并叠加全局水印
  依赖：SiteHeader（站点页头）/ MobileTabbar（移动端底部导航）/ useContentStore（内容仓库）/ useUserStore（用户仓库）/ ORG_INDEX（组织编码索引）
-->
<template>
  <!-- ---- 页面骨架 ---- -->
  <div class="app-shell">
    <SiteHeader />
    <main class="app-main"><router-view /></main>
    <MobileTabbar />
    <!-- ---- 全局水印 ---- -->
    <div
      v-if="content.watermarkText"
      class="global-watermark"
      aria-hidden="true"
    >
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
  import { computed, onBeforeUnmount, onMounted, ref } from 'vue';
  import SiteHeader from './SiteHeader.vue';
  import MobileTabbar from './MobileTabbar.vue';
  import { useContentStore } from '@/stores/content';
  import { useUserStore } from '@/stores/user';
  import { ORG_INDEX } from '@/mock/orgs';

  // ---- 水印数据 ----
  const content = useContentStore();
  const user = useUserStore();
  const userUnit = computed(() => {
    const org = ORG_INDEX[user.org];
    return org?.abbr || org?.name || '华荣公司';
  });
  // ---- /水印数据 ----

  // ---- 水印计时 ----
  // 水印只显示到分钟，时间串不带秒，分钟数变化前无需刷新
  function formatTime() {
    const d = new Date();
    const p = (n: number) => String(n).padStart(2, '0');
    return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())} ${p(d.getHours())}:${p(d.getMinutes())}`;
  }
  const currentTime = ref(formatTime());
  let timer: number | undefined;
  function clearTimer() {
    if (timer !== undefined) window.clearTimeout(timer);
    timer = undefined;
  }
  /**
   * 按整分钟对齐刷新：不使用 setInterval(60000) 是为了避免定时器累积漂移，
   * 每次取「距下一整分钟的毫秒数」再补 80ms 容错，保证水印时间与系统时间同分钟
   */
  function scheduleMinuteUpdate() {
    clearTimer();
    // 页面不可见时不挂表，避免后台标签页的定时器空转
    if (document.hidden) return;
    const delay = 60000 - (Date.now() % 60000) + 80;
    timer = window.setTimeout(() => {
      if (document.hidden) return;
      currentTime.value = formatTime();
      scheduleMinuteUpdate();
    }, delay);
  }
  // 切回前台立即补一次时间再续表，否则水印会停留在离开页面时的旧时间
  function handleVisibility() {
    if (document.hidden) {
      clearTimer();
      return;
    }
    currentTime.value = formatTime();
    scheduleMinuteUpdate();
  }
  onMounted(() => {
    document.addEventListener('visibilitychange', handleVisibility);
    scheduleMinuteUpdate();
  });
  // 卸载时清表并摘掉监听，避免外壳销毁后定时器与跨页残留的 visibilitychange 回调继续生效
  onBeforeUnmount(() => {
    clearTimer();
    document.removeEventListener('visibilitychange', handleVisibility);
  });
  // ---- /水印计时 ----
</script>

<style scoped lang="scss">
  /* ---- 外壳布局 ---- */
  .app-shell {
    display: flex;
    flex-direction: column;
    min-height: 100vh;
  }
  .app-main {
    flex: 1;
    width: 100%;
    min-width: 0;
  }
  /* ---- 全局水印 ---- */
  .global-watermark {
    position: fixed;
    inset: 0;
    z-index: 10000;
    overflow: hidden;
    pointer-events: none;
  }
  .watermark-grid {
    position: absolute;
    inset: -45%;
    display: grid;
    grid-template-columns: repeat(2, 580px);
    gap: 190px 180px;
    align-content: center;
    justify-content: center;
    transform: rotate(-24deg);
    opacity: 0.055;
  }
  .watermark-item {
    display: flex;
    flex-direction: column;
    gap: 9px;
    color: #161719;
    white-space: nowrap;
    text-align: center;
  }
  .watermark-item b {
    font-size: 20px;
    font-weight: 700;
  }
  .watermark-item em {
    font-style: normal;
    font-size: 16px;
    font-weight: 500;
  }
  @include phone {
    .app-main {
      padding-bottom: calc(var(--tabbar-h) + env(safe-area-inset-bottom));
    }
    .watermark-grid {
      grid-template-columns: minmax(0, 270px);
      gap: 118px 0;
      opacity: 0.05;
    }
    .watermark-item {
      max-width: 270px;
      white-space: normal;
    }
    .watermark-item b {
      font-size: 13px;
      line-height: 1.4;
    }
    .watermark-item em {
      font-size: 10px;
      line-height: 1.4;
      white-space: normal;
      overflow-wrap: anywhere;
    }
  }
</style>
