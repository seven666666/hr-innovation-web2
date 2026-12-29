<!--
  MobileTabbar.vue — 移动端底部导航
  职责：在手机断点下提供首页 / 成果库 / 我的三个一级入口，并按路由高亮当前项
  依赖：useRoute、useRouter（路由）；对外 props：无；对外 emits：无
-->
<template>
  <!-- ---- 导航项 ---- -->
  <nav class="mobile-tabbar">
    <div class="mt-item" :class="{ on: $route.path === '/' }" @click="go('/')">
      <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.9"><path d="M3 10.5 12 3l9 7.5V21a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/></svg>
      <span>首页</span>
    </div>
    <div class="mt-item" :class="{ on: isCat }" @click="go('/list/xiaogai')">
      <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.9"><path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v16H6.5A2.5 2.5 0 0 0 4 21.5z"/><path d="M4 5.5v16M8 7.5h7M8 11.5h5"/></svg>
      <span>成果库</span>
    </div>
    <div class="mt-item" :class="{ on: isMine }" @click="go('/mine/profile')">
      <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.9"><circle cx="12" cy="8" r="3.6"/><path d="M4.5 20.5a7.5 7.5 0 0 1 15 0"/></svg>
      <span>我的</span>
    </div>
  </nav>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'

// ---- 选中判定 ----
const route = useRoute()
const router = useRouter()
// 详情页与搜索结果都归属于成果库层级，个人中心与系统管理都归我的层级
const isCat = computed(() => route.path.startsWith('/list') || route.path.startsWith('/detail') || route.path === '/search')
const isMine = computed(() => route.path.startsWith('/mine') || route.path.startsWith('/admin'))
function go(p: string) { router.push(p) }
// ---- /选中判定 ----
</script>

<style scoped lang="scss">
/* ---- 底部导航 ---- */
.mobile-tabbar { display: none; }
@include phone {
  .mobile-tabbar { display: flex; position: fixed; left: 0; right: 0; bottom: 0; background: #fff;
    border-top: 1px solid var(--line); padding: 6px 6px calc(6px + env(safe-area-inset-bottom));
    box-shadow: 0 -2px 10px rgba(15,40,80,.04); z-index: 50; }
  .mt-item { flex: 1; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 3px;
    padding: 2px 0; font-size: 10.5px; color: var(--t3); line-height: 1.2; border-radius: 8px; }
  .mt-item.on { color: var(--brand); font-weight: 600; }
}
</style>
