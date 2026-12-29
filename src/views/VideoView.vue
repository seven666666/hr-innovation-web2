<!--
  VideoView.vue — 维修技术视频页
  职责：按设备类型、故障类别与关键词筛选维修讲解视频，并在卡片下方内嵌播放器播放
  依赖：ITEMS（成果数据）/ WK_DATA（设备与故障字典）/ VideoPlayer（视频播放器）
-->
<template>
  <div class="mine-page video-view">
    <!-- ---- 筛选栏 ---- -->
    <div class="video-toolbar">
      <h1>维修技术</h1>
      <div class="video-filters">
        <span class="filter-field"><span>设备类型</span>
          <select v-model="device"><option value="">全部设备</option><option v-for="d in devices" :key="d" :value="d">{{ d }}</option></select></span>
        <span class="filter-field"><span>故障类别</span>
          <select v-model="fault"><option value="">全部故障</option><option v-for="f in faults" :key="f" :value="f">{{ f }}</option></select></span>
        <span class="filter-field"><span>内容</span><input v-model="kw" placeholder="标题 / 讲解人 / 单位" @keydown.enter="applyFilter" /></span>
        <button class="filter-search" @click="applyFilter">
          <svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" stroke-width="2.4"><circle cx="11" cy="11" r="7"/><path d="m21 21-4-4"/></svg>搜索
        </button>
        <button class="filter-reset" @click="resetFilter">
          <svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/></svg>重置
        </button>
      </div>
    </div>
    <!-- ---- 视频卡片 ---- -->
    <div class="video-grid">
      <div v-for="(v, i) in filtered" :key="i" class="video-card" @click="cur = i">
        <div class="v-thumb">
          <svg viewBox="0 0 24 24" width="30" height="30" fill="none" stroke="currentColor" stroke-width="1.6"><circle cx="12" cy="12" r="10"/><path d="M10 8l6 4-6 4z"/></svg>
          <em>{{ v.duration }}</em>
        </div>
        <div class="v-body"><b>{{ v.t }}</b><p class="v-meta">{{ v.unit }} · {{ v.speaker }} · {{ v.plays }} 次播放</p></div>
      </div>
    </div>
    <!-- ---- 播放区 ---- -->
    <div v-if="cur !== null" class="video-player-box">
      <VideoPlayer :item="filtered[cur]" />
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'
import { ITEMS } from '@/mock/contents'
import { WK_DATA } from '@/mock/data'
import VideoPlayer from '@/components/VideoPlayer.vue'

// ---- 字典数据 ----
const devices = WK_DATA.devices
const faults = WK_DATA.faults
// ---- /字典数据 ----

// ---- 筛选状态 ----
const device = ref('')
const fault = ref('')
const kw = ref('')
const cur = ref<number | null>(null)
// ---- /筛选状态 ----

// ---- 列表数据 ----
const videos = computed(() => ITEMS.weixiu || [])
const filtered = computed(() => videos.value.filter(v =>
  (!device.value || v.device === device.value) &&
  (!fault.value || v.fault === fault.value) &&
  (!kw.value || (v.t + v.speaker + v.unit).includes(kw.value))))
// ---- /列表数据 ----

// ---- 交互方法 ----
// 条件变化后原下标可能指向别的视频，先收起播放器
function applyFilter() { cur.value = null }
function resetFilter() { device.value = ''; fault.value = ''; kw.value = ''; cur.value = null }
// ---- /交互方法 ----
</script>

<style scoped lang="scss">
/* ---- 工具栏 ---- */
.video-toolbar { background: var(--card); border: 1px solid var(--line); border-radius: var(--r-lg); padding: 12px 16px; margin-bottom: 14px; }
.video-toolbar h1 { font-size: 18px; margin-bottom: 10px; }
.video-filters { display: flex; gap: 10px; flex-wrap: wrap; align-items: flex-end; }
.video-filters .filter-field { flex: 1 1 150px; }
.video-filters .filter-field input, .video-filters .filter-field select { width: 100%; }
/* ---- 卡片网格 ---- */
.video-grid { display: grid; grid-template-columns: repeat(3, minmax(0,1fr)); gap: 12px; margin-bottom: 14px; }
.video-card { min-width: 0; background: var(--card); border: 1px solid var(--line); border-radius: var(--r-lg); overflow: hidden; cursor: pointer; transition: box-shadow var(--dur) var(--ease); }
.video-card:hover { box-shadow: var(--shadow-md); }
.v-thumb { aspect-ratio: 16/9; background: linear-gradient(135deg, #0F172A, #1E293B); color: #64748B; display: flex; align-items: center; justify-content: center; position: relative; }
.v-thumb em { position: absolute; right: 8px; bottom: 8px; font-style: normal; font-size: 11px; color: #94A3B8; background: rgba(0,0,0,.5); padding: 1px 6px; border-radius: 4px; }
.v-body { padding: 10px 12px; }
.v-body b { font-size: 13.5px; display: block; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.v-meta { font-size: 11px; color: var(--t4); margin-top: 4px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
/* ---- 播放区 ---- */
.video-player-box { margin-top: 14px; }
/* ---- 响应式断点 ---- */
@include tablet { .video-grid { grid-template-columns: repeat(2, minmax(0,1fr)); } }
@include phone {
  .video-toolbar { padding: 12px; }
  .video-grid { grid-template-columns: minmax(0,1fr); }
  .video-filters .filter-field { flex-basis: 100%; }
  .video-filters .filter-search, .video-filters .filter-reset { flex: 1; }
}
</style>
