/**
 * audit.ts — 审核环节配置仓库
 * 职责：按专业节点解析审核部室与审核人，支持沿专业树自底向上回溯继承；不负责审核意见录入与流程留痕
 */
import { defineStore } from 'pinia'
import { AUDIT_DEPTS, AUDIT_REVIEWERS, MULTI_PROF_DEPT, WK_INDEP, type AuditAssignment } from '@/mock/audit'
import { PROF_TREE, type ProfNode } from '@/mock/proftree'

// ---- 专业链工具 ----
/** 深度优先查找节点，返回从根到该节点的完整链路；未命中返回 null */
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
// ---- /专业链工具 ----

// ---- Store 定义 ----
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
    /**
     * 解析专业节点应归属的审核部室
     * 业务依据：环节未单独配置审核部室时，审核部室由上级专业继承（如「掘进」未配置则用「生产技术」的部室），
     * 因此从链路末端向上回溯，首个开启且有部室的节点即为结果；命中节点非末端时标记 inherited
     */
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
// ---- /Store 定义 ----
