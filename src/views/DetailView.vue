<!--
  DetailView.vue — 成果详情页
  职责：展示单条成果的简介、附件与视频信息，并支持收藏
  依赖：useContentStore（内容仓库）/ ContentItem（展示条目类型）/ CATS（栏目字典）/ CoverImage（封面示意图）/ VideoPlayer（视频播放器）
-->
<template>
  <div class="detail-view">
    <!-- ---- 返回栏 ---- -->
    <button class="back-btn" @click="goBack">
      <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2"><path d="m15 18-6-6 6-6"/></svg>返回{{ detailReturn === 'home' ? '首页' : '列表' }}
    </button>
    <!-- ---- 视频模式 ---- -->
    <div v-if="cat === 'weixiu'" class="video-wrap">
      <div class="video-title-row">
        <h1>{{ item.t }}</h1>
        <button type="button" class="rd-fav-btn" :class="{ on: isFav }" @click="toggleFav">
          <svg viewBox="0 0 24 24" width="15" height="15" :fill="isFav ? 'currentColor' : 'none'" stroke="currentColor" stroke-width="2"><path d="m12 2.8 2.8 5.7 6.3.9-4.6 4.4 1.1 6.2-5.6-2.9-5.6 2.9 1.1-6.2L2.9 9.4l6.3-.9z"/></svg>
          {{ isFav ? '已收藏' : '收藏' }}
        </button>
      </div>
      <VideoPlayer :item="item" />
    </div>
    <!-- ---- 详情主体 ---- -->
    <div v-else class="rd-layout">
      <div class="rd-main">
        <div class="rd-head">
          <div class="rd-title-row">
            <h1>{{ item.t }}</h1>
            <span v-if="item.tag" class="tag" :class="item.tagc === 'o' ? 'o' : item.tagc === 'g' ? 'g' : 'b'">{{ item.tag }}</span>
            <button type="button" class="rd-fav-btn" :class="{ on: isFav }" @click="toggleFav">
              <svg viewBox="0 0 24 24" width="15" height="15" :fill="isFav ? 'currentColor' : 'none'" stroke="currentColor" stroke-width="2"><path d="m12 2.8 2.8 5.7 6.3.9-4.6 4.4 1.1 6.2-5.6-2.9-5.6 2.9 1.1-6.2L2.9 9.4l6.3-.9z"/></svg>
              {{ isFav ? '已收藏' : '收藏' }}
            </button>
          </div>
          <div class="rd-metabar">
            <div class="rd-meta">
              <span><svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="4" width="18" height="16" rx="2"/><path d="M7 8h10M7 12h10M7 16h6"/></svg><b>栏目</b>{{ CATS[cat]?.name }}</span>
              <span v-if="item.projectCat"><svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 7h18M3 12h18M3 17h12"/></svg><b>项目类别</b>{{ item.projectCat }}</span>
              <span v-if="item.prof"><svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2"><path d="M20.6 13.4 12.4 21.6a2 2 0 0 1-2.8 0L3 15V3h12l5.6 5.6a2 2 0 0 1 0 2.8z"/><circle cx="7.5" cy="7.5" r="1.3"/></svg><b>专业</b>{{ item.prof }}</span>
              <span><svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 21h18M5 21V8l7-5 7 5v13"/></svg><b>单位</b>{{ item.unit }}</span>
              <span><svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/></svg><b>完成人</b>{{ item.person }}</span>
              <span><svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M16 3v4M8 3v4M3 11h18"/></svg><b>完成时间</b>{{ item.date }}</span>
              <span><svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2"><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/></svg>{{ item.views }} 次浏览</span>
            </div>
            <button class="rd-more-btn" type="button" :class="{ open: moreOpen }" :aria-expanded="moreOpen" @click="moreOpen = !moreOpen">更多信息<svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" stroke-width="2.2"><path d="m6 9 6 6 6-6"/></svg></button>
          </div>
          <div class="rd-more-panel" :class="{ open: moreOpen }">
            <div class="rd-fields">
              <div class="rd-field"><b>应用地点</b>{{ item.place || item.unit + '作业现场' }}</div>
              <div class="rd-field"><b>公开范围</b>{{ item.scope || '全公司可见' }}</div>
              <div class="rd-field"><b>责任声明</b>{{ item.statement || '报送单位对成果真实性、技术可靠性负责' }}</div>
            </div>
          </div>
        </div>
        <div class="rd-cover">
          <CoverImage :type="item.type" :alt="item.t" />
          <span class="rd-cover-ph">AI 示意图</span>
        </div>
        <div class="rd-sections">
          <div class="rd-sec">
            <h3><span class="rd-sec-ico"><svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 3a6 6 0 0 0-4 10.5c.8.7 1.5 1.5 1.5 2.5h5c0-1 .7-1.8 1.5-2.5A6 6 0 0 0 12 3zM9.5 19h5M10.5 22h3"/></svg></span>背景与问题</h3>
            <p>{{ item.background || item.s }}</p>
          </div>
          <div class="rd-sec">
            <h3><span class="rd-sec-ico"><svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2"><path d="M14.7 6.3a4 4 0 0 0-5 5L4 17l3 3 5.7-5.7a4 4 0 0 0 5-5L15 12l-3-3 2.7-2.7z"/></svg></span>做法与创新点</h3>
            <p>{{ item.practice || `围绕"${item.t}"，对原有工艺、设备结构或作业流程进行针对性改进，形成可复制、可推广的实施路径，并在现场完成验证。` }}</p>
          </div>
          <div class="rd-sec">
            <h3><span class="rd-sec-ico"><svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/></svg></span>效果</h3>
            <p>{{ item.effect || `应用后现场作业效率、安全性和经济性均有改善，成果已在${item.unit}稳定运行，具备在公司范围内推广借鉴的价值。` }}</p>
          </div>
          <div class="rd-sec">
            <h3><span class="rd-sec-ico"><svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 11l3 3 8-8"/><path d="M20 12v7a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h9"/></svg></span>适用条件</h3>
            <p>{{ item.condition || '适用于同类设备、工况及矿井条件；推广时可结合现场实际进行参数调整和工艺优化。' }}</p>
          </div>
        </div>
      </div>
      <!-- ---- 侧栏资料 ---- -->
      <aside class="rd-side">
        <div v-if="item.tag === '已获奖'" class="rd-box">
          <div class="rd-box-head"><h3><svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="8" r="5"/><path d="m8.5 12-1 9 4.5-2.5 4.5 2.5-1-9"/></svg>证书</h3><span class="tag o">已获奖</span></div>
          <div class="rd-box-body">
            <div class="cert-card">
              <div class="cert-ico"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6M9 14l2 2 4-4"/></svg></div>
              <div class="cert-body">
                <div class="cert-row"><span class="cert-name">获奖证书</span><span class="tag o">已获奖</span></div>
                <div class="cert-meta">PDF · 1.6 MB</div>
                <a class="fi-preview" href="javascript:void(0)">在线预览</a>
              </div>
            </div>
          </div>
        </div>
        <div class="rd-box">
          <div class="rd-box-head">
            <h3><svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2"><path d="M21.4 11.6 12.4 20.6a6 6 0 0 1-8.5-8.5l8.7-8.7a4 4 0 0 1 5.7 5.7l-8.7 8.7a2 2 0 0 1-2.8-2.8l8-8"/></svg>附件资料</h3><span class="hs-more">{{ attachments.length }} 个</span>
          </div>
          <div class="rd-box-body">
            <div v-for="f in attachments" :key="f.n" class="rd-attach">
              <div class="file-ico pdf"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6M8 13h8M8 17h6"/></svg></div>
              <div class="fi-body">
                <div class="fi-name">{{ f.n }}</div>
                <div class="fi-meta">{{ f.m }}</div>
                <div class="fi-remark">用途备注：{{ f.remark || '—' }}</div>
                <a class="fi-preview" href="javascript:void(0)">在线预览</a>
              </div>
            </div>
            <div class="rd-note">图纸资料仅支持 PDF 格式在线预览；所有资料均不提供下载、另存、打印入口。</div>
          </div>
        </div>
      </aside>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { CATS, ITEMS, type ContentItem } from '@/mock/contents'
import CoverImage from '@/components/CoverImage.vue'
import VideoPlayer from '@/components/VideoPlayer.vue'
import { useContentStore } from '@/stores/content'

// ---- 类型定义 ----
// 详情模板会读取 ContentItem 未声明的原型补充字段（应用地点、公开范围等），在此按可选字段补齐
type DetailItem = ContentItem & Partial<Record<'place' | 'scope' | 'statement' | 'background' | 'practice' | 'effect' | 'condition', string>>
// ---- /类型定义 ----

// ---- 数据来源 ----
const route = useRoute()
const router = useRouter()
const content = useContentStore()
// ---- /数据来源 ----

// ---- 页面状态 ----
const moreOpen = ref(false)
// ---- /页面状态 ----

// ---- 计算属性 ----
const cat = computed(() => route.params.cat as string)
const idx = computed(() => Number(route.params.idx))
// 无历史栈时视为从首页直达，返回按钮文案据此切换到「首页」
const detailReturn = computed(() => (router.options.history.state.back ? 'list' : 'home') as string)

// 下标即 ITEMS 栏目数组位置，越界时回退空对象避免模板取值报错
const item = computed<DetailItem>(() => (ITEMS[cat.value] || [])[idx.value] || ({} as unknown as DetailItem))
// 原型阶段附件清单按栏目固定，不随单条成果变化
const attachments = computed<{ n: string; m: string; remark: string }[]>(() => {
  let list: { n: string; m: string }[]
  if (cat.value === 'tuzhi') list = [
    { n: '设计图纸（PDF）', m: 'PDF · 6.8 MB' },
    { n: '设计说明书', m: 'PDF · 2.1 MB' },
    { n: '设备材料明细表', m: 'PDF · 0.9 MB' }
  ]
  else if (cat.value === 'guicheng') list = [
    { n: '规程措施正文', m: 'PDF · 1.8 MB' },
    { n: '编制说明', m: 'PDF · 0.8 MB' },
    { n: '审批意见', m: 'PDF · 0.5 MB' }
  ]
  else list = [
    { n: '成果技术说明', m: 'PDF · 2.4 MB' },
    { n: '改造前后对比图纸', m: 'PDF · 8.6 MB' },
    { n: '现场应用照片', m: 'JPG · 1.8 MB' }
  ]
  return list.map(f => ({ ...f, remark: '' }))
})
// 收藏态与「我的收藏」共用内容仓库中的同一份数据
const isFav = computed(() => content.isFav(cat.value, idx.value))
// ---- /计算属性 ----

// ---- 交互方法 ----
function toggleFav() { content.toggleFav(cat.value, idx.value) }
function goBack() { router.back() }
// ---- /交互方法 ----
</script>

<style scoped lang="scss">
/* ---- 页面骨架 ---- */
.detail-view { max-width: none; margin: 0 auto; padding: 12px var(--gutter-pc) 36px; }
.back-btn { display: inline-flex; align-items: center; gap: 5px; font-size: 13px; color: var(--brand-deep);
  margin-bottom: 10px; padding: 4px 0; background: none; border: none; cursor: pointer; }
.back-btn:hover { text-decoration: underline; }
.rd-layout { display: grid; grid-template-columns: minmax(0, 1fr) 320px; gap: 14px; align-items: start; }
.rd-main { background: #fff; border: 1px solid var(--line); border-radius: 12px; overflow: hidden; min-width: 0; }
/* ---- 详情头部 ---- */
.rd-head { padding: 16px 22px 14px; }
.rd-title-row { display: flex; align-items: flex-start; gap: 10px; margin-bottom: 10px; }
.rd-title-row h1 { flex: 1; min-width: 0; font-size: 24px; font-weight: 700; line-height: 1.3; margin: 0; }
.rd-title-row .tag { flex-shrink: 0; margin-top: 5px; }
.rd-fav-btn { display: inline-flex; align-items: center; gap: 5px; flex-shrink: 0; height: 28px; padding: 0 10px;
  border: 1px solid var(--line); border-radius: 7px; background: #fff; color: var(--t2); font-size: 12px; cursor: pointer; }
.rd-fav-btn.on { color: #B26A00; border-color: #FFD591; background: #FFF7E6; }
.tag { font-size: 10px; flex-shrink: 0; border-radius: 4px; padding: 1px 6px; font-weight: 500; }
.tag.g { color: var(--success-text); background: #F0F9E8; border: 1px solid #D9F0BE; }
.tag.o { color: var(--warning-text); background: #FFF7E6; border: 1px solid #FFE0A3; }
.tag.b { color: var(--brand-deep); background: var(--brand-bg); border: 1px solid #BAE0FF; }
.rd-metabar { display: flex; align-items: center; gap: 10px; flex-wrap: wrap; }
.rd-meta { flex: 1; min-width: 0; display: flex; align-items: center; gap: 6px 16px; flex-wrap: wrap; font-size: 12px; color: var(--t2); }
.rd-meta span { display: inline-flex; align-items: center; gap: 4px; white-space: nowrap; }
.rd-meta span b { font-size: 10.5px; font-weight: 400; color: var(--t4); }
.rd-meta svg { color: var(--brand); }
.rd-more-btn { display: inline-flex; align-items: center; gap: 4px; height: 26px; padding: 0 9px;
  border: 1px solid var(--line); border-radius: 6px; background: #fff; color: var(--t2); font-size: 11.5px;
  font-weight: 500; flex-shrink: 0; cursor: pointer; transition: .15s; }
.rd-more-btn:hover { border-color: #BADAFF; color: var(--brand-deep); background: var(--brand-bg); }
.rd-more-btn svg { transition: .2s; }
.rd-more-btn.open svg { transform: rotate(180deg); }
.rd-more-panel { display: none; margin-top: 10px; padding: 10px 12px; background: var(--subtle);
  border: 1px solid var(--line2); border-radius: 8px; }
.rd-more-panel.open { display: block; }
.rd-fields { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 9px 18px; }
.rd-field { font-size: 11.5px; line-height: 1.5; color: var(--t2); min-width: 0; }
.rd-field b { display: block; font-size: 10px; font-weight: 400; color: var(--t4); margin-bottom: 1px; }
/* ---- 正文与侧栏 ---- */
.rd-cover { position: relative; aspect-ratio: 16/8; overflow: hidden; background: #DCE8F7;
  border-top: 1px solid var(--line2); border-bottom: 1px solid var(--line2); }
.rd-cover img { width: 100%; height: 100%; display: block; object-fit: cover; }
.rd-cover-ph { position: absolute; right: 12px; bottom: 12px; display: inline-flex; align-items: center; gap: 5px;
  padding: 4px 8px; border-radius: 5px; background: rgba(15,23,42,.62); color: #fff; font-size: 10px; line-height: 1.4; }
.rd-sections { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 14px; padding: 18px 22px 22px; }
.rd-sec { background: var(--subtle); border: 1px solid var(--line2); border-radius: 9px; padding: 14px 15px; min-width: 0; }
.rd-sec h3 { display: flex; align-items: center; gap: 7px; font-size: 14px; font-weight: 700; line-height: 1.35; margin-bottom: 8px; }
.rd-sec-ico { width: 24px; height: 24px; border-radius: 6px; background: var(--brand-bg); color: var(--brand-deep);
  display: flex; align-items: center; justify-content: center; flex-shrink: 0; }
.rd-sec p { font-size: 12.5px; line-height: 1.75; color: var(--t2); }
.rd-side { display: flex; flex-direction: column; gap: 14px; min-width: 0; }
.rd-box { background: #fff; border: 1px solid var(--line); border-radius: 12px; overflow: hidden; }
.rd-box-head { display: flex; align-items: center; justify-content: space-between; padding: 11px 14px; border-bottom: 1px solid var(--line2); }
.rd-box-head h3 { display: flex; align-items: center; gap: 6px; font-size: 13.5px; font-weight: 700; }
.rd-box-head h3 svg { color: var(--brand); }
.rd-box-head .hs-more { font-size: 11.5px; color: var(--t3); }
.rd-box-body { padding: 10px 12px 12px; }
.cert-card { display: flex; align-items: flex-start; gap: 10px; padding: 10px; border: 1px solid #FFE0A3;
  border-radius: 8px; background: #FFFBF0; }
.cert-ico { width: 34px; height: 40px; border-radius: 4px; background: #FFF0D0; color: var(--warning-text);
  display: flex; align-items: center; justify-content: center; flex-shrink: 0; }
.cert-body { flex: 1; min-width: 0; }
.cert-row { display: flex; align-items: center; gap: 6px; margin-bottom: 2px; flex-wrap: wrap; }
.cert-name { font-size: 12px; font-weight: 600; color: var(--t1); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.cert-meta { font-size: 10.5px; color: var(--t3); margin-bottom: 4px; }
.rd-attach { display: flex; align-items: flex-start; gap: 9px; padding: 9px 0; border-top: 1px solid var(--line2); }
.rd-attach:first-child { border-top: 0; padding-top: 1px; }
.rd-attach .file-ico { width: 34px; height: 38px; border-radius: 4px; display: flex; align-items: center;
  justify-content: center; flex-shrink: 0; background: #FFF2F0; color: var(--danger-text); }
.rd-attach .file-ico.pdf { background: var(--brand-bg); color: var(--brand-deep); }
.rd-attach .fi-body { flex: 1; min-width: 0; }
.rd-attach .fi-name { font-size: 12px; font-weight: 500; color: var(--t1); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.rd-attach .fi-meta { font-size: 10.5px; color: var(--t3); margin-top: 2px; }
.rd-attach .fi-remark { font-size: 10.5px; color: var(--t2); margin-top: 2px; }
.rd-attach .fi-preview { display: inline-block; font-size: 10.5px; color: var(--brand-deep); margin-top: 3px; }
.rd-attach .fi-preview:hover { text-decoration: underline; }
.rd-note { padding-top: 8px; margin-top: 2px; border-top: 1px dashed var(--line); font-size: 10.5px; line-height: 1.55; color: var(--t4); }
/* ---- 视频模式 ---- */
.video-wrap { max-width: 1040px; margin: 0 auto; }
.video-title-row { display: flex; align-items: flex-start; justify-content: space-between; gap: 12px; margin-bottom: 10px; }
.video-title-row h1 { margin: 0; font-size: 22px; line-height: 1.35; }
/* ---- 响应式断点 ---- */
@include tablet {
  .detail-view { padding-right: var(--gutter-tablet); padding-left: var(--gutter-tablet); }
  .rd-layout { grid-template-columns: minmax(0, 1fr); }
  .rd-side { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); align-items: start; }
  .rd-side .rd-box:only-child { grid-column: 1/-1; }
}
@include phone {
  .detail-view { padding: 10px 10px 24px; }
  .rd-head { padding: 15px 15px 12px; }
  .rd-title-row h1 { font-size: 20px; }
  .rd-meta { gap: 5px 10px; font-size: 11px; }
  .rd-fields { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 8px 12px; }
  .rd-cover { aspect-ratio: 16/10; }
  .rd-sections { grid-template-columns: minmax(0, 1fr); gap: 10px; padding: 14px 15px 16px; }
  .rd-sec { padding: 12px 13px; }
  .rd-sec h3 { font-size: 13.5px; }
  .rd-sec p { font-size: 12px; line-height: 1.7; }
  .rd-side { grid-template-columns: minmax(0, 1fr); }
}
</style>
