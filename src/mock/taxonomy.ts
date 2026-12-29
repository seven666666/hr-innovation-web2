/**
 * taxonomy.ts — 资源类型字典与旧值兼容
 * 职责：定义可报送资源类型与项目分类，归一化一期遗留的资源类型 / 项目分类旧值，并提供展示用格式化工具；不涉及具体条目数据
 */

// ---- 类型定义 ----
export interface ResourceTypeDef {
  value: string
  key: string
  shortName: string
}

// ---- /类型定义 ----

// ---- 资源类型 ----
// RESOURCE_TYPES 为可报送资源类型的唯一来源，新增栏目需同步此处；value 用于展示与落库，key 对应 mock/contents 的栏目键
export const RESOURCE_TYPES: ResourceTypeDef[] = [
  { value: '技术创新', key: 'tech', shortName: '技术创新' },
  { value: '小改小革', key: 'xiaogai', shortName: '小改小革' },
  { value: '专业论坛', key: 'forum', shortName: '专业论坛' },
  { value: '优秀设计图纸', key: 'tuzhi', shortName: '优秀设计图纸' },
  { value: '规程措施', key: 'guicheng', shortName: '规程措施' },
  { value: '维修技术（维修讲解视频）', key: 'weixiu', shortName: '维修技术' }
]

export const REPORT_TYPES = RESOURCE_TYPES.map(t => t.value)
export const PROJECT_CATEGORIES = ['项目攻关', '成果转化', '知识产权', '获奖论文', '对外交流']
// ---- /资源类型 ----

// ---- 旧值映射 ----
const LEGACY_TYPES: Record<string, string> = {
  技术攻关: '技术创新',
  科技创新: '技术创新',
  科技成果: '技术创新',
  维修讲解视频: '维修技术（维修讲解视频）'
}

const LEGACY_PROJECTS: Record<string, string> = {
  技术攻关: '项目攻关',
  科技创新: '成果转化',
  科技成果: '成果转化'
}
// ---- /旧值映射 ----

// ---- 纯函数工具 ----
/** 将一期遗留的资源类型旧值归一为当前资源类型值 */
export function normalizeResourceType(cat: string): string {
  return LEGACY_TYPES[cat] || cat
}

/** 按资源类型值或栏目 key 取资源类型定义，匹配不到返回 undefined */
export function resourceTypeDef(cat: string): ResourceTypeDef | undefined {
  const value = normalizeResourceType(cat)
  return RESOURCE_TYPES.find(t => t.value === value || t.key === cat)
}

/** 取资源类型对应的栏目键，未收录时原样返回入参 */
export function catKeyForResource(cat: string): string {
  return resourceTypeDef(cat)?.key || cat
}

/** 项目分类优先取入参，缺失时按旧值映射推断，均无则返回空串 */
export function inferProjectCat(cat: string, projectCat?: string): string {
  if (projectCat && PROJECT_CATEGORIES.includes(projectCat)) return projectCat
  return LEGACY_PROJECTS[cat] || ''
}

/** 拼接展示用资源类型文案，短名模式取 shortName，技术创新附带项目分类 */
export function formatResourceCat(cat: string, projectCat?: string, short = false): string {
  const def = resourceTypeDef(cat)
  const name = short ? def?.shortName || normalizeResourceType(cat) : normalizeResourceType(cat)
  return normalizeResourceType(cat) === '技术创新' && projectCat ? `${name} · ${projectCat}` : name
}
// ---- /纯函数工具 ----
