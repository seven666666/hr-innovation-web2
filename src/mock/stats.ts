/**
 * stats.ts — 报送统计组织层级初始数据
 * 职责：提供片区 / 矿 / 队组三级汇总的报送数（rep）与发布数（pub），作为统计页初始快照；不做实时计算
 */

// ---- 类型定义 ----
export interface StatNode { name: string; rep?: number; pub?: number; children?: StatNode[] }
// ---- /类型定义 ----

// ---- 统计树 ----
// ORG_STAT_HIER 为原型统计初始数据，上级节点的 rep/pub 已按原型口径预置汇总值，不随子节点动态回算
export const ORG_STAT_HIER: StatNode = {name:'华荣公司',children:[
  {name:'攀枝花片区',rep:58,pub:50,children:[
    {name:'大宝顶煤矿',rep:32,pub:27,children:[
      {name:'掘进一队',rep:7,pub:6},{name:'采煤一队',rep:6,pub:5},{name:'机电队',rep:6,pub:6},{name:'通防队',rep:5,pub:4},{name:'运输队',rep:4,pub:3},{name:'机运部',rep:4,pub:3}
    ]},
    {name:'花山煤矿',rep:26,pub:23,children:[
      {name:'掘进一队',rep:6,pub:5},{name:'采煤一队',rep:5,pub:5},{name:'机电科',rep:5,pub:4},{name:'通风区',rep:4,pub:3},{name:'运输区',rep:3,pub:3},{name:'矿机关',rep:3,pub:3}
    ]}
  ]},
  {name:'广元片区',rep:18,pub:15,children:[
    {name:'代池坝煤矿',rep:18,pub:15,children:[
      {name:'采煤四队',rep:5,pub:4},{name:'供销部',rep:4,pub:4},{name:'物资管理科',rep:3,pub:3},{name:'煤质科',rep:3,pub:2},{name:'掘进二队',rep:3,pub:2}
    ]}
  ]},
  {name:'总部片区',rep:14,pub:13,children:[
    {name:'华荣总部',rep:14,pub:13,children:[
      {name:'生产技术部',rep:4,pub:4},{name:'机电运输部',rep:3,pub:3},{name:'通风防突部',rep:3,pub:2},{name:'地质测量部',rep:2,pub:2},{name:'安全监管部',rep:2,pub:2}
    ]}
  ]},
  {name:'达州片区',rep:22,pub:20,children:[
    {name:'石板选煤发电厂',rep:12,pub:11,children:[
      {name:'生产科',rep:4,pub:4},{name:'机电科',rep:4,pub:3},{name:'洗煤车间',rep:2,pub:2},{name:'化验室',rep:2,pub:2}
    ]},
    {name:'渡市煤电',rep:10,pub:9,children:[
      {name:'采煤一队',rep:3,pub:3},{name:'掘进一队',rep:3,pub:2},{name:'机电队',rep:2,pub:2},{name:'通防队',rep:2,pub:2}
    ]}
  ]}
]}
// ---- /统计树 ----
