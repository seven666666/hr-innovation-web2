<!--
  CfgOther.vue — 其它配置
  职责：维护首页推荐位的增删与排序，以及附件上限、水印文案、预览日志等系统参数
  依赖：useContentStore（内容仓库）/ IconLink（上移下移与删除图标按钮）/ NSelect（下拉选择）
-->
<template>
  <div class="mine-page admin-page">
    <!-- ---- 页头与页签 ---- -->
    <h1 class="mp-title">其它配置</h1>
    <div class="mp-panel">
      <div class="mp-tabs">
        <button v-for="t in tabs" :key="t" :class="{ on: tab === t }" @click="tab = t">{{ t }}</button>
      </div>
      <!-- ---- 首页推荐位 ---- -->
      <template v-if="tab === '首页推荐位'">
        <div class="rec-actions"><button class="filter-search" @click="addRec">＋ 新增推荐</button></div>
        <div class="tbl">
          <div class="tbl-row head"><div>序号</div><div>推荐成果</div><div>单位</div><div>操作</div></div>
          <div v-for="(r, i) in recs" :key="i" class="tbl-row">
            <div><span class="rk">{{ i + 1 }}</span></div>
            <div><b>{{ r.t }}</b><span class="wk-tag n" style="margin-left:8px">{{ r.cat }}</span></div>
            <div>{{ r.unit }}</div>
            <div class="ops">
              <IconLink type="up" @click="move(i, -1)" />
              <IconLink type="down" @click="move(i, 1)" />
              <IconLink type="del" dan @click="recs.splice(i, 1)" />
            </div>
          </div>
        </div>
        <p class="rec-hint">推荐位仅收录已发布成果，由平台管理员维护；成果被下架后由系统自动移出推荐位，不保留停用记录。排序即首页展示顺序。</p>
      </template>
      <!-- ---- 系统参数 ---- -->
      <template v-else>
        <div class="sys-form">
          <div class="wk-field"><label>附件单文件大小上限</label><input v-model="sys.size" /><span class="hint">单位 MB；上传时自动校验文件类型与大小</span></div>
          <div class="wk-field"><label>资料预览水印</label><input :value="'固定启用（不允许配置）'" disabled /><span class="hint">预览行为记录日志</span></div>
          <div class="wk-field"><label>水印文字</label><input v-model="content.watermarkText" /><span class="hint">全局页面与弹框均显示水印，仅文案可维护</span></div>
          <div class="wk-field"><label>预览日志</label>
            <n-select v-model:value="sys.log" :options="[{ label: '启用', value: '启用' }, { label: '停用', value: '停用' }]" size="small" style="width:160px" /></div>
        </div>
      </template>
    </div>
  </div>
</template>

<script setup lang="ts">
import { reactive, ref } from 'vue'
import { NSelect } from 'naive-ui'
import { useContentStore } from '@/stores/content'
import IconLink from '@/components/IconLink.vue'

// ---- 数据来源 ----
const content = useContentStore()
const tab = ref('首页推荐位')
const tabs = ['首页推荐位', '系统参数']
const recs = content.recs
const sys = reactive({ size: '100', log: '启用' })
// ---- /数据来源 ----

// ---- 推荐位排序 ----
function move(i: number, d: number) {
  const j = i + d
  if (j < 0 || j >= recs.length) return
  const tmp = recs[i]; recs[i] = recs[j]; recs[j] = tmp
}
function addRec() { recs.push({ t: '新推荐成果', cat: '小改小革', unit: '—' }) }
// ---- /推荐位排序 ----
</script>

<style scoped>
/* ---- 推荐位列表 ---- */
.rec-actions { padding: 10px 14px; border-bottom: 1px solid var(--line2); }
.tbl-row { display: grid; grid-template-columns: 60px 1.6fr 1fr 120px; gap: 8px; padding: 10px 14px; border-bottom: 1px solid var(--line2); align-items: center; font-size: 13px; }
.tbl-row.head { font-weight: 600; color: var(--t2); background: var(--subtle); font-size: 12px; }
.rk { width: 22px; height: 22px; border-radius: 6px; background: var(--subtle); display: inline-flex; align-items: center; justify-content: center; font-size: 11px; color: var(--t3); }
.ops { gap: 4px; }
.rec-hint { padding: 10px 14px; font-size: 11px; color: var(--t4); }
/* ---- 系统参数表单 ---- */
.sys-form { padding: 14px 16px; }
.wk-field { display: flex; align-items: center; gap: 12px; padding: 8px 0; border-bottom: 1px dashed var(--line2); }
.wk-field label { width: 140px; font-size: 12px; color: var(--t2); flex-shrink: 0; }
.wk-field input { flex: 1; max-width: 320px; height: 30px; border: 1px solid var(--line); border-radius: var(--r-sm); padding: 0 8px; font-size: 12px; }
.wk-field input:disabled { background: var(--subtle); color: var(--t4); }
.hint { font-size: 11px; color: var(--t4); }
</style>
