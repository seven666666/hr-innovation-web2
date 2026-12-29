<!--
  UserMenu.vue — 页头用户菜单
  职责：展示当前用户与其所属部门，按业务办理 / 个人中心 / 管理与监督 / 系统管理分组收拢入口
  依赖：useUserStore（用户仓库）/ useMessage（全局提示）/ useRouter（路由）；对外 props：无；对外 emits：无
-->
<template>
  <!-- ---- 触发按钮 ---- -->
  <div class="um-wrap">
    <button class="um-trigger" @click="open = !open">
      <span class="um-avatar">{{ user.name[0] }}</span>
      <span class="um-info"><b class="um-name">{{ user.name }}</b><span class="um-dept">机电运输部 · 浏览用户</span></span>
      <svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" stroke-width="2"><path d="m6 9 6 6 6-6"/></svg>
    </button>
    <!-- ---- 下拉菜单 ---- -->
    <div v-if="open" class="um-menu" @click.stop>
      <div class="um-head">
        <div class="avatar">{{ user.name[0] }}</div>
        <div><b>{{ user.name }}</b><br><span>机电运输部 · 浏览用户</span></div>
      </div>
      <div class="um-group-title">业务办理</div>
      <button class="um-item" @click="go('/mine/report-form')"><svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 5v14M5 12h14"/></svg>成果填报</button>
      <button class="um-item" @click="go('/mine/reports')"><svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M8 13h8M8 17h6"/></svg>我的报送</button>
      <button class="um-item" @click="go('/mine/audits')"><svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 11l3 3 8-8"/><path d="M20 12v7a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h9"/></svg>我的审核<span class="um-tip">待办 3</span></button>
      <button class="um-item" @click="go('/mine/takedown')"><svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 6h18M8 6V4h8v2M6 6l1 14h10l1-14M10 11v5M14 11v5"/></svg>内容下架</button>
      <div class="um-sep"></div>
      <div class="um-group-title">个人中心</div>
      <button class="um-item" @click="go('/mine/profile')"><svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/></svg>个人信息</button>
      <button class="um-item" @click="go('/mine/favs')"><svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2"><path d="m12 2 3.1 6.3 7 1-5 4.9 1.2 6.9L12 17.8 5.7 21.1 6.9 14.2 2 9.3l7-1z"/></svg>收藏</button>
      <div class="um-sep"></div>
      <div class="um-group-title">管理与监督</div>
      <button class="um-item" @click="go('/mine/stats')"><svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/></svg>统计与分析</button>
      <button class="um-item" @click="go('/mine/logs')"><svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 8v4l3 2"/><circle cx="12" cy="12" r="9"/></svg>日志与审计</button>
      <div v-if="user.isAdmin" class="um-sep"></div>
      <div v-if="user.isAdmin" class="um-group-title">系统管理</div>
      <button v-if="user.isAdmin" class="um-item" @click="go('/admin/cat')"><svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 6h16M4 12h16M4 18h16"/><circle cx="8" cy="6" r="2" fill="#fff"/><circle cx="14" cy="12" r="2" fill="#fff"/></svg>栏目与专业配置</button>
      <button v-if="user.isAdmin" class="um-item" @click="go('/admin/user')"><svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2"><circle cx="9" cy="8" r="3"/><path d="M3 20a6 6 0 0 1 12 0M17 11a3 3 0 0 0 0-6M17 14a5 5 0 0 1 4 5"/></svg>用户与权限</button>
      <button v-if="user.isAdmin" class="um-item" @click="go('/admin/other')"><svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.6a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>其它配置</button>
      <div class="um-sep"></div>
      <button class="um-item" @click="logout"><svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9"/></svg>退出登录</button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { onMounted, onUnmounted, ref } from 'vue'
import { useRouter } from 'vue-router'
import { useMessage } from 'naive-ui'
import { useUserStore } from '@/stores/user'

// ---- 数据来源 ----
const router = useRouter()
const msg = useMessage()
const user = useUserStore()
// ---- /数据来源 ----

// ---- 菜单操作 ----
const open = ref(false)
function go(p: string) { open.value = false; router.push(p) }
function logout() { open.value = false; msg.success('退出登录：跳转智慧川煤官网（地址待配置）') }
// ---- /菜单操作 ----

// ---- 外部点击 ----
// 点击落在 .um-wrap 之外才收起，菜单内部点击不再冒泡到 document 判定
function onDocClick(e: MouseEvent) {
  const el = (e.target as HTMLElement).closest('.um-wrap')
  if (!el) open.value = false
}
onMounted(() => document.addEventListener('click', onDocClick))
onUnmounted(() => document.removeEventListener('click', onDocClick))
// ---- /外部点击 ----
</script>

<style scoped lang="scss">
/* ---- 触发器与菜单 ---- */
.um-wrap { position: relative; flex-shrink: 0; }
.um-trigger { display: flex; align-items: center; gap: 7px; padding: 6px 10px; border: none; background: none; cursor: pointer; border-radius: 8px; transition: .15s; }
.um-trigger:hover { background: var(--subtle); }
.um-avatar { width: 32px; height: 32px; border-radius: 50%; background: var(--brand-bg); color: var(--brand-deep);
  border: 1px solid #D6E9FF; display: flex; align-items: center; justify-content: center; font-size: 13px; font-weight: 700; }
.um-info { line-height: 1.25; text-align: left; white-space: nowrap; }
.um-name { display: block; font-size: 12.5px; font-weight: 600; color: var(--t1); }
.um-dept { display: none; font-size: 10px; color: var(--t3); }
.um-menu { position: absolute; top: 44px; right: 0; width: 250px; background: #fff; color: var(--t1);
  border: 1px solid var(--line); border-radius: var(--r-xl); box-shadow: var(--shadow-lg); padding: 6px; z-index: 60; }
.um-head { display: flex; align-items: center; gap: 10px; padding: 10px 10px 12px; }
.um-head .avatar { width: 36px; height: 36px; border-radius: 50%; background: var(--grad); color: #fff; display: flex; align-items: center; justify-content: center; font-size: 16px; font-weight: 600; }
.um-head b { font-size: 14px; }
.um-head span { font-size: 11px; color: var(--t3); }
.um-group-title { padding: 6px 10px 4px; font-size: 11px; color: var(--t4); font-weight: 600; }
.um-item { display: flex; align-items: center; gap: 9px; width: 100%; padding: 8px 10px; border: none; background: none;
  font-size: 13px; color: var(--t2); border-radius: var(--r-sm); cursor: pointer; text-align: left; }
.um-item:hover { background: var(--subtle); color: var(--brand); }
.um-item svg { flex-shrink: 0; }
.um-tip { margin-left: auto; font-size: 10.5px; color: #fff; background: var(--badge-danger); border-radius: 8px; padding: 1px 6px; }
.um-sep { height: 1px; background: var(--line2); margin: 5px 6px; }
@include compact {
  .um-info { display: none; }
  .um-trigger { padding: 6px 8px; }
}
</style>
