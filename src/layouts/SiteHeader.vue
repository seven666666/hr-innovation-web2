<!--
  SiteHeader.vue — 站点页头
  职责：渲染品牌标识、栏目导航、全局搜索框与用户菜单，并按当前路由高亮栏目
  依赖：UserMenu（用户菜单）/ CATS（栏目字典）/ useRoute、useRouter（路由）；对外 props：无；对外 emits：无
-->
<template>
  <!-- ---- 页头内容 ---- -->
  <header class="site-header">
    <div class="sh-inner">
      <div class="brand" @click="goHome">
        <div class="brand-logo">
          <svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="#fff" stroke-width="2"><path d="M3 21h18M5 21V8l7-5 7 5v13M9 21v-6h6v6"/></svg>
        </div>
        <div class="brand-txt">
          <b class="brand-full">华荣公司职工创新成果展示平台</b>
          <b class="brand-short">华荣创新成果</b>
          <span class="brand-en">HUARONG INNOVATION PLATFORM</span>
        </div>
      </div>
      <nav class="main-nav">
        <a v-for="c in navList" :key="c.cat" :class="{ on: curCat === c.cat }"
           @click.prevent="goCat(c.cat)">{{ c.name }}</a>
      </nav>
      <div class="top-search">
        <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2">
          <circle cx="11" cy="11" r="7"/><path d="m21 21-4-4"/></svg>
        <input placeholder="搜索全部资源" @keydown.enter="goSearch" />
      </div>
      <UserMenu class="header-user" />
    </div>
  </header>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import UserMenu from '@/components/UserMenu.vue'
import { CATS } from '@/mock/contents'

// ---- 导航数据 ----
const route = useRoute()
const router = useRouter()
const navList = [
  { cat: 'home', name: '首页' },
  ...Object.entries(CATS).map(([cat, def]) => ({ cat, name: def.name }))
]
// 首页路由是 /，栏目页把栏目编码挂在路由参数上，两处命名需统一成 home
const curCat = computed(() => (route.path === '/' ? 'home' : (route.params.cat as string || '')))
// ---- /导航数据 ----

// ---- 导航跳转 ----
function goHome() { router.push('/') }
function goCat(cat: string) { router.push(cat === 'home' ? '/' : `/list/${cat}`) }
function goSearch() { router.push('/search') }
// ---- /导航跳转 ----
</script>

<style scoped lang="scss">
/* ---- 页头骨架 ---- */
.site-header { background: var(--card); border-bottom: 1px solid var(--line); position: sticky; top: 0; z-index: 40;
  box-shadow: 0 2px 10px rgba(15,40,80,.05); }
.sh-inner { max-width: none; margin: 0 auto; height: var(--header-h); display: flex; align-items: center;
  gap: 14px; padding: 0 var(--gutter-pc); }
.brand { display: flex; align-items: center; gap: 11px; cursor: pointer; min-width: 225px; flex-shrink: 0; }
.brand-logo { width: 34px; height: 34px; border-radius: 9px; background: var(--grad); color: #fff; display: flex;
  align-items: center; justify-content: center; flex-shrink: 0; box-shadow: 0 3px 9px rgba(22,119,255,.28); }
.brand-txt { min-width: 0; }
.brand-txt b.brand-full { display: block; font-size: 15px; font-weight: var(--fw-bold); letter-spacing: .2px; color: #0E4FB8; }
.brand-txt b.brand-short { display: none; }
.brand-txt .brand-en { display: block; font-size: 9px; color: var(--t4); letter-spacing: 1px; margin-top: 1px; white-space: nowrap; }
.main-nav { display: flex; align-items: center; gap: 2px; flex: 1; min-width: 0; height: 100%;
  overflow-x: auto; scrollbar-width: none; }
.main-nav::-webkit-scrollbar { display: none; }
.main-nav a { position: relative; height: 100%; display: flex; align-items: center; gap: 6px; padding: 0 10px;
  font-size: var(--fs-sm); font-weight: var(--fw-med); color: var(--t2); transition: .15s; white-space: nowrap; cursor: pointer; }
.main-nav a:hover { color: var(--brand); background: var(--subtle); }
.main-nav a.on { color: var(--brand); font-weight: var(--fw-semi); }
.main-nav a.on::after { content: ''; position: absolute; left: 14px; right: 14px; bottom: 0; height: 3px;
  border-radius: 3px 3px 0 0; background: var(--brand); }
/* ---- 搜索框 ---- */
.top-search { display: flex; align-items: center; gap: 6px; width: 150px; height: 32px; margin: 0;
  padding: 0 10px; border-radius: 7px; background: #F4F7FB; border: 1px solid transparent; color: var(--t2);
  flex-shrink: 0; transition: .15s; }
.top-search:focus-within { background: #fff; border-color: #91CAFF; box-shadow: 0 0 0 2px rgba(22,119,255,.08); }
.top-search svg { flex-shrink: 0; color: var(--t3); }
.top-search input { flex: 1; min-width: 0; border: 0; outline: 0; background: transparent; color: var(--t1);
  font: inherit; font-size: var(--fs-xs); }
.top-search input::placeholder { color: var(--t4); }
/* ---- 响应式断点 ---- */
@include compact {
  .sh-inner { gap: 12px; }
  .brand { min-width: 210px; }
  .brand-txt .brand-en { display: none; }
  .main-nav a { padding: 0 10px; }
  .top-search { width: 160px; }
}
@include tablet {
  .sh-inner { height: auto; min-height: var(--header-h); flex-wrap: wrap; column-gap: 14px; padding: 0 var(--gutter-tablet); }
  .brand { flex: 1; min-width: 0; height: 54px; }
  .brand-txt b.brand-full { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
  .main-nav { order: 3; flex: 0 0 100%; height: 40px; }
  .main-nav a { height: 40px; flex-shrink: 0; padding: 0 13px; }
  .main-nav a.on::after { bottom: 0; }
}
@include phone {
  .sh-inner { height: var(--header-h-mobile); min-height: var(--header-h-mobile); flex-wrap: nowrap;
    padding: 0 12px; gap: 8px; }
  .brand { height: var(--header-h-mobile); gap: 8px; flex: 0 1 auto; min-width: 0; }
  .brand-logo { width: 30px; height: 30px; border-radius: 8px; }
  .brand-txt b.brand-full { display: none; }
  .brand-txt b.brand-short { display: block; font-size: 16px; letter-spacing: .1px; color: #0E4FB8; }
  .brand-txt .brand-en { display: none; }
  .main-nav { display: none; }
  .top-search { display: flex; flex: 1; width: auto; min-width: 0; height: 32px; margin: 0 0 0 8px;
    padding: 0 10px; gap: 4px; border-radius: 16px; }
  .top-search input { font-size: 11.5px; }
  .header-user { display: none; }
}
@include small {
  .brand-txt b.brand-short { font-size: 15px; }
  .top-search { margin-left: 4px; padding: 0 8px; }
}
</style>
