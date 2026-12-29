/**
 * proftree.ts — 专业树定义与栏目映射
 * 职责：定义通用、维修、论坛三套专业树，并按栏目返回对应树；不持有筛选与展开状态
 */

// ---- 类型定义 ----
export interface ProfNode {
  id: string
  label: string
  icon?: string
  count?: number
  children?: ProfNode[]
}

// ---- /类型定义 ----

// ---- 专业树 ----
// 三套专业树均为原型初始数据，节点 id 与 mock/audit 的 WK_INDEP 键对应，count 为演示用数量，仅允许通过 useDictStore（字典仓库）读取
export const PROF_TREE: ProfNode[] = [
  {id:'profession',label:'全部专业',icon:'group',count:49,children:[
    {id:'ytsf',label:'一通三防',icon:'group',count:24,children:[
      {id:'ytsf-vent',label:'通风',icon:'leaf',count:3},
      {id:'ytsf-extract',label:'抽采',icon:'leaf',count:4},
      {id:'ytsf-gangue',label:'煤矸治理与方法',icon:'leaf',count:3},
      {id:'ytsf-dust',label:'防尘',icon:'leaf',count:6},
      {id:'ytsf-safety',label:'安全管控',icon:'leaf',count:5},
      {id:'ytsf-fire',label:'防灭火',icon:'leaf',count:3}
    ]},
    {id:'dice',label:'地测',icon:'group',count:13,children:[
      {id:'dice-geology',label:'地质',icon:'leaf',count:3},
      {id:'dice-survey',label:'测量',icon:'leaf',count:2},
      {id:'dice-water',label:'防治水',icon:'leaf',count:4},
      {id:'dice-resource',label:'资源',icon:'leaf',count:2},
      {id:'dice-env',label:'地质环境',icon:'leaf',count:2}
    ]},
    {id:'production',label:'生产技术',icon:'group',count:12,children:[
      {id:'prod-mining',label:'采煤',icon:'leaf',count:4},
      {id:'prod-driving',label:'掘进',icon:'leaf',count:3},
      {id:'prod-roof',label:'顶板',icon:'leaf',count:3},
      {id:'prod-design',label:'设计',icon:'leaf',count:2}
    ]}
  ]}
]

export const WEIXIU_PROF_TREE: ProfNode[] = [
  {id:'profession',label:'全部专业',count:4,children:[
    {id:'wx-vfd',label:'变频类',count:3},
    {id:'wx-shearer',label:'采煤机类',count:1}
  ]}
]

export const FORUM_PROF_TREE: ProfNode[] = [
  {id:'profession',label:'全部专业',count:6,children:[
    {id:'forum-wash',label:'洗煤轮胎',count:1},
    {id:'forum-roadheader',label:'综掘司机论坛',count:4},
    {id:'forum-power',label:'发电论坛',count:1}
  ]}
]

export type ProfTreeKey = 'general' | 'weixiu' | 'forum'

export const PROF_TREES: Record<ProfTreeKey, ProfNode[]> = {
  general: PROF_TREE,
  weixiu: WEIXIU_PROF_TREE,
  forum: FORUM_PROF_TREE
}

// ---- /专业树 ----

// ---- 树选择 ----
/** 按栏目 key 返回对应专业树；行业简讯无专业维度，返回空数组 */
export function profTreeForCat(cat: string): ProfNode[] {
  return cat === 'hangye' ? []
    : cat === 'weixiu' ? WEIXIU_PROF_TREE
    : cat === 'forum' ? FORUM_PROF_TREE
      : PROF_TREE
}
// ---- /树选择 ----
