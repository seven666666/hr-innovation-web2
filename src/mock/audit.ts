export interface IndepCfg {
  on: boolean
  dept?: string
}

export const WK_INDEP: Record<string, IndepCfg> = {
  ytsf:{on:true,dept:'0104003905'},dice:{on:true,dept:'0104003907'},production:{on:true,dept:'0104003903'},
  'ytsf-safety':{on:true,dept:'0104003904'}
}
