/**
 * org.ts — 组织树浏览状态仓库
 * 职责：持有组织树、节点展开集合与当前选中编码；不提供组织数据的新增与修改
 */
import { defineStore } from 'pinia'
import { MDM_ORG } from '@/mock/orgs'

// ---- Store 定义 ----
export const useOrgStore = defineStore('org', {
  state: () => ({
    tree: MDM_ORG,
    expanded: new Set<string>(),
    sel: ''
  }),
  actions: {
    toggle(code: string) { this.expanded.has(code) ? this.expanded.delete(code) : this.expanded.add(code) }
  }
})
// ---- /Store 定义 ----
