/**
 * contents.ts — 成果栏目与展示条目初始数据
 * 职责：定义成果栏目（CATS）与各栏目展示条目（ITEMS），并提供全栏目合集查询；不参与报送、审核与收藏等流程状态
 */

// ---- 类型定义 ----
export interface CatDef { name: string; desc: string; count: number }
export interface ContentItem {
  t: string; s: string; unit: string; person: string; prof: string; date: string
  views: number; tag?: string; tagc?: string; type: string; projectCat?: string
  duration?: string; speaker?: string; device?: string; system?: string; fault?: string; plays?: number
}

// ---- /类型定义 ----

// ---- 栏目定义 ----
// CATS 为栏目元数据，count 为原型演示用的展示数量，仅允许通过 useContentStore（内容仓库）读取
export const CATS: Record<string, CatDef> = {
  tech:{name:'技术创新',desc:'收录技术攻关、成果转化、知识产权、获奖论文与对外交流等创新成果',count:30},
  xiaogai:{name:'小改小革',desc:'收录职工立足岗位形成的小发明、小创造、小革新，聚焦一线工具与工艺改进',count:24},
  forum:{name:'专业论坛',desc:'以成果展示形式呈现论坛专栏中的创新成果与典型经验',count:6},
  tuzhi:{name:'优秀设计图纸',desc:'收录具有推广价值的优秀设计图纸，图纸资料仅支持 PDF 格式',count:3},
  guicheng:{name:'规程措施',desc:'收录可推广的作业规程、安全技术措施等规范性资料',count:3},
  weixiu:{name:'维修技术',desc:'收录井上下供电与电气设备的检修工艺、故障处理与整定计算视频资料',count:31},
  hangye:{name:'行业简讯',desc:'收录行业政策动态、技术前沿与企业创新交流简讯',count:0}
}

// ---- /栏目定义 ----

// ---- 成果条目 ----
// ITEMS 为原型初始条目，键为栏目 key，条目字段结构与 ContentItem 一一对应，同质度高故统一在此说明，仅允许通过 useContentStore（内容仓库）修改
export const ITEMS: Record<string, ContentItem[]> = {
  xiaogai:[
    {t:'皮带机跑偏自动纠偏装置',s:'针对带式输送机跑偏频发问题，设计一套机械式自动纠偏装置，利用跑偏冲击力触发纠偏机构，实现无人值守自动纠偏，显著降低撕带风险。',unit:'掘进二队',person:'张矿生',prof:'掘进',date:'2026-09-12',views:1280,tag:'已推广',tagc:'g',type:'belt'},
    {t:'综采支架液压系统快速接头改进',s:'对液压支架管路接头结构进行优化，采用新型快插式接头替代传统螺纹连接，拆装时间由 8 分钟缩短至 2 分钟，提升检修效率。',unit:'综采一队',person:'李卫东',prof:'采煤',date:'2026-08-30',views:965,tag:'已获奖',tagc:'o',type:'support'},
    {t:'局部通风机双电源自动切换装置',s:'实现主备电源失电后 0.3 秒内自动切换，保障井下局部通风连续性，避免停风导致的瓦斯积聚安全隐患。',unit:'机电队',person:'王海峰',prof:'通风',date:'2026-08-15',views:842,tag:'已应用',tagc:'b',type:'fan'},
    {t:'采煤机截齿磨损在线监测装置',s:'通过传感器实时采集截齿受力与温度数据，结合算法判断磨损程度并提前预警，减少截齿更换频次与停机时间。',unit:'综采二队',person:'赵振华',prof:'采煤',date:'2026-07-28',views:731,tag:'已推广',tagc:'g',type:'drill'},
    {t:'井下电缆挂钩快速安装工具',s:'设计专用电缆挂钩安装工具，替代人工攀爬固定，安装效率提升 3 倍，作业安全性显著提高。',unit:'机电队',person:'陈建平',prof:'设计',date:'2026-07-10',views:612,tag:'已应用',tagc:'b',type:'cable'},
    {t:'皮带巷喷雾降尘联动改造',s:'将喷雾装置与皮带运行信号联动，实现有煤流时自动喷雾、无煤流时停止，年节约用水约 1.2 万吨。',unit:'通风队',person:'刘志强',prof:'防尘',date:'2026-06-22',views:588,tag:'已获奖',tagc:'o',type:'spray'},
    {t:'单体液压支柱注液枪改进',s:'优化注液枪密封结构与扳机行程，解决冬季低温漏液问题，操作更加省力可靠。',unit:'综采一队',person:'孙立新',prof:'采煤',date:'2026-06-05',views:470,tag:'已应用',tagc:'b',type:'support'},
    {t:'矿车掉道复位器',s:'针对矿车掉道人工复位困难，研制杠杆式复位器，单人即可在 3 分钟内完成复位，降低劳动强度。',unit:'运输队',person:'周文斌',prof:'掘进',date:'2026-05-18',views:445,tag:'已推广',tagc:'g',type:'belt'}
  ],
  tech:[
    {t:'深部巷道冲击地压综合防治技术',s:'针对 -800m 水平深部开采冲击地压威胁，形成"预测—卸压—支护—监测"一体化防治技术体系。',unit:'技术中心',person:'郑国栋',prof:'顶板',date:'2026-09-02',views:1520,tag:'已获奖',tagc:'o',type:'drawing',projectCat:'项目攻关'},
    {t:'薄煤层智能化开采技术攻关',s:'攻克 1.2m 以下薄煤层智能化开采难题，实现工作面无人值守、远程干预，回采工效提升 40%。',unit:'技术中心',person:'何建民',prof:'采煤',date:'2026-08-11',views:1180,tag:'已推广',tagc:'g',type:'support',projectCat:'项目攻关'},
    {t:'瓦斯抽采钻孔密封新技术',s:'研发新型封孔材料与工艺，钻孔密封有效期由 30 天延长至 90 天，抽采浓度提升 25%。',unit:'通风队',person:'马晓东',prof:'抽采',date:'2026-07-19',views:920,tag:'已应用',tagc:'b',type:'drill',projectCat:'项目攻关'},
    {t:'综放工作面端头支护优化方案',s:'优化端头支护参数与工艺，解决端头顶板管理难题，减少支护材料消耗 18%。',unit:'综采一队',person:'高志远',prof:'顶板',date:'2026-06-30',views:680,tag:'已推广',tagc:'g',type:'support',projectCat:'项目攻关'},
    {t:'智能化综采工作面成套技术',s:'集成采煤机记忆截割、液压支架自动跟机、视频监控等技术，建成首个智能化示范工作面。',unit:'技术中心',person:'郑国栋',prof:'采煤',date:'2026-09-15',views:1860,tag:'已获奖',tagc:'o',type:'support',projectCat:'成果转化'},
    {t:'选煤厂重介系统智能控制系统',s:'实现重介密度自动调节与加药智能控制，精煤回收率提升 1.8 个百分点。',unit:'洗煤厂',person:'刘志强',prof:'资源',date:'2026-08-26',views:990,tag:'已推广',tagc:'g',type:'belt',projectCat:'成果转化'},
    {t:'矿井废水循环利用系统',s:'构建矿井水分级处理与回用系统，回用率达 85%，年节约水资源与排污费用显著。',unit:'电力分公司',person:'孙立新',prof:'防治水',date:'2026-07-08',views:720,tag:'已应用',tagc:'b',type:'spray',projectCat:'成果转化'}
  ],
  weixiu:[
    {t:'主通风机振动故障诊断与处理',s:'总结主通风机异常振动的典型特征与诊断方法，形成标准化检修工艺卡，故障处理时间缩短 50%。',unit:'机电队',person:'王海峰',prof:'变频类',date:'2026-09-08',views:1105,tag:'已推广',tagc:'g',type:'fan',duration:'08:32',speaker:'王海峰',device:'主通风机',system:'通风系统',fault:'异常振动',plays:1105},
    {t:'提升机液压制动系统检修工艺',s:'规范提升机制动系统检修流程与验收标准，明确关键配合间隙与试验要求，保障提升安全。',unit:'机电队',person:'陈建平',prof:'采煤机类',date:'2026-08-20',views:876,tag:'已应用',tagc:'b',type:'cable',duration:'06:45',speaker:'陈建平',device:'提升机',system:'提升系统',fault:'制动间隙异常',plays:876},
    {t:'高压开关柜继电保护整定计算',s:'整理井下高压开关柜保护整定计算方法与典型案例，为机电专业人员提供快速查阅依据。',unit:'机电队',person:'李卫东',prof:'变频类',date:'2026-07-15',views:764,tag:'已应用',tagc:'b',type:'drawing',duration:'12:18',speaker:'李卫东',device:'高压开关柜',system:'供电系统',fault:'保护定值失效',plays:764},
    {t:'矿用防爆开关常见故障处理汇编',s:'汇总 30 余种防爆开关典型故障现象、原因分析与处理方法，配实物图示，便于班组查阅。',unit:'机电队',person:'张矿生',prof:'变频类',date:'2026-06-12',views:690,tag:'已获奖',tagc:'o',type:'cable',duration:'09:56',speaker:'张矿生',device:'矿用防爆开关',system:'电气防爆',fault:'触头烧蚀',plays:690}
  ],
  guicheng:[
    {t:'综采工作面过断层安全技术措施',s:'针对工作面过断层期间顶板破碎、片帮风险增大的问题，明确超前支护、割煤控制、人员站位和应急处置要求，指导现场规范作业。',unit:'生产技术部',person:'高志远',prof:'顶板',date:'2026-09-10',views:860,tag:'已获奖',tagc:'o',type:'drawing'},
    {t:'井下电气设备检修安全操作规程',s:'规范井下电气设备停电、验电、放电、挂牌、闭锁及恢复送电流程，明确检修人员职责和安全确认节点。',unit:'机电队',person:'陈建平',prof:'设计',date:'2026-08-18',views:720,tag:'已应用',tagc:'b',type:'cable'},
    {t:'瓦斯抽采钻孔封孔作业规程',s:'统一瓦斯抽采钻孔封孔材料配比、封孔深度、质量检验和漏气处理要求，提高抽采钻孔密封质量。',unit:'通风队',person:'马晓东',prof:'抽采',date:'2026-07-22',views:640,tag:'已推广',tagc:'g',type:'drill'}
  ],
  tuzhi:[
    {t:'矿井主排水系统改造设计图',s:'包含主排水泵房设备布置、管路走向、供电系统及排水能力校核，为矿井排水系统改造提供完整设计依据。',unit:'机电队',person:'孙立新',prof:'防治水',date:'2026-09-14',views:920,tag:'已获奖',tagc:'o',type:'drawing'},
    {t:'采区变电所供电系统设计图',s:'明确采区变电所高低压系统接线、设备选型、保护配置及电缆敷设路径，满足采区供电设计规范要求。',unit:'机电队',person:'李卫东',prof:'设计',date:'2026-08-28',views:780,tag:'已应用',tagc:'b',type:'drawing'},
    {t:'皮带运输巷喷雾降尘设计图',s:'结合皮带运输巷现场条件，完成喷雾点位、供水管路、控制阀门和联动控制线路设计，提升综合防尘效果。',unit:'通风队',person:'刘志强',prof:'防尘',date:'2026-07-16',views:610,tag:'已推广',tagc:'g',type:'spray'}
  ],
  forum:[
    {t:'井下电机车智能防撞装置',s:'通过雷达测距与声光报警联动，实现机车运行前方障碍物实时探测和自动减速，降低井下运输碰撞风险。',unit:'运输队',person:'周文斌',prof:'综掘司机论坛',date:'2026-09-18',views:1360,tag:'已推广',tagc:'g',type:'belt'},
    {t:'皮带托辊快速更换专用工具',s:'采用卡扣式受力结构，实现单人快速拆装托辊，单次更换时间由 15 分钟缩短至 5 分钟。',unit:'掘进二队',person:'张矿生',prof:'综掘司机论坛',date:'2026-09-06',views:1025,tag:'已获奖',tagc:'o',type:'belt'},
    {t:'风门远程控制与状态监测装置',s:'实现风门开闭状态远传、车辆自动感应与故障报警，减少人工启闭频次，保障通风系统稳定。',unit:'通风队',person:'王海峰',prof:'综掘司机论坛',date:'2026-08-24',views:918,tag:'已应用',tagc:'b',type:'fan'},
    {t:'巷道锚杆支护质量快速检测仪',s:'集成锚杆受力、间距与外露长度检测功能，检测数据自动记录，提升支护质量验收效率。',unit:'掘进一队',person:'高志远',prof:'综掘司机论坛',date:'2026-08-09',views:806,tag:'已推广',tagc:'g',type:'drawing'},
    {t:'主排水泵无人值守改造',s:'通过液位、流量与电流联动控制，实现主排水系统自动启停、轮换运行和异常预警。',unit:'机电队',person:'陈建平',prof:'发电论坛',date:'2026-07-26',views:742,tag:'已应用',tagc:'b',type:'spray'},
    {t:'矸石仓智能分选与输送系统',s:'优化矸石分流与输送工艺，实现煤矸自动识别和分类转运，降低人工分选强度与矸石混煤率。',unit:'洗煤厂',person:'刘志强',prof:'洗煤轮胎',date:'2026-07-12',views:665,tag:'已获奖',tagc:'o',type:'drawing'}
  ],
  hangye:[]
}
// ---- /成果条目 ----

// ---- 合集工具 ----
/** 汇总所有栏目的条目，用于首页与全局搜索 */
export function allContents(): ContentItem[] {
  const out: ContentItem[] = []
  Object.keys(ITEMS).forEach(k => out.push(...ITEMS[k]))
  return out
}
// ---- /合集工具 ----
