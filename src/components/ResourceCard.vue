<!--
  ResourceCard.vue — 成果卡片
  职责：以渐变封面 + 遮罩渲染单条成果，底部信息行对齐
  依赖：CoverImage（线稿封面）/ ContentItem（展示条目类型）/ ITEMS（内容目录）/ useContentStore（内容仓库）
  对外 props：item（成果条目）；对外 emits：open（打开详情）
-->
<template>
  <!-- ---- 卡片主体 ---- -->
  <div class="card" :class="item.duration ? 'video-card' : ''" @click="$emit('open')">
    <div class="thumb">
      <CoverImage :type="item.type" :alt="item.t" />
      <button type="button" class="fav-btn" :class="{ on: isFav }" :title="isFav ? '取消收藏' : '收藏'" @click.stop="toggleFav">
        <svg viewBox="0 0 24 24" width="14" height="14" :fill="isFav ? 'currentColor' : 'none'" stroke="currentColor" stroke-width="2"><path d="m12 2.8 2.8 5.7 6.3.9-4.6 4.4 1.1 6.2-5.6-2.9-5.6 2.9 1.1-6.2L2.9 9.4l6.3-.9z"/></svg>
      </button>
      <span v-if="item.duration" class="thumb-video">▶ {{ item.duration }}</span>
    </div>
    <div class="cbody">
      <div class="crow1">
        <span class="ctitle">{{ item.t }}</span>
        <span v-if="item.tag" class="tag" :class="tagCls">{{ item.tag }}</span>
      </div>
      <div v-if="item.duration" class="v-tags">
        <span v-if="item.device">{{ item.device }}</span><span v-if="item.system">{{ item.system }}</span><span v-if="item.fault">{{ item.fault }}</span>
      </div>
      <div class="csummary">{{ item.s }}</div>
      <div class="cmeta">
        <template v-if="item.duration">
          <span>讲解人 {{ item.speaker || item.person }}</span><span>{{ item.unit }}</span><span>时长 {{ item.duration }}</span>
          <span class="cright">
            <svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" stroke-width="2" style="display:inline;vertical-align:-2px"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m10 9 5 3-5 3z"/></svg>{{ item.plays || item.views }} 次播放
          </span>
        </template>
        <template v-else>
          <span>{{ item.unit }}</span><span>{{ item.person }}</span><span v-if="item.prof">{{ item.prof }}</span><span>{{ item.date }}</span>
          <span class="cright">
            <svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" stroke-width="2" style="display:inline;vertical-align:-2px"><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/></svg>{{ item.views }}
          </span>
        </template>
      </div>
    </div>
    <span class="go"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2"><path d="m9 18 6-6-6-6"/></svg></span>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { ITEMS, type ContentItem } from '@/mock/contents'
import CoverImage from '@/components/CoverImage.vue'
import { useContentStore } from '@/stores/content'

// ---- 数据来源 ----
const props = defineProps({ item: { type: Object as () => ContentItem, required: true } })
defineEmits(['open'])
const content = useContentStore()
// ---- /数据来源 ----

// ---- 收藏定位 ----
// 收藏仓库以「栏目 + 下标」为键，而卡片只拿到条目对象，故按引用或标题回查目录定位
const location = computed(() => {
  for (const cat of Object.keys(ITEMS)) {
    const idx = ITEMS[cat].findIndex(x => x === props.item || x.t === props.item.t)
    if (idx >= 0) return { cat, idx }
  }
  return null
})
const isFav = computed(() => location.value ? content.isFav(location.value.cat, location.value.idx) : false)
function toggleFav() {
  if (location.value) content.toggleFav(location.value.cat, location.value.idx)
}
// ---- /收藏定位 ----

// ---- 标签配色 ----
const tagCls = computed(() => {
  const c = props.item.tagc
  return c === 'g' ? 'g' : c === 'o' ? 'o' : 'b'
})
// ---- /标签配色 ----
</script>

<style scoped lang="scss">
/* ---- 卡片骨架 ---- */
.card { display: flex; gap: 12px; background: var(--card); border: 1px solid var(--line); border-radius: var(--r-lg);
  padding: 10px 14px 10px 11px; cursor: pointer; position: relative;
  transition: transform var(--dur) var(--ease), box-shadow var(--dur) var(--ease), border-color var(--dur) var(--ease);
  box-shadow: var(--shadow-sm); }
.card:hover { border-color: #BBD8F7; box-shadow: var(--shadow-md); transform: translateY(-1px); }
.card .thumb { width: 84px; height: 58px; border-radius: var(--r-sm); flex-shrink: 0; overflow: hidden;
  background: var(--subtle); position: relative; }
.card .thumb img { width: 100%; height: 100%; object-fit: cover; display: block; }
.fav-btn { position: absolute; top: 4px; right: 4px; z-index: 2; display: grid; place-items: center; width: 23px; height: 23px;
  border: 0; border-radius: 50%; background: rgba(15,23,42,.55); color: #fff; cursor: pointer; }
.fav-btn.on { color: #FFD666; background: rgba(15,23,42,.72); }
.thumb-video { position: absolute; right: 3px; bottom: 3px; display: inline-flex; align-items: center; gap: 2px;
  padding: 1px 4px; border-radius: 3px; background: rgba(15,23,42,.78); color: #fff; font-size: 9px;
  line-height: 1.3; font-variant-numeric: tabular-nums; }
.cbody { flex: 1; min-width: 0; display: flex; flex-direction: column; justify-content: center; gap: 3px; }
.crow1 { display: flex; align-items: center; gap: 8px; }
.ctitle { font-size: 14px; font-weight: 600; color: var(--t1); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.tag { font-size: 10px; flex-shrink: 0; border-radius: 4px; padding: 1px 6px; font-weight: 500; }
.tag.g { color: var(--success-text); background: #F0F9E8; border: 1px solid #D9F0BE; }
.tag.o { color: var(--warning-text); background: #FFF7E6; border: 1px solid #FFE0A3; }
.tag.b { color: var(--brand-deep); background: var(--brand-bg); border: 1px solid #BAE0FF; }
.csummary { font-size: 12px; color: var(--t2); line-height: 1.45; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.cmeta { display: flex; align-items: center; gap: 12px; font-size: 11px; color: var(--t3); }
.cmeta span { display: inline-flex; align-items: center; gap: 4px; }
.cmeta svg { color: var(--t4); }
.cmeta .cright { margin-left: auto; color: var(--t4); }
.go { position: absolute; right: 10px; top: 50%; transform: translateY(-50%); color: var(--t4); opacity: 0; transition: .14s; }
.card:hover .go { opacity: 1; color: var(--brand); }
.card.video-card { gap: 12px; padding: 10px 11px; }
.card.video-card .thumb { width: 132px; height: 82px; }
.v-tags { display: flex; flex-wrap: wrap; gap: 5px; margin-bottom: 5px; }
.v-tags span { font-size: 10px; line-height: 1.4; color: var(--brand-deep); background: var(--brand-bg);
  border: 1px solid #BAE0FF; border-radius: 4px; padding: 1px 6px; }
/* ---- 响应式断点 ---- */
@include phone {
  .card { gap: 9px; padding: 8px 9px; }
  .card .thumb { width: 84px; height: 64px; }
  .card.video-card .thumb { width: 104px; height: 72px; }
  .card .crow1 { gap: 6px; align-items: flex-start; }
  .card .ctitle { font-size: 13.5px; white-space: normal; display: -webkit-box; -webkit-line-clamp: 2;
    -webkit-box-orient: vertical; line-height: 1.35; }
  .card .tag { padding: 1px 5px; font-size: 9.5px; }
  .csummary { display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical;
    white-space: normal; line-height: 1.4; }
  .cmeta { flex-wrap: wrap; gap: 3px 10px; margin-top: 2px; line-height: 1.35; }
  .cmeta .cright { margin-left: 0; }
  .cmeta > span:nth-child(2), .cmeta > span:nth-child(3) { display: none; }
  .go { display: none; }
}
@include small {
  .card .thumb { width: 72px; height: 58px; }
  .card.video-card .thumb { width: 92px; height: 66px; }
}
</style>
