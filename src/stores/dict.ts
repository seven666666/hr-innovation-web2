/**
 * dict.ts — 业务字典仓库
 * 职责：集中提供专业树、资源类型、设备与故障字典供表单与筛选引用；只读，不承载业务写入
 */
import { defineStore } from 'pinia'
import { PROF_TREE } from '@/mock/proftree'
import { WK_DATA } from '@/mock/data'

// ---- Store 状态 ----
export const useDictStore = defineStore('dict', {
  state: () => ({
    profTree: PROF_TREE,
    types: WK_DATA.types,
    devices: WK_DATA.devices,
    faults: WK_DATA.faults
  })
})
// ---- /Store 状态 ----
