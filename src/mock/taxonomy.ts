export interface ResourceTypeDef {
  value: string
  key: string
  shortName: string
}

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

export function normalizeResourceType(cat: string): string {
  return LEGACY_TYPES[cat] || cat
}

export function resourceTypeDef(cat: string): ResourceTypeDef | undefined {
  const value = normalizeResourceType(cat)
  return RESOURCE_TYPES.find(t => t.value === value || t.key === cat)
}

export function catKeyForResource(cat: string): string {
  return resourceTypeDef(cat)?.key || cat
}

export function inferProjectCat(cat: string, projectCat?: string): string {
  if (projectCat && PROJECT_CATEGORIES.includes(projectCat)) return projectCat
  return LEGACY_PROJECTS[cat] || ''
}

export function formatResourceCat(cat: string, projectCat?: string, short = false): string {
  const def = resourceTypeDef(cat)
  const name = short ? def?.shortName || normalizeResourceType(cat) : normalizeResourceType(cat)
  return normalizeResourceType(cat) === '技术创新' && projectCat ? `${name} · ${projectCat}` : name
}
