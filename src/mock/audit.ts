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

export const MULTI_PROF_DEPT = '0104003908'

export const WK_INDEP: Record<string, IndepCfg> = {
  profession:{on:true,dept:'0104003908'},
  ytsf:{on:true,dept:'0104003905'},dice:{on:true,dept:'0104003907'},production:{on:true,dept:'0104003903'},
  'ytsf-safety':{on:true,dept:'0104003904'},
  'wx-vfd':{on:true,dept:'0104003906'},'wx-shearer':{on:true,dept:'0104003906'},
  'forum-wash':{on:true,dept:'0104003903'},'forum-roadheader':{on:true,dept:'0104003903'},
  'forum-power':{on:true,dept:'0104003906'}
}
