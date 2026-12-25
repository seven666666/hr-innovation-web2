<template>
  <div class="home-view">
    <!-- ===== PC hero（原型结构：照片层 + 渐变遮罩） ===== -->
    <div class="home-hero">
      <div class="hh-photo" :style="{ backgroundImage: `url(${heroMine})` }"></div>
      <div class="hh-inner">
        <div class="hh-top">
          <div><h1>{{ user.name }}，您好！</h1><p>您所在单位本年已报送 12 项成果</p></div>
        </div>
        <div class="home-stats">
          <div class="hstat" role="button" tabindex="0" @click="goSearch('','all','date-desc')">
            <div><span>总体申报</span><b>{{ all.length }}</b></div>
            <span class="hstat-ico"><svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H7a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V7z"/><path d="M14 2v5h5M9 13h6M9 17h4"/></svg></span>
          </div>
          <div class="hstat">
            <div><span>获奖情况</span><b>{{ awardCount }}</b></div>
            <span class="hstat-ico"><svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="5"/><path d="m8.5 12-1 9 4.5-2.5 4.5 2.5-1-9"/></svg></span>
          </div>
          <div class="hstat" role="button" tabindex="0" @click="go('/mine/favs')">
            <div><span>我的收藏</span><b>{{ favCount }}</b></div>
            <span class="hstat-ico"><svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="m12 2 3.1 6.3 7 1-5 4.9 1.2 6.9L12 17.8 5.7 21.1 6.9 14.2 2 9.3l7-1z"/></svg></span>
          </div>
          <div class="hstat" role="button" tabindex="0" @click="goSearch('','all','views-desc')">
            <div><span>浏览数</span><b>{{ viewCount }}</b></div>
            <span class="hstat-ico"><svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/></svg></span>
          </div>
        </div>
      </div>
    </div>

    <!-- ===== 移动端 hero（原型：渐变 + 插画） ===== -->
    <div class="mh-hero" :style="{ backgroundImage: `linear-gradient(155deg, rgba(3,74,152,.94) 0%, rgba(0,102,204,.80) 44%, rgba(0,113,227,.52) 100%), url(${heroMine})` }">
      <div class="mh-slogan">匠心赋能 · 智创未来</div>
      <svg class="mh-hero-art" viewBox="0 0 375 168" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <path d="M-12 126C52 102 108 148 176 126S292 138 388 114" fill="none" stroke="rgba(255,255,255,.26)" stroke-width="2"/>
        <path d="M-12 140C66 118 126 158 202 137S320 148 388 128" fill="none" stroke="rgba(255,255,255,.15)" stroke-width="1.6"/>
        <rect x="316" y="30" width="26" height="18" rx="4" fill="none" stroke="rgba(255,255,255,.36)" stroke-width="1" stroke-dasharray="3 3"/>
        <circle cx="282" cy="52" r="2" fill="rgba(255,255,255,.5)"/>
      </svg>
    </div>
    <div class="mh-sheet">
      <div class="mh-greet"><b>{{ user.name }}，{{ greeting() }}</b><span>{{ today() }}</span></div>
      <div class="mh-stats">
        <div class="mh-stat" @click="goSearch('','all','date-desc')">
          <div><span>总体申报</span><b>{{ all.length }}</b></div>
          <span class="mh-stat-ico"><svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.9"><path d="M14 2H7a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V7z"/><path d="M14 2v5h5M9 13h6M9 17h4"/></svg></span>
        </div>
        <div class="mh-stat">
          <div><span>获奖情况</span><b>{{ awardCount }}</b></div>
          <span class="mh-stat-ico"><svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.9"><circle cx="12" cy="8" r="5"/><path d="m8.5 12-1 9 4.5-2.5 4.5 2.5-1-9"/></svg></span>
        </div>
        <div class="mh-stat" @click="go('/mine/favs')">
          <div><span>我的收藏</span><b>{{ favCount }}</b></div>
          <span class="mh-stat-ico"><svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.9"><path d="m12 2 3.1 6.3 7 1-5 4.9 1.2 6.9L12 17.8 5.7 21.1 6.9 14.2 2 9.3l7-1z"/></svg></span>
        </div>
        <div class="mh-stat" @click="goSearch('','all','views-desc')">
          <div><span>浏览数</span><b>{{ viewCount }}</b></div>
          <span class="mh-stat-ico"><svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.9"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/></svg></span>
        </div>
      </div>
    </div>

    <!-- ===== 移动端内容区（原型 m-home） ===== -->
    <div class="m-home">
      <div class="mh-sec-head"><h2>为你推荐</h2><button class="mh-more" type="button" @click="goSearch('','all','views-desc')">更多<svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2.2"><path d="m9 6 6 6-6 6"/></svg></button></div>
      <div class="mh-list">
        <div v-for="r in recs" :key="'mr' + r.cat + r.idx" class="mh-card" @click="goDetail(r.cat, r.idx)">
          <div class="mh-thumb"><CoverImage :type="r.it.type" :alt="r.it.t" /></div>
          <div class="mh-body">
            <div class="mh-title-row"><span class="mh-title">{{ r.it.t }}</span><span class="mh-tag">{{ CATS[r.cat].name }}</span></div>
            <div class="mh-meta">{{ r.it.unit }} · {{ r.it.date.slice(0, 7) }}</div>
            <div class="mh-sum">{{ r.it.s }}</div>
          </div>
        </div>
      </div>
      <section class="mh-sec">
        <div class="mh-sec-head"><h2>最新成果</h2><button class="mh-more" type="button" @click="goSearch('','all','date-desc')">更多</button></div>
        <div class="mh-rows">
          <div v-for="x in latest" :key="'ml' + x.cat + x.idx" class="mh-row" @click="goDetail(x.cat, x.idx)">
            <div class="mh-row-body"><div class="mh-row-title">{{ x.it.t }}</div><div class="mh-row-meta">{{ CATS[x.cat].name }} · {{ x.it.unit }} · {{ x.it.date }}<span v-if="x.it.tag === '已获奖'"> · 已获奖</span></div></div>
            <span class="mh-views">{{ x.it.views }}</span>
          </div>
        </div>
      </section>
      <section class="mh-sec">
        <div class="mh-sec-head"><h2>获奖成果</h2><span class="hs-more">{{ awards.length }} 项</span></div>
        <div class="mh-rows">
          <div v-for="(x, i) in awards" :key="'ma' + i" class="mh-row" @click="goDetail(x.cat, x.idx)">
            <span :class="['mh-rank', { top: i < 3 }]"><svg viewBox="0 0 24 24" width="11" height="11" fill="none" stroke="currentColor" stroke-width="2.4"><circle cx="12" cy="8" r="5"/><path d="m8.5 12-1 9 4.5-2.5 4.5 2.5-1-9"/></svg></span>
            <div class="mh-row-body"><div class="mh-row-title">{{ x.it.t }}</div><div class="mh-row-meta">{{ CATS[x.cat].name }} · {{ x.it.unit }}</div></div>
            <span class="mh-views">{{ x.it.views }}</span>
          </div>
        </div>
      </section>
      <section class="mh-sec">
        <div class="mh-sec-head"><h2>热门成果</h2><span class="hs-more">按浏览量</span></div>
        <div class="mh-rows">
          <div v-for="(x, i) in hot" :key="'mh' + i" class="mh-row" @click="goDetail(x.cat, x.idx)">
            <span class="mh-rank">{{ i + 1 }}</span>
            <div class="mh-row-body"><div class="mh-row-title">{{ x.it.t }}</div><div class="mh-row-meta">{{ CATS[x.cat].name }} · {{ x.it.unit }}</div></div>
            <span class="mh-views">{{ x.it.views }}</span>
          </div>
        </div>
      </section>
    </div>

    <!-- ===== 内容区（原型结构） ===== -->
    <div class="rd-home">
      <div class="home-grid">
        <div class="home-main">
          <section class="home-sec">
            <div class="hs-head"><h2>为你推荐</h2><span class="hs-more" @click="goSearch('','all','views-desc')">更多 ›</span></div>
            <div class="home-cards">
              <div v-for="r in recs" :key="r.cat + r.idx" class="hcard" @click="goDetail(r.cat, r.idx)">
                <div class="hcard-cover">
                  <CoverImage :type="r.it.type" :alt="r.it.t" />
                  <span class="hcard-badge">{{ CATS[r.cat].name }}</span>
                </div>
                <div class="hcard-body">
                  <div class="hcard-title">{{ r.it.t }}</div>
                  <div class="hcard-sum">{{ r.it.s }}</div>
                  <div class="hcard-meta">
                    <span>{{ r.it.unit }} · {{ r.it.date.slice(0, 7) }}</span>
                    <span v-if="r.it.tag === '已获奖'" class="award">已获奖</span>
                  </div>
                </div>
              </div>
            </div>
          </section>
          <section class="home-sec">
            <div class="hs-head"><h2>最新成果</h2><span class="hs-more" @click="goSearch('','all','date-desc')">更多 ›</span></div>
            <div>
              <div v-for="x in latest" :key="x.cat + x.idx" class="home-list-item" @click="goDetail(x.cat, x.idx)">
                <div class="hli-thumb"><CoverImage :type="x.it.type" :alt="x.it.t" /></div>
                <div class="hli-body">
                  <div class="hli-title">{{ x.it.t }}</div>
                  <div class="hli-sum">{{ x.it.s }}</div>
                  <div class="hli-meta">
                    <span class="cat">{{ CATS[x.cat].name }}</span><span>{{ x.it.unit }}</span><span>{{ x.it.person }}</span><span>{{ x.it.date }}</span><span v-if="x.it.tag === '已获奖'" class="award">已获奖</span>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </div>
        <aside class="home-side">
          <section class="home-sec">
            <div class="hs-head"><h2>获奖成果</h2><span class="hs-more">{{ awards.length }} 项</span></div>
            <div v-for="(x, i) in awards" :key="'a' + i" :class="['hot-item', 'award-item', { top: i < 3 }]" @click="goDetail(x.cat, x.idx)">
              <span class="hot-rank"><svg viewBox="0 0 24 24" width="11" height="11" fill="none" stroke="currentColor" stroke-width="2.4"><circle cx="12" cy="8" r="5"/><path d="m8.5 12-1 9 4.5-2.5 4.5 2.5-1-9"/></svg></span>
              <div class="hot-body"><div class="hot-title">{{ x.it.t }}</div><div class="hot-meta">{{ CATS[x.cat].name }} · {{ x.it.unit }}</div></div>
              <span class="hot-views">{{ x.it.views }}</span>
            </div>
          </section>
          <section class="home-sec">
            <div class="hs-head"><h2>热门成果</h2><span class="hs-more">按浏览量</span></div>
            <div v-for="(x, i) in hot" :key="'h' + i" class="hot-item" @click="goDetail(x.cat, x.idx)">
              <span class="hot-rank">{{ i + 1 }}</span>
              <div class="hot-body"><div class="hot-title">{{ x.it.t }}</div><div class="hot-meta">{{ CATS[x.cat].name }} · {{ x.it.unit }}</div></div>
              <span class="hot-views">{{ x.it.views }}</span>
            </div>
          </section>
        </aside>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useRouter } from 'vue-router'
import { useUserStore } from '@/stores/user'
import { useContentStore } from '@/stores/content'
import { CATS, ITEMS } from '@/mock/contents'
import CoverImage from '@/components/CoverImage.vue'
import heroMine from '@/assets/hero-mine.jpg'

const router = useRouter()
const user = useUserStore()
const content = useContentStore()

const all = computed(() => { const o: any[] = []; Object.keys(ITEMS).forEach(k => o.push(...ITEMS[k])); return o })
const awardCount = computed(() => all.value.filter(x => x.tag === '已获奖').length)
const favCount = computed(() => content.favs.length)
const viewCount = computed(() => all.value.reduce((s, x) => s + (x.views || 0), 0).toLocaleString('en-US'))

// 推荐位：按浏览量取 Top3（与原型一致）
const recs = computed(() => all.value.slice().sort((a, b) => (b.views || 0) - (a.views || 0)).slice(0, 3).map(it => ({ cat: keyOf(it.t), idx: all.value.indexOf(it), it })))
const latest = computed(() => all.value.slice().sort((a, b) => b.date.localeCompare(a.date)).slice(0, 5).map(it => ({ cat: keyOf(it.t), idx: all.value.indexOf(it), it })))
const awards = computed(() => all.value.filter(x => x.tag === '已获奖').slice(0, 5).map(it => ({ cat: keyOf(it.t), idx: all.value.indexOf(it), it })))
const hot = computed(() => all.value.slice().sort((a, b) => (b.views || 0) - (a.views || 0)).slice(0, 5).map(it => ({ cat: keyOf(it.t), idx: all.value.indexOf(it), it })))

function keyOf(t: string): string { for (const k of Object.keys(ITEMS)) if (ITEMS[k].some(x => x.t === t)) return k; return 'xiaogai' }
function greeting() { const h = new Date().getHours(); return h < 12 ? '早上好' : h < 18 ? '下午好' : '晚上好' }
function today() { const d = new Date(); return `${d.getFullYear()}年${d.getMonth() + 1}月${d.getDate()}日` }
function go(p: string) { router.push(p) }
function goSearch(kw = '', cat = '', sort = 'date-desc') { router.push({ path: '/search', query: { kw, cat, sort } }) }
function goDetail(cat: string, idx: number) { router.push(`/detail/${cat}/${idx}`) }
</script>

<style scoped lang="scss">
/* ===== PC hero ===== */
.home-hero { position: relative; overflow: hidden; color: #fff; margin: 0 0 16px; box-shadow: var(--shadow-md); padding: 20px 0; }
.hh-photo { position: absolute; inset: 0; background: center right/cover no-repeat; }
.hh-photo::after { content: ''; position: absolute; inset: 0;
  background: linear-gradient(90deg, rgba(10,61,145,.97) 0%, rgba(18,87,191,.88) 36%, rgba(18,87,191,.42) 66%, rgba(10,61,145,.16) 100%); }
.hh-inner { position: relative; z-index: 1; max-width: none; margin: 0 auto; padding: 20px var(--gutter-pc); }
.hh-top h1 { font-size: 26px; font-weight: 700; line-height: 1.25; margin-bottom: 7px; letter-spacing: .3px; }
.hh-top p { font-size: 13px; opacity: .9; line-height: 1.5; }
.home-stats { display: grid; grid-template-columns: repeat(4, 1fr); gap: 10px; }
.hstat { display: flex; align-items: center; justify-content: space-between; gap: 10px; padding: 11px 14px; border-radius: 9px;
  background: rgba(255,255,255,.13); border: 1px solid rgba(255,255,255,.2); cursor: pointer; transition: .15s; }
.hstat:hover { background: rgba(255,255,255,.22); border-color: rgba(255,255,255,.4); }
.hstat span { display: block; font-size: 10.5px; opacity: .78; margin-bottom: 2px; }
.hstat b { font-size: 22px; font-weight: 700; line-height: 1.15; font-variant-numeric: tabular-nums; }
.hstat-ico { width: 36px; height: 36px; border-radius: 9px; background: rgba(255,255,255,.16); display: flex; align-items: center; justify-content: center; flex-shrink: 0; }

/* ===== 移动端 hero ===== */
.mh-hero, .mh-sheet { display: none; }
.m-home { display: none; }

/* ===== 内容区 ===== */
.rd-home { max-width: none; margin: 0 auto; padding: 18px var(--gutter-pc) 40px; }
.home-grid { display: grid; grid-template-columns: minmax(0, 1fr) 320px; gap: 16px; align-items: start; }
.home-sec { background: #fff; border: 1px solid #E3EAF3; border-radius: 14px; padding: 16px 18px; margin-bottom: 16px; }
.hs-head { display: flex; align-items: center; justify-content: space-between; gap: 10px; margin-bottom: 14px; }
.hs-head h2 { font-size: 16px; font-weight: 700; line-height: 1.3; padding-left: 9px; border-left: 3px solid var(--brand); }
.hs-more { font-size: 12px; color: var(--brand); cursor: pointer; }
.home-cards { display: grid; grid-template-columns: repeat(3, minmax(0,1fr)); gap: 14px; }
.hcard { border: 1px solid #E3EAF3; border-radius: 10px; overflow: hidden; background: #fff; cursor: pointer; transition: .15s; min-width: 0; display: flex; flex-direction: column; }
.hcard:hover { box-shadow: var(--shadow-md); }
.hcard-cover { position: relative; aspect-ratio: 16/9; overflow: hidden; background: linear-gradient(160deg, #E9F2FC 0%, #D9E8F7 100%); border-bottom: 1px solid var(--line2); }
.hcard-cover img { width: 100%; height: 100%; display: block; object-fit: cover; }
.hcard-cover::after { content: ''; position: absolute; inset: 0; background: linear-gradient(180deg, rgba(10,61,145,0) 58%, rgba(10,61,145,.10) 100%); pointer-events: none; }
.hcard-badge { position: absolute; left: 8px; top: 8px; padding: 2px 6px; border-radius: 4px; background: rgba(15,23,42,.66); color: #fff; font-size: 9.5px; line-height: 1.4; }
.hcard-body { padding: 12px 14px 13px; display: flex; flex-direction: column; flex: 1; }
.hcard-title { font-size: 14px; font-weight: 600; line-height: 1.45; margin-bottom: 6px; overflow: hidden; white-space: nowrap; text-overflow: ellipsis; }
.hcard-sum { font-size: 12px; color: var(--t3); line-height: 1.55; overflow: hidden; display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; min-height: 37px; margin-bottom: 9px; }
.hcard-meta { display: flex; align-items: center; justify-content: space-between; gap: 6px; font-size: 11px; color: var(--t4); margin-top: auto; padding-top: 9px; border-top: 1px solid var(--line2); }
.hcard-meta span { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.hcard-meta .award { color: var(--warning-text); font-weight: 600; flex-shrink: 0; }
.home-list-item { display: flex; gap: 12px; padding: 12px 0; border-top: 1px solid var(--line); cursor: pointer; }
.home-list-item:first-child { border-top: 0; padding-top: 2px; }
.hli-thumb { width: 104px; height: 66px; border-radius: 6px; overflow: hidden; flex-shrink: 0; background: linear-gradient(160deg, #E9F2FC 0%, #D9E8F7 100%); }
.hli-thumb img { width: 100%; height: 100%; object-fit: cover; display: block; }
.hli-body { flex: 1; min-width: 0; }
.hli-title { font-size: 14px; font-weight: 600; line-height: 1.45; }
.hli-sum { font-size: 12px; color: var(--t3); line-height: 1.55; margin: 4px 0; overflow: hidden; white-space: nowrap; text-overflow: ellipsis; }
.hli-meta { display: flex; gap: 10px; font-size: 11px; color: var(--t4); flex-wrap: wrap; }
.hli-meta .cat { color: var(--brand); }
.hot-item { display: flex; align-items: center; gap: 10px; padding: 10px 0; border-top: 1px solid var(--line); cursor: pointer; }
.hot-item:first-child { border-top: 0; }
.hot-rank { width: 20px; height: 20px; border-radius: 6px; background: var(--line); color: var(--t2); font-size: 10.5px; font-weight: 700; display: flex; align-items: center; justify-content: center; flex-shrink: 0; }
.hot-item:first-child .hot-rank, .hot-item:nth-child(2) .hot-rank, .hot-item:nth-child(3) .hot-rank { background: #FFF7E6; color: #B45309; }
.hot-item.top .hot-rank { background: var(--brand-deep); color: #fff; }
.hot-item.award-item .hot-rank { background: #FFF7E6; color: #D48806; }
.hot-item.award-item.top .hot-rank { background: linear-gradient(135deg, #FA8C16, #D48806); color: #fff; }
.hot-body { flex: 1; min-width: 0; }
.hot-title { font-size: 12.5px; font-weight: 500; line-height: 1.4; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.hot-meta { font-size: 11px; color: var(--t4); }
.hot-views { font-size: 11px; color: var(--t2); flex-shrink: 0; }

@include tablet {
  .hh-inner { padding-right: var(--gutter-tablet); padding-left: var(--gutter-tablet); }
  .rd-home { padding: 16px var(--gutter-tablet); }
  .home-grid { grid-template-columns: minmax(0, 1fr); }
  .home-side { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 16px; align-items: start; }
  .home-side .home-sec { margin-bottom: 0; }
}

/* ===== 移动端 ===== */
@include phone {
  .home-hero { display: none; }
  .mh-hero { display: block; position: relative; overflow: hidden; height: 168px; padding: 20px 18px 46px; color: #fff;
    background-size: cover, cover; background-position: center, 72% center; }
  .mh-hero::before { content: ''; position: absolute; right: -46px; top: -62px; width: 200px; height: 200px; border-radius: 50%;
    background: radial-gradient(circle, rgba(255,255,255,.18), rgba(255,255,255,0) 70%); pointer-events: none; }
  .mh-hero::after { content: ''; position: absolute; left: 0; right: 0; bottom: 0; height: 68px;
    background: linear-gradient(180deg, rgba(0,66,146,0), rgba(0,58,130,.46)); pointer-events: none; }
  .mh-slogan { position: relative; z-index: 2; font-family: "KaiTi","楷体","STKaiti",var(--font); font-size: 19px; font-weight: 700;
    font-style: italic; letter-spacing: 1px; text-shadow: 0 2px 12px rgba(4,42,96,.55), 0 1px 2px rgba(4,42,96,.5); margin-top: 2px; white-space: nowrap; }
  .mh-slogan::after { content: ''; display: block; width: 118px; height: 6px; margin: 3px 0 0 2px; border-bottom: 2px solid rgba(255,255,255,.85);
    border-radius: 50%; transform: skewX(-18deg); }
  .mh-hero-art { position: absolute; inset: 0; width: 100%; height: 100%; z-index: 1; pointer-events: none; }
  .mh-sheet { display: block; position: relative; z-index: 2; margin: -34px 12px 0; background: rgba(255,255,255,.96);
    border-radius: var(--r-xl); padding: 15px 12px 13px; box-shadow: var(--shadow-lg); }
  .mh-greet { display: flex; align-items: center; justify-content: space-between; gap: 10px; padding: 0 4px; margin-bottom: 13px; }
  .mh-greet b { font-size: 17px; font-weight: 700; color: var(--t1); }
  .mh-greet span { font-size: 12px; color: var(--t3); flex-shrink: 0; }
  .mh-stats { display: grid; grid-template-columns: repeat(2, minmax(0,1fr)); gap: 8px; }
  .mh-stat { display: flex; align-items: center; justify-content: space-between; gap: 8px; padding: 9px 11px;
    border-radius: var(--r-md); background: linear-gradient(135deg, #F8FBFF, #EFF5FE); border: 1px solid var(--line2); }
  .mh-stat span { display: block; font-size: 10.5px; color: var(--t3); margin-bottom: 2px; }
  .mh-stat b { font-size: 19px; font-weight: 700; color: var(--t1); line-height: 1.15; }
  .mh-stat-ico { width: 30px; height: 30px; border-radius: 8px; background: var(--brand-bg); color: var(--brand-deep); display: flex; align-items: center; justify-content: center; flex-shrink: 0; }
  .rd-home { display: none; }
  .m-home { display: block; padding-bottom: 20px; }
  .mh-sec-head { display: flex; align-items: center; justify-content: space-between; padding: 16px 16px 9px; }
  .mh-sec-head h2 { font-size: 16px; font-weight: 700; color: var(--t1); line-height: 1.3; }
  .mh-more { display: inline-flex; align-items: center; gap: 1px; font-size: 12.5px; color: var(--brand); font-weight: 500; border: none; background: none; cursor: pointer; }
  .mh-list { display: flex; flex-direction: column; gap: 10px; padding: 0 12px; }
  .mh-card { display: flex; gap: 11px; background: #fff; border-radius: 14px; padding: 11px; box-shadow: 0 2px 10px rgba(15,40,80,.05); cursor: pointer; }
  .mh-card:active { background: #FAFCFF; }
  .mh-thumb { width: 110px; height: 92px; border-radius: 10px; overflow: hidden; flex-shrink: 0; background: #DCE8F7; }
  .mh-thumb img { width: 100%; height: 100%; display: block; object-fit: cover; }
  .mh-body { flex: 1; min-width: 0; min-height: 92px; display: flex; flex-direction: column; }
  .mh-title-row { display: flex; align-items: flex-start; gap: 7px; margin-bottom: 4px; }
  .mh-title { flex: 1; min-width: 0; font-size: 14.5px; font-weight: 700; line-height: 1.36; color: var(--t1); display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; }
  .mh-tag { flex-shrink: 0; font-size: 10.5px; line-height: 1.4; color: var(--brand); background: var(--brand-bg); border-radius: 4px; padding: 2px 6px; margin-top: 1px; }
  .mh-meta { font-size: 11px; color: var(--t3); margin-bottom: 5px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
  .mh-sum { font-size: 12px; line-height: 1.55; color: var(--t3); display: -webkit-box; -webkit-line-clamp: 3; -webkit-box-orient: vertical; overflow: hidden; }
  .mh-sec { margin: 12px 12px 0; background: #fff; border-radius: 14px; padding: 13px 13px 4px; box-shadow: 0 2px 10px rgba(15,40,80,.05); }
  .mh-sec .mh-sec-head { padding: 0 2px 7px; }
  .mh-rows { display: flex; flex-direction: column; }
  .mh-row { display: flex; align-items: center; gap: 9px; padding: 10px 2px; border-top: 1px solid var(--line2); cursor: pointer; }
  .mh-row:first-child { border-top: 0; }
  .mh-row:active { background: var(--subtle); }
  .mh-row-body { flex: 1; min-width: 0; }
  .mh-row-title { font-size: 13px; font-weight: 500; line-height: 1.4; color: var(--t1); display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; }
  .mh-row-meta { font-size: 10.5px; color: var(--t3); margin-top: 3px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
  .mh-rank { width: 18px; height: 18px; border-radius: 5px; background: var(--line2); color: var(--t3); font-size: 10px; font-weight: 700; display: flex; align-items: center; justify-content: center; flex-shrink: 0; }
  .mh-rank.top { background: var(--brand-deep); color: #fff; }
  .mh-views { font-size: 10.5px; color: var(--t4); flex-shrink: 0; }
  .home-list-item { padding: 10px 0; }
  .hli-thumb { width: 88px; height: 58px; }
}
@include compact { .home-cards { grid-template-columns: repeat(2, minmax(0,1fr)); } }
</style>
