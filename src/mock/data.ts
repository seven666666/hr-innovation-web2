/**
 * data.ts — 我的空间后台初始数据
 * 职责：提供报送、待审、已审、下架、日志、用户、收藏、推荐与字典的初始快照，作为 useContentStore（内容仓库）与 useDictStore（字典仓库）的种子数据；不承载业务规则
 */

// ---- 类型定义 ----
export type AttachmentStatus = 'uploading' | 'transcoding' | 'done' | 'error'
export interface ReportAttachment {
  name: string
  remark: string
  size?: string
  status?: AttachmentStatus
  previewable?: boolean
  video?: boolean
}
export interface FlowEntry { time: string; actor: string; action: string; detail: string }
export interface ReportContentDetail {
  org?: string; team?: string; place?: string; bg?: string; method?: string
  effect?: string; cond?: string; scope?: string; subProfs?: string[]; attach?: ReportAttachment[]
  videoDuration?: string; speaker?: string; deviceName?: string; deviceModel?: string
  deviceSystem?: string; fault?: string
}
export interface ReportItem extends ReportContentDetail {
  id: string; t: string; cat: string; projectCat?: string; prof: string; path: string
  unit: string; person: string; date: string; status: string; audit: string; reason?: string
  pendingReason?: string
  auditDeptCode?: string; auditDept?: string; auditReviewers?: string[]
}
export interface AuditItem {
  id: string; t: string; cat: string; projectCat?: string; path: string; unit: string; person: string
  date: string; status: string; attach?: string
  auditDeptCode?: string; auditDept?: string; auditReviewers?: string[]
}
export interface AuditDoneItem {
  id: string; t: string; cat: string; projectCat?: string; path: string; unit: string; date: string
  result: string; opinion: string; by: string
}
export interface DownItem extends ReportContentDetail {
  id: string; t: string; cat: string; projectCat?: string; prof?: string; person?: string
  unit: string; dept: string; date: string
  status: string; reason?: string; by?: string; time?: string
}
export interface LogItem {
  time: string; who: string; role: string; act: string; obj: string
  ip: string; res: string; note: string
}
export interface UserItem {
  name: string; acc: string; org: string; prof: string; job: string
  role: string; state: string
}
export interface FavItem { cat: string; idx: number; date: string }
export interface RecItem { t: string; cat: string; projectCat?: string; unit: string }
export interface DictType { n: string; a: string; v: string }
// ---- /类型定义 ----

// ---- 类型转出 ----
// 由 taxonomy 统一提供可报送资源类型，此处转出便于使用方只依赖 data 模块
export { REPORT_TYPES } from './taxonomy'
// ---- /类型转出 ----

// ---- 初始数据 ----
// WK_DATA 各分组均为原型初始快照，条目结构高度同质，字段含义见上方类型定义，仅允许通过对应 store 修改
export const WK_DATA = {
  reports:[
    {id:'CG-2026-0186',t:'皮带机跑偏自动纠偏装置',cat:'小改小革',prof:'掘进',path:'全部专业 / 生产技术 / 掘进',unit:'掘进二队',person:'张矿生',date:'2026-09-12',status:'待审核',audit:'—',reason:''},
    {id:'CG-2026-0182',t:'主通风机振动故障诊断讲解',cat:'维修技术（维修讲解视频）',prof:'通风',path:'全部专业 / 一通三防 / 通风',unit:'机电队',person:'王海峰',date:'2026-09-08',status:'提交中',audit:'视频后台转码中',reason:''},
    {id:'CG-2026-0179',t:'瓦斯抽采钻孔密封新技术',cat:'技术创新',projectCat:'项目攻关',prof:'抽采',path:'全部专业 / 一通三防 / 抽采',unit:'通风队',person:'马晓东',date:'2026-09-02',status:'待审核',audit:'—',reason:''},
    {id:'CG-2026-0175',t:'采区变电所供电系统设计图',cat:'优秀设计图纸',prof:'设计',path:'全部专业 / 生产技术 / 设计',unit:'机电队',person:'李卫东',date:'2026-08-28',status:'待审核',audit:'—',reason:''},
    {id:'CG-2026-0168',t:'综采工作面过断层安全技术措施',cat:'规程措施',prof:'顶板',path:'全部专业 / 生产技术 / 顶板',unit:'生产技术部',person:'高志远',date:'2026-08-20',status:'已发布',audit:'同意发布 · 通风防突部 王主任',reason:''},
    {id:'CG-2026-0161',t:'矿井主排水系统改造设计图',cat:'优秀设计图纸',prof:'防治水',path:'全部专业 / 地测 / 防治水',unit:'机电队',person:'孙立新',date:'2026-08-14',status:'已发布',audit:'同意发布 · 地质测量部 陈主任',reason:''},
    {id:'CG-2026-0154',t:'提升机液压制动系统检修视频',cat:'维修技术（维修讲解视频）',prof:'设计',path:'全部专业 / 生产技术 / 设计',unit:'机电队',person:'陈建平',date:'2026-08-06',status:'异常',audit:'视频转码失败',reason:'附件提交后转码失败，不进入审核环节'},
    {id:'CG-2026-0148',t:'皮带巷喷雾降尘联动改造',cat:'小改小革',prof:'防尘',path:'全部专业 / 一通三防 / 防尘',unit:'通风队',person:'刘志强',date:'2026-07-22',status:'未通过',audit:'不同意发布 · 通风防突部 赵工',reason:'资料不全：缺少改造前后效果对比数据，需脱敏处理现场照片',org:'0104003116',team:'通风队防尘小组',place:'皮带巷各转载点',bg:'原喷雾装置与皮带运行不同步，空载时持续喷雾，转载点粉尘浓度偏高且造成地面积水。',method:'利用皮带机运行信号联动电磁阀，有料时自动喷雾、无料时延时停止，并调整喷头角度与覆盖范围。',effect:'改造后转载点粉尘浓度明显下降，空载无效喷雾时间减少，地面积水问题得到改善。',cond:'适用于带式输送机转载点及类似喷雾降尘场景。',scope:'all',attach:[{name:'成果说明.pdf',remark:'成果说明'},{name:'改造前后对比照片.jpg',remark:'现场照片'}]},
    {id:'CG-2026-0139',t:'井下电气检修现场照片汇编',cat:'小改小革',prof:'安全管控',path:'全部专业 / 一通三防 / 安全管控',unit:'机电队',person:'张矿生',date:'2026-06-18',status:'已下架',audit:'同意发布 · 通风防突部 王主任',reason:'含敏感场所画面，由平台管理员下架',org:'0104003117',team:'机电队检修班',place:'井下中央变电所',bg:'电气检修作业过程缺少标准化影像记录，新职工对关键工序和安全注意事项理解不直观。',method:'按停电、验电、放电、挂牌、检修和送电确认等工序整理现场照片，并补充关键安全要求说明。',effect:'形成可用于班组培训的检修影像资料，帮助作业人员规范操作顺序。',cond:'适用于井下电气设备检修安全培训，公开前须完成敏感信息脱敏。',scope:'all',attach:[{name:'电气检修工序说明.pdf',remark:'成果说明'},{name:'现场照片汇编.jpg',remark:'现场照片'}]}
  ],
  audits:[
    {id:'CG-2026-0186',t:'皮带机跑偏自动纠偏装置',cat:'小改小革',path:'全部专业 / 生产技术 / 掘进',unit:'掘进二队',person:'张矿生',date:'2026-09-12',status:'待审核',attach:'成果说明.pdf / 现场照片.jpg',auditDeptCode:'0104003903',auditDept:'生产技术部',auditReviewers:['孙主任','刘工']},
    {id:'CG-2026-0179',t:'瓦斯抽采钻孔密封新技术',cat:'技术创新',projectCat:'项目攻关',path:'全部专业 / 一通三防 / 抽采',unit:'通风队',person:'马晓东',date:'2026-09-02',status:'待审核',attach:'技术方案.pdf / 封孔工艺图.pdf',auditDeptCode:'0104003905',auditDept:'通风防突部',auditReviewers:['王主任','赵工']},
    {id:'CG-2026-0175',t:'采区变电所供电系统设计图',cat:'优秀设计图纸',path:'全部专业 / 生产技术 / 设计',unit:'机电队',person:'李卫东',date:'2026-08-28',status:'待审核',attach:'供电系统设计图.pdf',auditDeptCode:'0104003903',auditDept:'生产技术部',auditReviewers:['孙主任','刘工']}
  ],
  auditsDone:[
    {id:'CG-2026-0168',t:'综采工作面过断层安全技术措施',cat:'规程措施',path:'全部专业 / 生产技术 / 顶板',unit:'生产技术部',date:'2026-08-22',result:'同意发布',opinion:'资料齐全，符合栏目适用范围',by:'通风防突部 王主任'},
    {id:'CG-2026-0148',t:'皮带巷喷雾降尘联动改造',cat:'小改小革',path:'全部专业 / 一通三防 / 防尘',unit:'通风队',date:'2026-07-25',result:'不同意发布',opinion:'资料不全，缺少改造前后效果对比数据，现场照片需脱敏',by:'通风防突部 赵工'},
    {id:'CG-2026-0139',t:'井下电气检修现场照片汇编',cat:'小改小革',path:'全部专业 / 一通三防 / 安全管控',unit:'机电队',date:'2026-06-20',result:'同意发布',opinion:'符合公开要求',by:'通风防突部 王主任'}
  ],
  down:[
    {id:'CG-2026-0129',t:'智能化综采工作面成套技术',cat:'技术创新',projectCat:'成果转化',prof:'采煤',unit:'技术中心',dept:'生产技术部',date:'2026-09-15',status:'已发布',reason:''},
    {id:'CG-2026-0124',t:'风门远程控制与状态监测装置',cat:'专业论坛',prof:'通风',unit:'通风队',dept:'通风防突部',date:'2026-08-24',status:'已发布',reason:''},
    {id:'CG-2026-0118',t:'选煤厂重介系统智能控制系统',cat:'技术创新',projectCat:'成果转化',prof:'采煤',unit:'洗煤厂',dept:'生产技术部',date:'2026-08-26',status:'已发布',reason:''},
    {id:'CG-2026-0112',t:'井下电气设备检修安全操作规程',cat:'规程措施',prof:'顶板',unit:'机电队',dept:'机电运输部',date:'2026-08-18',status:'已发布',reason:''},
    {id:'CG-2026-0096',t:'井下电气检修现场照片汇编',cat:'小改小革',prof:'安全管控',person:'张矿生',unit:'机电队',dept:'通风防突部',date:'2026-06-18',status:'已下架',reason:'含敏感场所画面，需脱敏处理；已通知报送单位与审核部室',by:'平台管理员 李工',time:'2026-10-08 10:24'},
    {id:'CG-2026-0088',t:'某采区巷道布置图',cat:'优秀设计图纸',prof:'设计',unit:'技术中心',dept:'地质测量部',date:'2026-05-30',status:'已下架',reason:'涉及未公开经营数据与设备布置信息，属涉密范围',by:'平台管理员 李工',time:'2026-09-16 15:07'}
  ],
  logs:[
    {time:'2026-12-23 09:42:18',who:'李工',role:'浏览学习用户 · 机电运输部',act:'预览',obj:'矿井主排水系统改造设计图',ip:'10.18.32.106',res:'成功',note:'PDF 在线预览 · 水印已叠加'},
    {time:'2026-12-23 09:31:05',who:'王海峰',role:'基层报送员 · 机电队',act:'报送',obj:'主通风机振动故障诊断讲解',ip:'10.18.44.21',res:'成功',note:'视频转码中 · 提交中'},
    {time:'2026-12-22 17:08:33',who:'赵工',role:'机关部室审核人 · 通风防突部',act:'审核',obj:'皮带巷喷雾降尘联动改造',ip:'10.18.20.77',res:'成功',note:'不同意发布 · 意见已留痕'},
    {time:'2026-12-22 16:20:11',who:'张矿生',role:'基层报送员 · 掘进二队',act:'撤回',obj:'皮带机跑偏自动纠偏装置',ip:'10.18.51.39',res:'成功',note:'待审核撤回 → 已撤回关闭，终止审核与展示'},
    {time:'2026-12-22 14:55:46',who:'李工',role:'平台管理员',act:'下架',obj:'某采区巷道布置图',ip:'10.18.32.106',res:'成功',note:'涉密内容下架 · 原因留痕'},
    {time:'2026-12-22 11:12:09',who:'陈建平',role:'基层报送员 · 机电队',act:'修改',obj:'提升机液压制动系统检修视频',ip:'10.18.44.62',res:'失败',note:'附件格式不符合要求'},
    {time:'2026-12-22 10:03:27',who:'李卫东',role:'浏览学习用户 · 机电队',act:'播放',obj:'高压开关柜继电保护整定计算',ip:'10.18.44.18',res:'成功',note:'在线播放 12:18'},
    {time:'2026-12-21 18:40:52',who:'李工',role:'平台管理员',act:'登录',obj:'—',ip:'10.18.32.106',res:'成功',note:'统一身份认证预留接口'},
    {time:'2026-12-21 16:22:14',who:'孙立新',role:'基层报送员 · 机电队',act:'预览',obj:'采区变电所供电系统设计图',ip:'10.18.44.90',res:'成功',note:'图纸仅 PDF 预览，不提供下载'},
    {time:'2026-12-21 09:15:38',who:'高志远',role:'浏览学习用户 · 生产技术部',act:'登录',obj:'—',ip:'10.18.20.31',res:'失败',note:'账号停用，认证未通过'}
  ],
  users:[
    {name:'李工',acc:'li.gong',org:'0104000004',prof:'设计',job:'信息化主管',role:'浏览学习用户 / 平台管理员',state:'正常'},
    {name:'赵工',acc:'zhao.g',org:'0104003905',prof:'通风',job:'主管工程师',role:'机关部室审核人',state:'正常'},
    {name:'王主任',acc:'wang.zr',org:'0104003905',prof:'通风',job:'部室负责人',role:'机关部室审核人',state:'正常'},
    {name:'陈主任',acc:'chen.zr',org:'0104003907',prof:'防治水',job:'部室负责人',role:'机关部室审核人',state:'正常'},
    {name:'孙主任',acc:'sun.zr',org:'0104003903',prof:'顶板',job:'部室负责人',role:'机关部室审核人',state:'正常'},
    {name:'高志远',acc:'gao.zy',org:'0104003903',prof:'顶板',job:'工程师',role:'浏览学习用户',state:'正常'},
    {name:'张矿生',acc:'zhang.ks',org:'0104003114',prof:'掘进',job:'技术员',role:'基层报送员',state:'正常'},
    {name:'王海峰',acc:'wang.hf',org:'0104003117',prof:'通风',job:'维修班长',role:'基层报送员',state:'正常'},
    {name:'陈建平',acc:'chen.jp',org:'010400311705',prof:'设计',job:'维修技师',role:'基层报送员',state:'正常'},
    {name:'马晓东',acc:'ma.xd',org:'0104003116',prof:'抽采',job:'技术员',role:'基层报送员',state:'正常'},
    {name:'孙立新',acc:'sun.lx',org:'0104003130',prof:'防治水',job:'工程师',role:'基层报送员',state:'正常'},
    {name:'周文斌',acc:'zhou.wb',org:'0104003030',prof:'掘进',job:'技术员',role:'本单位管理员',state:'停用'}
  ],
  favs:[
    {cat:'xiaogai',idx:0,date:'2026-10-08'},
    {cat:'weixiu',idx:0,date:'2026-10-05'},
    {cat:'tech',idx:0,date:'2026-09-28'},
    {cat:'tuzhi',idx:0,date:'2026-09-20'},
    {cat:'forum',idx:1,date:'2026-09-11'}
  ],
  recs:[
    {t:'皮带机跑偏自动纠偏装置',cat:'小改小革',unit:'掘进二队'},
    {t:'深部巷道冲击地压综合防治技术',cat:'技术创新',projectCat:'项目攻关',unit:'技术中心'},
    {t:'主通风机振动故障诊断与处理',cat:'维修技术（维修讲解视频）',unit:'机电队'},
    {t:'矿井主排水系统改造设计图',cat:'优秀设计图纸',unit:'机电队'}
  ],
  types:[
    {n:'技术创新',a:'文档、图纸、照片、计算说明',v:'详情页图文展示'},
    {n:'小改小革',a:'文档、现场照片',v:'详情页图文展示'},
    {n:'专业论坛',a:'文档、PDF、演示文稿',v:'详情页图文展示，附件在线预览'},
    {n:'优秀设计图纸',a:'PDF',v:'在线预览，不提供下载'},
    {n:'规程措施',a:'文档、PDF',v:'在线预览为主'},
    {n:'维修技术（维修讲解视频）',a:'视频文件、配套图纸',v:'在线播放'}
  ],
  devices:['主通风机','提升机','高压开关柜','矿用防爆开关'],
  faults:['异常振动','制动间隙异常','保护定值失效','触头烧蚀']
}
// ---- /初始数据 ----
