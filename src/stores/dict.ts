import { defineStore } from 'pinia'
import { PROF_TREE } from '@/mock/proftree'
import { WK_DATA } from '@/mock/data'

export const useDictStore = defineStore('dict', {
  state: () => ({
    profTree: PROF_TREE,
    types: WK_DATA.types,
    devices: WK_DATA.devices,
    faults: WK_DATA.faults
  })
})
