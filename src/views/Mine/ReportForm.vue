<template>
  <div class="mine-page report-form">
    <div class="rf-head">
      <button class="rf-back" @click="$router.push('/mine/reports')">‹ 返回</button>
      <h1>成果填报</h1>
      <span class="rf-sub">字段按资源类型自动调整 · 提交后进入发布准入审核</span>
    </div>
    <div class="rf-tipbar">
      <span>填写前可下载模板与录制规范，减少返工</span>
      <button class="btn-ghost" @click="msg.success('成果说明模板已开始下载（原型演示）')">成果说明模板下载</button>
      <button class="btn-ghost" @click="msg.success('视频录制规范已开始下载（原型演示）')">视频录制要求下载</button>
    </div>
    <div class="rf-card">
      <h2>基本信息</h2>
      <div class="rf-grid">
        <div class="rf-field span4"><label>成果名称 <b class="req">*</b></label><input v-model="form.name" maxlength="50" placeholder="简明反映改了什么、解决了什么问题" /></div>
        <div class="rf-field"><label>资源类型 <b class="req">*</b></label>
          <n-select v-model:value="form.cat" :options="typeOpts" placeholder="选择资源类型" size="small" /></div>
        <div class="rf-field"><label>专业分类 <b class="req">*</b></label>
          <n-select v-model:value="form.prof" :options="profOpts" placeholder="从专业树选择" size="small" /></div>
        <div class="rf-field"><label>报送单位 <b class="req">*</b></label><OrgTreeSelect v-model="form.org" /></div>
        <div class="rf-field"><label>完成班组（选填）</label><input v-model="form.team" placeholder="班组或工作室" /></div>
        <div class="rf-field"><label>完成人 <b class="req">*</b></label><input v-model="form.person" placeholder="主创人，可多人" /></div>
        <div class="rf-field"><label>完成时间 <b class="req">*</b></label><input v-model="form.date" type="month" /></div>
        <div class="rf-field"><label>应用地点 <b class="req">*</b></label><input v-model="form.place" placeholder="工作面 / 硐室 / 设备型号" /></div>
        <div class="rf-field span4"><label>背景与问题 <b class="req">*</b></label><textarea v-model="form.bg" rows="2" placeholder="改进前存在的问题及影响" /></div>
        <div class="rf-field span4"><label>做法与创新点 <b class="req">*</b></label><textarea v-model="form.method" rows="3" placeholder="具体措施、改造内容，与图纸照片对应" /></div>
        <div class="rf-field span4"><label>效果 <b class="req">*</b></label><textarea v-model="form.effect" rows="2" placeholder="定量或定性描述，注明数据来源与统计时段" /></div>
        <div class="rf-field span4"><label>适用条件（选填）</label><input v-model="form.cond" placeholder="适用设备 / 工况 / 矿井条件" /></div>
        <div class="rf-field span4"><label>公开范围 <b class="req">*</b></label>
          <n-radio-group v-model:value="form.scope">
            <n-radio value="all">全公司可见</n-radio><n-radio value="prof">仅本专业可见</n-radio>
          </n-radio-group></div>
      </div>
    </div>
    <div class="rf-card">
      <h2>附件</h2>
      <p class="rf-hint">支持文档、PDF、图片；名称标注文件用途。图纸类附件仅支持 PDF 格式。</p>
      <div class="rf-attach">
        <div v-for="(a, i) in form.attach" :key="i" class="ra-row">
          <span>{{ a.name }}</span><em>{{ a.use }}</em><a class="op dan" @click="form.attach.splice(i, 1)">移除</a>
        </div>
        <button class="btn-ghost" @click="form.attach.push({ name: '附件-' + (form.attach.length + 1) + '.pdf', use: '成果说明' })">＋ 添加附件</button>
      </div>
    </div>
    <div class="rf-card">
      <label class="rf-declare"><input type="checkbox" v-model="form.agree" /> 已确认成果真实性、技术可靠性由报送单位负责</label>
    </div>
    <div class="rf-foot">
      <button class="btn-primary" @click="submit">提交发布申请</button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { reactive, ref } from 'vue'
import { NSelect, NRadio, NRadioGroup, useMessage } from 'naive-ui'
import { useRouter } from 'vue-router'
import OrgTreeSelect from '@/components/OrgTreeSelect.vue'
import { REPORT_TYPES } from '@/mock/data'
import { PROF_TREE } from '@/mock/proftree'

const msg = useMessage()
const router = useRouter()
const typeOpts = REPORT_TYPES.map(t => ({ label: t, value: t }))
const profOpts: any[] = []
;(function flat(ns: any[], d = 0) { ns.forEach(n => { profOpts.push({ label: '　'.repeat(d) + n.label, value: n.id }); if (n.children) flat(n.children, d + 1) }) })(PROF_TREE)

const form = reactive({
  name: '', cat: '', prof: '', org: '0104000004', team: '', person: '', date: '',
  place: '', cond: '', bg: '', method: '', effect: '', scope: 'all', agree: false,
  attach: [] as { name: string; use: string }[]
})
function submit() {
  if (!form.name) return msg.warning('请填写成果名称')
  if (!form.cat) return msg.warning('请选择资源类型')
  if (!form.prof) return msg.warning('请选择专业分类')
  if (!form.org) return msg.warning('请选择报送单位')
  if (!form.agree) {
    msg.warning('请勾选责任声明')
    return
  }
  msg.success('已提交发布申请，等待审核部室准入审核')
  router.push('/mine/reports')
}
</script>

<style scoped lang="scss">
.rf-head { display: flex; align-items: center; gap: 12px; margin-bottom: 14px; }
.rf-head h1 { font-size: 20px; }
.rf-sub { font-size: 12px; color: var(--t3); }
.rf-back { padding: 5px 12px; border: 1px solid var(--line); border-radius: var(--r-sm); background: #fff; cursor: pointer; font-size: 12px; }
.rf-tipbar { display: flex; align-items: center; gap: 10px; padding: 9px 14px; margin-bottom: 12px; background: var(--brand-bg); border: 1px solid #D4E8FD; border-radius: var(--r-md); font-size: 12px; color: var(--t2); }
.btn-ghost { padding: 4px 12px; font-size: 11.5px; border: 1px solid #BBD8F7; border-radius: var(--r-sm); background: #fff; color: var(--brand-active); cursor: pointer; }
.rf-card { background: var(--card); border: 1px solid var(--line); border-radius: var(--r-lg); padding: 14px 16px; margin-bottom: 12px; }
.rf-card h2 { font-size: 14px; margin-bottom: 10px; }
.rf-grid { display: grid; grid-template-columns: repeat(2, minmax(0,1fr)); gap: 10px 14px; }
.rf-field { display: flex; flex-direction: column; gap: 4px; }
.rf-field.span4 { grid-column: span 2; }
.rf-field label { font-size: 12px; color: var(--t2); }
.req { color: var(--danger-text); }
.rf-field input, .rf-field textarea { border: 1px solid var(--line); border-radius: var(--r-sm); padding: 7px 9px; font-size: 13px; font-family: inherit; }
.rf-field textarea { resize: vertical; }
.rf-hint { font-size: 11px; color: var(--t4); margin-bottom: 8px; }
.ra-row { display: flex; justify-content: space-between; padding: 6px 0; border-bottom: 1px dashed var(--line2); font-size: 12.5px; }
.ra-row span { color: var(--brand); font-weight: 600; }
.ra-row em { font-style: normal; font-size: 11px; color: var(--t4); }
.op.dan { color: var(--danger-text); cursor: pointer; }
.rf-declare { display: flex; align-items: center; gap: 8px; font-size: 12px; color: var(--t2); }
.rf-foot { display: flex; justify-content: flex-end; padding: 4px 0 20px; }
.btn-primary { padding: 9px 20px; background: var(--brand); color: #fff; border: none; border-radius: var(--r-md); font-size: 13px; cursor: pointer; }
.btn-primary:hover { background: var(--brand-deep); }
@include phone {
  .rf-grid { grid-template-columns: minmax(0, 1fr); }
  .rf-field.span4 { grid-column: span 1; }
  .rf-head { flex-wrap: wrap; }
  .rf-foot .btn-primary { width: 100%; }
}
</style>
