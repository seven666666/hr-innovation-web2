/**
 * main.ts — 应用入口
 * 职责：创建 Vue 应用实例，注册 Pinia 与路由，引入全局样式后挂载根组件
 */
import { createApp } from 'vue'
import { createPinia } from 'pinia'
import App from './App.vue'
import router from './router'
import './styles/tokens.scss'
import './styles/base.scss'
import './styles/responsive.scss'

// ---- 应用启动 ----
const app = createApp(App)
app.use(createPinia())
app.use(router)
app.mount('#app')
// ---- /应用启动 ----
