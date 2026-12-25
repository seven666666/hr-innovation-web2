import { defineStore } from 'pinia'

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
