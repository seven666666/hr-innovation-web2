<template>
  <div class="video-player">
    <div class="vp-stage">
      <svg viewBox="0 0 24 24" width="56" height="56" fill="none" stroke="currentColor" stroke-width="1.5">
        <circle cx="12" cy="12" r="10"/><path d="M10 8l6 4-6 4z"/>
      </svg>
      <span>视频在线播放（原型演示）</span>
      <div class="vp-progress"><i></i></div>
    </div>
    <div class="vp-meta">
      <div class="vm-item"><div>设备型号</div><b>{{ item.device || '—' }}</b></div>
      <div class="vm-item"><div>所属系统</div><b>{{ item.system || '—' }}</b></div>
      <div class="vm-item"><div>故障现象</div><b>{{ item.fault || '—' }}</b></div>
      <div class="vm-item"><div>讲解人</div><b>{{ item.speaker || item.person }}</b></div>
    </div>
    <div class="vp-related">
      <h3>配套资料（看视频与查资料同页完成）</h3>
      <div class="vr-item"><span>主通风机振动诊断检修方案.pdf</span><em>检修方案 · 可预览</em></div>
      <div class="vr-item"><span>关键配合尺寸与备件清单.pdf</span><em>备件清单 · 可预览</em></div>
      <div class="vr-item"><span>常见故障处理要点卡片.jpg</span><em>故障要点 · 可预览</em></div>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { ContentItem } from '@/mock/contents'
defineProps({ item: { type: Object as () => ContentItem, required: true } })
</script>

<style scoped lang="scss">
.video-player { background: var(--card); border: 1px solid var(--line); border-radius: var(--r-xl); overflow: hidden; }
.vp-stage { aspect-ratio: 16/9; background: linear-gradient(135deg, #0F172A, #1E293B); color: #94A3B8;
  display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 10px; }
.vp-stage svg { color: #64748B; }
.vp-stage span { font-size: 13px; }
.vp-progress { width: 60%; height: 4px; background: #334155; border-radius: 2px; overflow: hidden; }
.vp-progress i { display: block; height: 100%; width: 30%; background: var(--brand); }
.vp-meta { display: grid; grid-template-columns: repeat(4, minmax(0,1fr)); gap: 8px; padding: 12px 14px; }
.vm-item { background: var(--subtle); border-radius: var(--r-sm); padding: 8px 10px; }
.vm-item div { font-size: 11px; color: var(--t3); margin-bottom: 3px; }
.vm-item b { font-size: 13px; color: var(--t1); }
.vp-related { border-top: 1px solid var(--line); padding: 12px 14px; }
.vp-related h3 { font-size: 13px; color: var(--t1); margin-bottom: 8px; }
.vr-item { padding: 6px 0; border-bottom: 1px dashed var(--line2); display: flex; justify-content: space-between; font-size: 12.5px; }
.vr-item span { color: var(--brand); font-weight: 600; }
.vr-item em { font-style: normal; font-size: 11px; color: var(--t4); }
@include phone {
  .vp-meta { grid-template-columns: repeat(2, minmax(0,1fr)); padding: 10px; }
  .vm-item b { display: block; overflow-wrap: anywhere; }
  .vp-related { padding: 12px 10px; }
  .vr-item { align-items: flex-start; flex-direction: column; gap: 3px; }
}
</style>
