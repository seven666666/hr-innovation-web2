/**
 * content.ts — 全站内容主数据仓库
 * 职责：维护栏目条目、我的报送、审核、收藏、日志与流程留痕；不负责字典、组织与用户身份
 */
import { defineStore } from 'pinia'
import { CATS, ITEMS } from '@/mock/contents'
import { WK_DATA, type AuditDoneItem, type AuditItem, type DownItem, type FlowEntry, type ReportItem } from '@/mock/data'

// ---- 时间工具 ----
/** 生成与界面展示一致的本地时间文本，形如 2026-12-29 10:24:05，用于日志与流程留痕 */
export function nowText() {
  return new Date().toLocaleString('zh-CN', { hour12: false }).replace(/\//g, '-')
}
// ---- /时间工具 ----

// ---- Store 定义 ----
export const useContentStore = defineStore('content', {
  state: () => ({
    cats: CATS,
    items: ITEMS,
    recs: [...WK_DATA.recs],
    favs: [...WK_DATA.favs],
    reports: [...WK_DATA.reports] as ReportItem[],
    audits: [...WK_DATA.audits] as AuditItem[],
    auditsDone: [...WK_DATA.auditsDone] as AuditDoneItem[],
    down: [...WK_DATA.down] as DownItem[],
    logs: [...WK_DATA.logs],
    flows: {} as Record<string, FlowEntry[]>,
    watermarkText: '华荣创新成果平台 · 内网资料'
  }),
  actions: {
    appendFlow(id: string, action: string, detail: string, actor = '李工') {
      if (!this.flows[id]) this.flows[id] = []
      this.flows[id].push({ time: nowText(), actor, action, detail })
    },
    addLog(act: string, obj: string, note: string, who = '李工', role = '平台管理员') {
      this.logs.unshift({ time: nowText(), who, role, act, obj, ip: '10.18.32.106', res: '成功', note })
    },
    /**
     * 确保下架条目在「我的报送」中存在对应记录
     * 业务依据：被下架的内容不一定由当前用户报送，但需在个人报送列表呈现处理状态，
     * 因此已存在则只更新状态与原因，不存在则按下架记录复制生成一条报送，避免重复插入
     */
    ensureReport(down: DownItem, status = '待处理', reason = '') {
      const existing = this.reports.find(r => r.id === down.id)
      if (existing) {
        existing.status = status
        existing.pendingReason = reason
        existing.reason = reason
        return existing
      }
      const report: ReportItem = {
        id: down.id, t: down.t, cat: down.cat, projectCat: down.projectCat,
        prof: down.prof || '未分类', path: down.prof ? `全部专业 / ${down.prof}` : '全部专业',
        unit: down.unit, person: down.person || '—', date: down.date,
        status, audit: status, reason, pendingReason: reason,
        org: down.org, team: down.team, place: down.place, bg: down.bg,
        method: down.method, effect: down.effect, cond: down.cond, scope: down.scope,
        subProfs: down.subProfs, attach: down.attach,
        videoDuration: down.videoDuration, speaker: down.speaker,
        deviceName: down.deviceName, deviceModel: down.deviceModel,
        deviceSystem: down.deviceSystem, fault: down.fault
      }
      this.reports.unshift(report)
      return report
    },
    toggleFav(cat: string, idx: number) {
      const at = this.favs.findIndex(f => f.cat === cat && f.idx === idx)
      if (at >= 0) {
        this.favs.splice(at, 1)
        return false
      }
      this.favs.unshift({ cat, idx, date: new Date().toISOString().slice(0, 10) })
      return true
    },
    isFav(cat: string, idx: number) {
      return this.favs.some(f => f.cat === cat && f.idx === idx)
    }
  }
})
// ---- /Store 定义 ----
