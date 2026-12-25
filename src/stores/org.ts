import { defineStore } from 'pinia'
import { MDM_ORG, ORG_INDEX } from '@/mock/orgs'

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
