import { createRouter, createWebHashHistory } from 'vue-router'

const legacyCats: Record<string, { project: string; offset?: number }> = {
  gongguan: { project: '项目攻关' },
  chengguo: { project: '成果转化', offset: 4 }
}

const router = createRouter({
  history: createWebHashHistory(),
  routes: [
    { path: '/', component: () => import('@/views/HomeView.vue') },
    { path: '/list/:cat', component: () => import('@/views/ListView.vue'), props: true },
    { path: '/detail/:cat/:idx', component: () => import('@/views/DetailView.vue'), props: true },
    { path: '/search', component: () => import('@/views/SearchView.vue') },
    { path: '/video', component: () => import('@/views/VideoView.vue') },
    { path: '/mine/reports', component: () => import('@/views/Mine/MyReports.vue') },
    { path: '/mine/report-form', component: () => import('@/views/Mine/ReportForm.vue') },
    { path: '/mine/audits', component: () => import('@/views/Mine/MyAudits.vue') },
    { path: '/mine/takedown', component: () => import('@/views/Mine/Takedown.vue') },
    { path: '/mine/profile', component: () => import('@/views/Mine/Profile.vue') },
    { path: '/mine/favs', component: () => import('@/views/Mine/Favs.vue') },
    { path: '/mine/stats', component: () => import('@/views/Mine/Stats.vue') },
    { path: '/mine/logs', component: () => import('@/views/Mine/Logs.vue') },
    { path: '/admin/cat', component: () => import('@/views/Admin/CfgCat.vue') },
    { path: '/admin/user', component: () => import('@/views/Admin/CfgUser.vue') },
    { path: '/admin/other', component: () => import('@/views/Admin/CfgOther.vue') }
  ]
})

router.beforeEach(to => {
  const cat = String(to.params.cat || '')
  const legacy = legacyCats[cat]
  if (!legacy) return true
  if (to.path.startsWith('/detail/')) {
    const idx = Number(to.params.idx) + (legacy.offset || 0)
    return { path: `/detail/tech/${idx}`, query: { project: legacy.project } }
  }
  return { path: '/list/tech', query: { project: legacy.project } }
})

export default router
