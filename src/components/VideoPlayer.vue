<!--
  VideoPlayer.vue — 视频成果播放器
  职责：以原型模拟方式演示播放进度、倍速、清晰度与全屏，并联动展示设备信息与配套资料；无真实视频源
  依赖：ContentItem（展示条目类型）；对外 props：item（视频条目）；对外 emits：无
-->
<template>
  <!-- ---- 播放与资料 ---- -->
  <div class="video-player">
    <div ref="stageRef" class="vp-stage" :class="{ playing }" @click="togglePlay">
      <button type="button" class="vp-big-play" :title="playing ? '暂停' : '播放'">
        <svg v-if="!playing" viewBox="0 0 24 24" width="42" height="42" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>
        <svg v-else viewBox="0 0 24 24" width="42" height="42" fill="currentColor"><path d="M7 5h4v14H7zM13 5h4v14h-4z"/></svg>
      </button>
      <span class="vp-prototype">原型模拟播放 · 无真实视频源</span>
      <div class="vp-controls" @click.stop>
        <button type="button" class="vp-icon-btn" @click="togglePlay">{{ playing ? '❚❚' : '▶' }}</button>
        <span class="vp-time">{{ formatTime(current) }}</span>
        <input v-model.number="current" class="vp-range" type="range" min="0" :max="duration" step="1" @input="saveProgress" />
        <span class="vp-time">{{ formatTime(duration) }}</span>
        <select v-model.number="rate" class="vp-select" title="播放倍速">
          <option :value="1">1×</option><option :value="1.25">1.25×</option><option :value="1.5">1.5×</option><option :value="2">2×</option>
        </select>
        <select v-model="quality" class="vp-select" title="清晰度">
          <option>高清</option><option>标清</option><option>流畅</option>
        </select>
        <button type="button" class="vp-icon-btn full" title="全屏" @click="toggleFullscreen">⛶</button>
      </div>
    </div>
    <div class="vp-meta">
      <div class="vm-item"><div>设备型号</div><b>{{ item.device || '—' }}</b></div>
      <div class="vm-item"><div>所属系统</div><b>{{ item.system || '—' }}</b></div>
      <div class="vm-item"><div>故障现象</div><b>{{ item.fault || '—' }}</b></div>
      <div class="vm-item"><div>讲解人</div><b>{{ item.speaker || item.person }}</b></div>
    </div>
    <div class="vp-related">
      <h3>配套资料（看视频与查资料同页完成）</h3>
      <div v-for="r in related" :key="r.name" class="vr-item">
        <span>{{ r.name }}</span><em>用途备注：{{ r.remark || '—' }} · 可预览</em>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import type { ContentItem } from '@/mock/contents'

// ---- 播放状态 ----
const props = defineProps({ item: { type: Object as () => ContentItem, required: true } })
const stageRef = ref<HTMLElement>()
const playing = ref(false)
const current = ref(0)
const rate = ref(1)
const quality = ref('高清')
let timer: number | undefined
const duration = computed(() => {
  const parts = (props.item.duration || '08:00').split(':').map(Number)
  return parts.reduce((total, n) => total * 60 + (Number.isFinite(n) ? n : 0), 0)
})
const progressKey = computed(() => `hr-innovation-video-progress:${props.item.t}`)
const related = [
  { name: '主通风机振动诊断检修方案.pdf', remark: '检修方案' },
  { name: '关键配合尺寸与备件清单.pdf', remark: '备件清单' },
  { name: '常见故障处理要点卡片.jpg', remark: '故障要点' }
]
// ---- /播放状态 ----

// ---- 进度存取 ----
/** 秒数转 mm:ss，超过 1 小时才补出小时位，避免列表里出现 00:08:00 这类冗余前缀 */
function formatTime(value: number) {
  const total = Math.max(0, Math.floor(value || 0))
  const h = Math.floor(total / 3600)
  const m = Math.floor((total % 3600) / 60)
  const s = total % 60
  return h ? `${h}:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}` : `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`
}
// 存档可能来自时长更短的旧条目，越界时归零，防止进度条初始就顶到末尾
function readProgress() {
  const saved = Number(localStorage.getItem(progressKey.value) || 0)
  current.value = saved >= 0 && saved < duration.value ? saved : 0
}
function saveProgress() {
  localStorage.setItem(progressKey.value, String(Math.floor(current.value)))
}
// ---- /进度存取 ----

// ---- 播放控制 ----
function stopTimer() {
  if (timer) window.clearInterval(timer)
  timer = undefined
}
function pause() {
  playing.value = false
  stopTimer()
  saveProgress()
}
function togglePlay() {
  if (playing.value) return pause()
  if (current.value >= duration.value) current.value = 0
  playing.value = true
  timer = window.setInterval(() => {
    current.value = Math.min(duration.value, current.value + rate.value)
    if (current.value >= duration.value) pause()
  }, 1000)
}
async function toggleFullscreen() {
  if (document.fullscreenElement) await document.exitFullscreen()
  else await stageRef.value?.requestFullscreen?.()
}
// 切换条目时先落盘上一条进度再读新条目存档，否则会串档
watch(() => props.item.t, () => { pause(); readProgress() })
onMounted(readProgress)
onBeforeUnmount(() => { pause(); stopTimer() })
// ---- /播放控制 ----
</script>

<style scoped lang="scss">
/* ---- 播放区域 ---- */
.video-player { background: var(--card); border: 1px solid var(--line); border-radius: var(--r-xl); overflow: hidden; }
.vp-stage { position: relative; aspect-ratio: 16/9; background: linear-gradient(135deg, #0F172A, #1E293B); color: #CBD5E1;
  display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 10px; cursor: pointer; }
.vp-stage:fullscreen { aspect-ratio: auto; width: 100vw; height: 100vh; background: #000; }
.vp-big-play { width: 74px; height: 74px; display: grid; place-items: center; border: 1px solid rgba(255,255,255,.22);
  border-radius: 50%; background: rgba(255,255,255,.08); color: #fff; cursor: pointer; }
.vp-stage.playing .vp-big-play { opacity: 0; transition: opacity .2s; }
.vp-stage.playing:hover .vp-big-play { opacity: 1; }
.vp-prototype { font-size: 12px; color: #94A3B8; }
.vp-controls { position: absolute; left: 0; right: 0; bottom: 0; display: flex; align-items: center; gap: 8px;
  padding: 10px 14px; background: linear-gradient(transparent, rgba(2,6,23,.9)); cursor: default; }
.vp-icon-btn { min-width: 26px; height: 26px; border: 0; background: transparent; color: #fff; cursor: pointer; font-size: 12px; }
.vp-time { font-size: 11px; color: #E2E8F0; font-variant-numeric: tabular-nums; white-space: nowrap; }
.vp-range { flex: 1; min-width: 60px; accent-color: var(--brand); cursor: pointer; }
.vp-select { height: 25px; border: 1px solid rgba(255,255,255,.25); border-radius: 5px; background: rgba(15,23,42,.8); color: #fff; font-size: 11px; }
/* ---- 信息与资料 ---- */
.vp-meta { display: grid; grid-template-columns: repeat(4, minmax(0,1fr)); gap: 8px; padding: 12px 14px; }
.vm-item { background: var(--subtle); border-radius: var(--r-sm); padding: 8px 10px; }
.vm-item div { font-size: 11px; color: var(--t3); margin-bottom: 3px; }
.vm-item b { font-size: 13px; color: var(--t1); }
.vp-related { border-top: 1px solid var(--line); padding: 12px 14px; }
.vp-related h3 { font-size: 13px; color: var(--t1); margin-bottom: 8px; }
.vr-item { padding: 6px 0; border-bottom: 1px dashed var(--line2); display: flex; justify-content: space-between; gap: 12px; font-size: 12.5px; }
.vr-item span { color: var(--brand); font-weight: 600; }
.vr-item em { font-style: normal; font-size: 11px; color: var(--t4); }
@include phone {
  .vp-meta { grid-template-columns: repeat(2, minmax(0,1fr)); padding: 10px; }
  .vm-item b { display: block; overflow-wrap: anywhere; }
  .vp-related { padding: 12px 10px; }
  .vr-item { align-items: flex-start; flex-direction: column; gap: 3px; }
  .vp-controls { gap: 5px; padding: 8px; }
  .vp-select { max-width: 58px; }
  .vp-time { display: none; }
}
</style>
