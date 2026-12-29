/**
 * audit.ts — 审核环节与审核部室静态配置
 * 职责：定义各专业环节的独立审核开关、审核部室编码与审核人名单，供 useAuditStore（审核配置仓库）解析使用；不承担审核状态流转与流程留痕
 */

// ---- 类型定义 ----
export interface IndepCfg {
  on: boolean
  dept?: string
}

export interface AuditAssignment {
  deptCode: string
  dept: string
  reviewers: string[]
  nodeName: string
  inherited: boolean
}

// ---- /类型定义 ----

// ---- 审核部室 ----
// 审核部室与审核人均为原型初始数据，仅供 useAuditStore（审核配置仓库）读取，不得直接改写
export const AUDIT_DEPTS: Record<string, string> = {
  '0104003903': '生产技术部',
  '0104003904': '安全监管部',
  '0104003905': '通风防突部',
  '0104003906': '机电运输部',
  '0104003907': '地质测量部',
  '0104003908': '技术中心'
}

export const AUDIT_REVIEWERS: Record<string, string[]> = {
  '0104003903': ['孙主任', '刘工'],
  '0104003904': ['马工'],
  '0104003905': ['王主任', '赵工'],
  '0104003906': ['钱工'],
  '0104003907': ['陈主任'],
  '0104003908': ['郑国栋', '何建民']
}

// 跨专业成果统一由技术中心归口审核
export const MULTI_PROF_DEPT = '0104003908'
// ---- /审核部室 ----

// ---- 环节配置 ----
// WK_INDEP 为原型初始环节配置，键与 mock/proftree 的专业节点 id 一一对应，仅允许经 useAuditStore 读取
export const WK_INDEP: Record<string, IndepCfg> = {
  profession:{on:true,dept:'0104003908'},
  ytsf:{on:true,dept:'0104003905'},dice:{on:true,dept:'0104003907'},production:{on:true,dept:'0104003903'},
  'ytsf-safety':{on:true,dept:'0104003904'},
  'wx-vfd':{on:true,dept:'0104003906'},'wx-shearer':{on:true,dept:'0104003906'},
  'forum-wash':{on:true,dept:'0104003903'},'forum-roadheader':{on:true,dept:'0104003903'},
  'forum-power':{on:true,dept:'0104003906'}
}
// ---- /环节配置 ----
