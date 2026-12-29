import { defineStore } from 'pinia'
import { AUDIT_DEPTS, AUDIT_REVIEWERS, MULTI_PROF_DEPT, WK_INDEP, type AuditAssignment } from '@/mock/audit'
import { PROF_TREE, type ProfNode } from '@/mock/proftree'

function profChain(nodes: ProfNode[], id: string, parents: ProfNode[] = []): ProfNode[] | null {
  for (const node of nodes) {
    const chain = [...parents, node]
    if (node.id === id) return chain
    if (node.children) {
      const found = profChain(node.children, id, chain)
      if (found) return found
    }
  }
  return null
}

export const useAuditStore = defineStore('audit', {
  state: () => ({ indep: WK_INDEP }),
  actions: {
    resolve(nodeId: string) {
      const cfg = this.indep[nodeId]
      if (cfg && cfg.on) return { node: nodeId, cfg, status: 'ok' }
      return { node: undefined, cfg: undefined, status: 'none' }
    },
    assignment(deptCode: string, nodeName: string, inherited: boolean): AuditAssignment {
      return {
        deptCode,
        dept: AUDIT_DEPTS[deptCode] || deptCode,
        reviewers: [...(AUDIT_REVIEWERS[deptCode] || [])],
        nodeName,
        inherited
      }
    },
    multiProfAssignment(): AuditAssignment {
      return this.assignment(MULTI_PROF_DEPT, '多专业统一审核规则', false)
    },
    resolveAssignment(nodeId: string, tree: ProfNode[] = PROF_TREE): AuditAssignment {
      const chain = profChain(tree, nodeId) || []
      for (let i = chain.length - 1; i >= 0; i--) {
        const node = chain[i]
        const cfg = this.indep[node.id]
        if (cfg?.on && cfg.dept) {
          return this.assignment(cfg.dept, node.label, i < chain.length - 1)
        }
      }
      return { deptCode: '', dept: '未配置审核部室', reviewers: [], nodeName: '', inherited: false }
    }
  }
})
