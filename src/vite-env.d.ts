/*
  vite-env.d.ts — Vite 环境与单文件组件类型垫片
  职责：引入 vite/client 内置类型，并为 *.vue 提供默认导出的组件类型
*/
/// <reference types="vite/client" />

declare module '*.vue' {
  import type { DefineComponent } from 'vue'
  const component: DefineComponent
  export default component
}
