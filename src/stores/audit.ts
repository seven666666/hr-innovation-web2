import { defineStore } from 'pinia'
import { WK_INDEP } from '@/mock/audit'
import { PROF_TREE } from '@/mock/proftree'

export type AuditStatus = 'ok' | 'inherit' | 'none'

export const useAuditStore = defineStore('audit', {
  state: () => ({ indep: WK_INDEP }),
  actions: {
    resolve(nodeId: string) {
      const cfg = this.indep[nodeId]
      if (cfg && cfg.on) return { node: nodeId, cfg, status: 'ok' }
      return { node: undefined, cfg: undefined, status: 'none' }
    }
  }
})
