<template>
  <div class="mine-page">
    <h1 class="mp-title">个人信息</h1>
    <div class="mp-note">本人账号信息只读展示，仅由智慧川煤MDM同步，平台不可修改</div>
    <div class="mp-panel">
      <div class="pf-head">
        <div class="pf-avatar">{{ user.name[0] }}</div>
        <div><b style="font-size:18px">{{ user.name }}</b><div class="sub">{{ user.acc }}</div></div>
        <span class="wk-tag g">正常</span>
      </div>
      <div class="pf-fields">
        <div class="pf-item"><label>所属单位</label><b>{{ orgLabel }}</b></div>
        <div class="pf-item"><label>部门</label><b>机电运输部</b></div>
        <div class="pf-item"><label>专业</label><b>设计</b></div>
        <div class="pf-item"><label>岗位</label><b>信息化主管</b></div>
        <div class="pf-item"><label>平台角色</label><b>{{ user.roles.join(' / ') }}</b></div>
        <div class="pf-item"><label>信息来源</label><b>智慧川煤MDM同步 · 只读</b></div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useUserStore } from '@/stores/user'
import { ORG_INDEX } from '@/mock/orgs'
const user = useUserStore()
const orgLabel = computed(() => ORG_INDEX[user.org]?.name || user.org)
</script>

<style scoped lang="scss">
.mp-panel { padding: 16px; }
.pf-head { display: flex; align-items: center; gap: 12px; padding-bottom: 14px; border-bottom: 1px solid var(--line2); }
.pf-avatar { width: 48px; height: 48px; border-radius: 50%; background: var(--grad); color: #fff; display: flex; align-items: center; justify-content: center; font-size: 20px; font-weight: 700; }
.sub { font-size: 12px; color: var(--t3); }
.pf-fields { display: grid; grid-template-columns: repeat(2, minmax(0,1fr)); gap: 12px 20px; padding-top: 14px; }
.pf-item { display: flex; justify-content: space-between; gap: 10px; padding: 8px 0; border-bottom: 1px dashed var(--line2); }
.pf-item label { font-size: 12px; color: var(--t3); }
.pf-item b { min-width: 0; font-size: 13px; color: var(--t1); text-align: right; }
@include phone {
  .pf-fields { grid-template-columns: minmax(0,1fr); gap: 4px; }
  .pf-item { flex-direction: column; gap: 4px; }
  .pf-item b { text-align: left; }
}
</style>
