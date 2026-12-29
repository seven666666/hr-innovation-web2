<!--
  App.vue — 应用根组件
  职责：注入 Naive UI 主题令牌与消息/对话框容器，并挂载全站布局外壳
  依赖：AppLayout（全站布局外壳）/ NConfigProvider（全局配置）/ NMessageProvider（消息容器）/ NDialogProvider（对话框容器）
-->
<template>
  <n-config-provider :theme-overrides="themeOverrides">
    <n-message-provider>
      <n-dialog-provider>
        <AppLayout />
      </n-dialog-provider>
    </n-message-provider>
  </n-config-provider>
</template>

<script setup lang="ts">
import { NConfigProvider, NDialogProvider, NMessageProvider } from 'naive-ui'
import AppLayout from '@/layouts/AppLayout.vue'

// ---- 主题令牌 ----
const themeOverrides = {
  common: {
    primaryColor: '#0066CC',
    primaryColorHover: '#0071E3',
    primaryColorPressed: '#0359B0',
    borderRadius: '11px',
    borderRadiusSmall: '8px',
    fontFamily: '-apple-system, BlinkMacSystemFont, "PingFang SC", "Microsoft YaHei", sans-serif'
  }
}
// ---- /主题令牌 ----
</script>
