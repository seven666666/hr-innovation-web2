/**
 * orgs.ts — 组织架构主数据与编码索引
 * 职责：维护 MDM 组织树与扁平编码索引，并提供编码取名称工具；组织数据视为只读主数据，前端不提供改写入口
 */

// ---- 类型定义 ----
export interface OrgNode {
  code: string
  name: string
  abbr?: string
  type: string
  children?: OrgNode[]
}

// ---- /类型定义 ----

// ---- 组织树 ----
// MDM_ORG 为组织主数据快照，type 取值为 C（公司/单位）与 D（部门/队组），仅允许通过 useOrgStore（组织仓库）读取
export const MDM_ORG: OrgNode = {code:'0104',name:'四川川煤华荣能源有限责任公司',abbr:'华荣公司',type:'C',children:[
  {code:'010400',name:'四川川煤华荣能源有限责任公司（母公司）',abbr:'华荣母公司',type:'C',children:[
    {code:'01040000',name:'四川川煤华荣能源有限责任公司总部',abbr:'华荣总部',type:'C',children:[
      {code:'0104000001',name:'生产技术部',type:'D'},
      {code:'0104000002',name:'资产财务部',type:'D'},
      {code:'0104000003',name:'华荣总部机关',type:'D'},
      {code:'0104000004',name:'机电运输部',type:'D'},
      {code:'0104000005',name:'华荣技术中心',type:'D'}
    ]},
    {code:'0104010007',name:'四川川煤华荣能源有限责任公司华蓥分部',abbr:'华蓥分部',type:'C'}
  ]},
  {code:'01040039',name:'四川川煤华荣能源有限责任公司四川分公司',abbr:'四川分公司',type:'C',children:[
    {code:'0104003901',name:'综合部',type:'D'},
    {code:'0104003902',name:'党群工作部',type:'D'},
    {code:'0104003903',name:'生产技术部',type:'D'},
    {code:'0104003904',name:'安全监管部',type:'D'},
    {code:'0104003905',name:'通风防突部',type:'D'},
    {code:'0104003906',name:'机电运输部',type:'D'},
    {code:'0104003907',name:'地质测量部',type:'D'},
    {code:'0104003908',name:'技术中心',type:'D'},
    {code:'0104003909',name:'人力资源部',type:'D'},
    {code:'0104003920',name:'调度中心',type:'D'}
  ]},
  {code:'01040031',name:'四川川煤华荣能源有限责任公司大宝顶煤矿',abbr:'大宝顶煤矿',type:'C',children:[
    {code:'0104003102',name:'矿机关',type:'D'},
    {code:'0104003104',name:'生产技术部',type:'D'},
    {code:'0104003113',name:'机运部',type:'D'},
    {code:'0104003114',name:'掘进一队',type:'D',children:[{code:'010400311401',name:'101班1组',type:'D'}]},
    {code:'0104003116',name:'通防队',type:'D',children:[{code:'010400311603',name:'瓦检班',type:'D'}]},
    {code:'0104003117',name:'机电队',type:'D',children:[{code:'010400311705',name:'专家工作室',type:'D'},{code:'010400311714',name:'运转1班',type:'D'}]},
    {code:'0104003124',name:'采煤一队',type:'D'},
    {code:'0104003130',name:'运输队',type:'D'}
  ]},
  {code:'01040030',name:'四川川煤华荣能源有限责任公司花山煤矿',abbr:'花山煤矿',type:'C',children:[
    {code:'0104003002',name:'矿机关',type:'D'},
    {code:'0104003007',name:'生产技术部',type:'D'},
    {code:'0104003029',name:'机电科',type:'D'},
    {code:'0104003030',name:'运输区',type:'D'},
    {code:'0104003033',name:'掘进一队',type:'D'}
  ]},
  {code:'01040020',name:'四川川煤华荣能源有限责任公司代池坝煤矿（汇总）',abbr:'代池坝煤矿',type:'C',children:[
    {code:'0104002001',name:'供销部',type:'D'},
    {code:'0104002004',name:'采煤四队',type:'D'},
    {code:'0104002005',name:'物资管理科',type:'D'},
    {code:'0104002006',name:'煤质科',type:'D'}
  ]},
  {code:'01040036',name:'四川川煤华荣能源有限责任公司达州分部',abbr:'达州分部',type:'C',children:[
    {code:'0104003601',name:'综合部',type:'D'},
    {code:'0104003602',name:'生产技术部',type:'D'},
    {code:'0104003603',name:'安监部',type:'D'},
    {code:'0104003604',name:'通防部',type:'D'},
    {code:'0104003605',name:'达竹技术中心',type:'D'}
  ]}
]}

// ---- /组织树 ----

// ---- 索引工具 ----
export const ORG_INDEX: Record<string, OrgNode> = {}
// 一次性深度遍历建立编码到节点的索引，避免各页面重复查找
;(function indexOrg(n: OrgNode) {
  ORG_INDEX[n.code] = n
  n.children?.forEach(indexOrg)
})(MDM_ORG)

/** 按组织编码取名称，编码不存在时回落为编码本身 */
export function orgLabel(code: string): string {
  return ORG_INDEX[code]?.name || code
}
// ---- /索引工具 ----
