import { defineStore } from 'pinia'
import { CATS, ITEMS } from '@/mock/contents'
import { WK_DATA } from '@/mock/data'

export const useContentStore = defineStore('content', {
  state: () => ({
    cats: CATS,
    items: ITEMS,
    recs: [...WK_DATA.recs],
    favs: [...WK_DATA.favs],
    reports: [...WK_DATA.reports],
    audits: [...WK_DATA.audits],
    auditsDone: [...WK_DATA.auditsDone],
    down: [...WK_DATA.down],
    logs: [...WK_DATA.logs]
  })
})
