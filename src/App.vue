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
</script>
