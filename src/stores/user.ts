/**
 * user.ts — 当前登录用户仓库
 * 职责：持有当前用户身份与角色，派生管理员 / 审核人判定；不承载权限点与组织数据
 */
import { defineStore } from 'pinia'

// ---- Store 定义 ----
// 原型固定以多头衔账号演示，角色变更通过页面切换而非接口
export const useUserStore = defineStore('user', {
  state: () => ({
    name: '李工',
    acc: 'li.gong',
    org: '0104000004',
    roles: ['浏览学习用户', '平台管理员'] as string[]
  }),
  getters: {
    isAdmin: (s) => s.roles.includes('平台管理员'),
    isAuditor: (s) => s.roles.some(r => r.includes('审核'))
  }
})
// ---- /Store 定义 ----
