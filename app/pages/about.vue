<script setup lang="ts">
import { ref, computed, nextTick, onMounted, onBeforeUnmount } from 'vue'
import { site, skills, press } from '~/data/site'

// 起司 icon（和 public/cheese4.svg 同一個形狀）
const cheese = 'M94.3188 0.267822C94.8774 -0.117898 95.6398 -0.0946039 96.1577 0.386963C104.499 8.14479 119.628 31.122 118.76 66.2727C118.74 67.0807 118.078 67.7356 117.265 67.7356H1.50244C0.0312512 67.7356 -0.560386 65.8376 0.649902 65.0012L32.4868 42.9983C34.4931 46.0423 37.6921 48.0129 41.2964 48.0129C45.4449 48.0129 49.0544 45.4016 50.9282 41.5481C53.4099 46.4082 58.4649 49.7356 64.2964 49.7356C72.5807 49.7356 79.2964 43.0199 79.2964 34.7356C79.2964 32.6343 78.8637 30.6341 78.0835 28.8186C81.4393 28.4262 84.4372 26.6791 86.1216 23.762C88.9442 18.873 87.0838 12.43 82.0093 8.77271L94.3188 0.267822Z'

// ─────────────────────────────────────────────
// In the news 橫向卡片（做法和首頁 SelectedWorks 一樣）
// 電腦版：面板釘住，往下捲時卡片往左滑；捲完全部卡片才繼續往下
// 手機 / 平板，或開啟「減少動態」時：手指左右滑動，卡片自動對齊
// ─────────────────────────────────────────────
const root = ref<HTMLElement>()
const viewport = ref<HTMLElement>()
const track = ref<HTMLElement>()
const pinned = ref(false)
const distance = ref(0) // 卡片要橫移的總距離（px）
const x = ref(0)
const progress = ref(0)
const current = computed(() => Math.min(press.length, Math.floor(progress.value * press.length) + 1))

let raf = 0
let ro: ResizeObserver | undefined
let mq: MediaQueryList | undefined

function measure() {
  if (!track.value || !viewport.value) return
  distance.value = Math.max(0, track.value.scrollWidth - viewport.value.clientWidth)
  update()
}
function update() {
  if (!root.value) return
  if (pinned.value) {
    const nav = parseFloat(getComputedStyle(root.value).getPropertyValue('--nav-h')) || 0
    const top = root.value.getBoundingClientRect().top - nav // 釘住那一刻 = 0
    const p = distance.value ? Math.min(1, Math.max(0, -top / distance.value)) : 0
    progress.value = p
    x.value = p * distance.value
  } else if (viewport.value) {
    const max = viewport.value.scrollWidth - viewport.value.clientWidth
    progress.value = max > 0 ? viewport.value.scrollLeft / max : 0
  }
}
const onScroll = () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(update) }
function setMode() {
  pinned.value = !!mq?.matches
  x.value = 0
  nextTick(measure)
}

onMounted(() => {
  mq = window.matchMedia('(min-width: 901px) and (prefers-reduced-motion: no-preference)')
  mq.addEventListener('change', setMode)
  setMode()
  window.addEventListener('scroll', onScroll, { passive: true })
  ro = new ResizeObserver(measure)
  if (track.value) ro.observe(track.value)
  if (viewport.value) ro.observe(viewport.value)
})
onBeforeUnmount(() => {
  mq?.removeEventListener('change', setMode)
  window.removeEventListener('scroll', onScroll)
  ro?.disconnect()
  cancelAnimationFrame(raf)
})

usePageSeo({
  title: 'About',
  description: `關於 ${site.brand}：做過 PM、選擇 UX 的獨立 UI/UX 設計師。起司會移動，我幫你的產品跟上它。`
})

const beliefs = [
  { n: '01', t: 'Notice the move.', d: '起司不會一直待在原地，所以越早察覺需求的變化，越不用大改。' },
  { n: '02', t: 'Follow the path.', d: '在迷宮裡，善用科技、資源、研究、原型一步步找最適合的路。' },
  { n: '03', t: 'Keep exploring..', d: '改變不可怕，新的起司如果更好？' }
]
const toolkit = [
  { k: 'Research', v: ['使用者訪談', '可用性測試', 'UIUX設計'] },
  { k: 'Design', v: ['Figma', '資訊架構', 'User Flow', '設計系統'] },
  { k: 'Build', v: ['HTML', 'CSS', 'JavaScript', 'collaborate with engineers'] }
]
</script>

<template>
  <div class="about theme-light">
    <PageHead :crumbs="[{ label: 'Home', to: '/' }, { label: 'About' }]">
      The human<br><span class="about__behind">behind<span class="accent">.</span></span>
    </PageHead>

    <section class="wrap about__story">
      <!-- 兩張拍立得斜放疊在一起（和首頁 About me 同一組照片）；滑鼠移上去會輕微轉動 -->
      <div class="about__photo">
        <figure class="about__pic about__pic--back">
          <div class="tex-grain-img"><img :src="asset('/me-2.jpg')" width="800" height="1000" alt="設計師在海邊的拍立得照片" loading="lazy" decoding="async"></div>
        </figure>
        <figure class="about__pic about__pic--front">
          <div class="tex-grain-img"><img :src="asset('/me.jpg')" width="800" height="1000" alt="設計師拿著蛋糕的拍立得照片" fetchpriority="high"></div>
        </figure>
      </div>
      <div class="about__text">
        <p class="about__pos">
          <strong>{{ site.role }}.</strong>
        </p>
        <div class="zh about__zh">
          <p>HI，我是天雲，相信好的設計不應該只停留在完成與交付。就像複利，真正有價值的事物，往往不是在某個瞬間創造巨大成果，而是在每一次累積中，延續影響力。</p>
          <p>近三年參與政府專案與系統建置，從 PM 到 UX/UI 設計，我逐漸體會到：客戶與真正的使用者不一定相同，而設計的價值，在於找到值得解決的問題，並將想法轉化為有意義的體驗。</p>
          <p>我相信，好的設計始於理解，成於持續探索。</p>
          
        </div>

      </div>
    </section>

    <!-- 媒體報導（深色面板＋資料夾卡片）：內容在 app/data/site.ts 的 press -->
    <section class="wrap" aria-label="媒體報導">
      <!-- 電腦版：面板會「釘住」，往下捲動時卡片往左滑（和首頁 Design cases 一樣）
           手機 / 平板，或開啟「減少動態」時：改成手指左右滑動，每張卡片自動對齊 -->
      <div
        ref="root" class="panel theme-dark ap" :class="{ 'is-pinned': pinned }"
        :style="pinned ? { height: `calc(100vh + ${distance}px)` } : undefined"
      >
        <div class="ap__news">
          <h2 id="news-title" class="display ap__h2 ap__h2--c">In the news<span class="accent">.</span></h2>
          <div ref="viewport" class="ap__viewport" @scroll.passive="onScroll">
            <ul ref="track" class="ap__news-grid" :style="pinned ? { transform: `translate3d(${-x}px, 0, 0)` } : undefined" aria-label="得獎與報導">
              <li v-for="(p, i) in press" :key="p.title" class="notch ap__card">
                <span class="notch__c" aria-hidden="true" />
                <span class="notch__k" aria-hidden="true">({{ 'abcdefghij'[i] }})</span>
                <p class="label ap__src">{{ p.date }}・{{ p.source }}</p>
                <h3 class="zh ap__card-t">{{ p.title }}</h3>
                <p class="zh ap__card-d">{{ p.summary }}</p>
                <div class="ap__foot">
                  <svg class="ap__cheese" viewBox="0 0 119 68" aria-hidden="true"><path :d="cheese" /></svg>
                  <a v-if="p.url" :href="p.url" target="_blank" rel="noopener" class="label ap__read">Read more <span aria-hidden="true">↗</span></a>
                </div>
              </li>
              <li class="notch notch--orange ap__card ap__card--cta">
                <span class="notch__c" aria-hidden="true" />
                <p class="zh ap__card-t">其他獎項和專案經歷<br>見面時慢慢聊</p>
                <NuxtLink to="/contact" class="label ap__read">Say hello <span aria-hidden="true">→</span></NuxtLink>
              </li>
            </ul>
          </div>
          <div class="ap__bar" aria-hidden="true">
            <span class="label">{{ String(current).padStart(2, '0') }} / {{ String(press.length).padStart(2, '0') }}</span>
            <span class="ap__progress"><span :style="{ transform: `scaleX(${Math.max(progress, 0.02)})` }" /></span>
            <span class="label">{{ pinned ? 'Scroll' : 'Swipe' }} →</span>
          </div>
        </div>
      </div>
    </section>

    <Marquee :items="skills" tone="dark" :speed="34" />

    <section class="section about__believe" aria-labelledby="believe-title"><div class="wrap">
      <p class="sec-head__no label">What I believe</p>
      <h2 id="believe-title" class="sr-only">設計理念</h2>
      <ol>
        <li v-for="b in beliefs" :key="b.n" v-reveal class="about__b">
          <span class="about__bn label">{{ b.n }}</span>
          <p class="about__bt display">{{ b.t }}</p>
          <p class="about__bd zh">{{ b.d }}</p>
        </li>
      </ol>
    </div></section>

    <section class="wrap about__kit" aria-labelledby="kit-title">
      <h2 id="kit-title" class="display about__kit-title">Toolkit<span class="accent">.</span></h2>
      <div class="about__kit-grid">
        <div v-for="g in toolkit" :key="g.k" v-reveal class="about__kit-col">
          <p class="label">{{ g.k }}</p>
          <ul><li v-for="v in g.v" :key="v">{{ v }}</li></ul>
        </div>
      </div>
    </section>

    <div class="about__space" />
    <ContactFooter no="" />
  </div>
</template>

<style scoped>
.about__behind { padding-left: 1.3em; display: inline-block; }
/* 這一頁整體縮小約 30%：頁首大標題（PageHead 是共用元件，只在這頁縮小） */
.about :deep(.ph__title) { font-size: clamp(34px, 5.2vw, 90px); }
.about :deep(.ph) { padding-bottom: clamp(28px, 4.2vw, 62px); }
/* 大標題、照片、自我介紹往內縮：左右 padding ＝ 原本的頁邊距 + 額外內縮
   想再往內 / 往外，改 --inset 的數字就好（clamp(最小, 隨螢幕寬度, 最大)） */
.about { --inset: clamp(16px, 6vw, 120px); }
.about :deep(.ph), .about__story { padding-left: calc(var(--gutter) + var(--inset)); padding-right: calc(var(--gutter) + var(--inset)); }
.about__story { display: grid; grid-template-columns: repeat(12, minmax(0, 1fr)); column-gap: var(--gutter); padding-bottom: clamp(56px, 7vw, 98px); }
.about__photo { grid-column: 1 / span 4; position: relative; align-self: start; padding: 4% 0 10%; }
.about__pic { position: relative; margin: 0; box-shadow: 0 16px 36px rgba(23, 23, 23, 0.22); transition: transform 0.5s var(--ease), box-shadow 0.5s var(--ease); }
.about__pic img { width: 100%; }
.about__pic--front { width: 64%; z-index: 2; transform: rotate(-4deg); }
.about__pic--back { position: absolute; right: 0; top: 16%; width: 56%; z-index: 1; transform: rotate(7deg); }
.about__pic--front:hover { transform: rotate(-1deg) translateY(-6px); }
.about__pic--back:hover { z-index: 3; transform: rotate(3deg) translateY(-6px); box-shadow: 0 22px 46px rgba(23, 23, 23, 0.3); }
.about__text { grid-column: 6 / span 6; display: grid; gap: 22px; align-content: start; }
.about__pos { font-size: clamp(16px, 1.3vw, 20px); line-height: 1.3; }
.about__pos strong { font-family: var(--font-display); font-weight: 400; text-transform: uppercase; }
.about__zh { display: grid; gap: 12px; font-size: 15px; max-width: 34em; }
.about__facts { display: grid; grid-template-columns: repeat(3, 1fr); border-top: var(--bw) solid var(--c-fg); }
.about__facts li { padding: 16px 12px 0 0; display: grid; gap: 4px; }
.about__facts li + li { border-left: 1px solid var(--c-fg); padding-left: 12px; }
.about__facts .display { font-size: clamp(28px, 2.8vw, 44px); }
.about__facts li:first-child .display { color: var(--c-accent); }
.about__facts .label { color: var(--c-muted); font-size: 10px; }

/* ── 媒體報導：深色面板 ── */
.ap { margin-bottom: clamp(56px, 7vw, 98px); padding: clamp(22px, 2.8vw, 44px) clamp(14px, 2.1vw, 34px); }
.ap .notch { --notch-r: 13px; --notch-h: 28px; padding: calc(var(--notch-h) + 6px) 14px 14px; }
.ap .notch__k { left: 12px; top: 6px; font-size: 17px; }
.ap__h2 { font-size: clamp(26px, 3.1vw, 50px); }
.ap__h2--c { text-align: center; }
/* ── 媒體報導卡片 ── */
.ap__news { display: grid; gap: clamp(20px, 2.4vw, 34px); }
.ap { overflow: clip; } /* 用 clip 而不是 hidden，釘住（sticky）才會生效 */

/* 橫向軌道 */
.ap__viewport { overflow: hidden; }
.ap__news-grid { display: flex; align-items: stretch; gap: 12px; width: max-content; margin: 0; padding: 0; list-style: none; will-change: transform; }
.ap__card { flex: none; width: clamp(260px, 26vw, 380px); gap: 7px; min-height: 180px; }
.ap__foot { margin-top: auto; display: flex; align-items: center; gap: 10px; padding-top: 6px; }
.ap__cheese { flex: none; width: 30px; height: auto; fill: none; stroke: var(--signal-orange); stroke-width: 5; overflow: visible; transition: transform 0.35s var(--ease); }
.ap__card:hover .ap__cheese { transform: rotate(-8deg) scale(1.1); }

/* 進度條（和首頁一樣） */
.ap__bar { display: grid; grid-template-columns: auto 1fr auto; align-items: center; gap: 18px; color: var(--c-muted); }
.ap__progress { height: 2px; background: var(--c-rule); overflow: hidden; }
.ap__progress span { display: block; height: 100%; background: var(--c-accent); transform-origin: left; transition: transform 0.15s linear; }

/* 電腦版：釘住後隨捲動橫移 */
.ap.is-pinned { padding-top: 0; padding-bottom: 0; }
.ap.is-pinned .ap__news {
  position: sticky; top: var(--nav-h); height: calc(100vh - var(--nav-h));
  display: flex; flex-direction: column; justify-content: center; overflow: hidden;
}

/* 手機 / 平板：手指橫向滑動、自動對齊 */
.ap:not(.is-pinned) .ap__viewport { overflow-x: auto; scroll-snap-type: x mandatory; scrollbar-width: none; overscroll-behavior-x: contain; }
.ap:not(.is-pinned) .ap__viewport::-webkit-scrollbar { display: none; }
.ap:not(.is-pinned) .ap__card { scroll-snap-align: start; }
.ap__src { color: var(--gray-on-light); font-size: 10px; }
.ap__card-t { font-size: 15px; font-weight: 900; line-height: 1.4; }
.ap__card-d { font-size: 13px; line-height: 1.7; color: var(--gray-on-light); }
.ap__read { color: var(--signal-orange); text-decoration: none; font-size: 10px; }
.ap__read::after { content: ''; position: absolute; inset: 0; } /* 整張卡都可以點 */
.ap__card--cta .ap__read { margin-top: auto; color: var(--charcoal); }
.ap__card--cta { justify-content: flex-end; }

.about__believe { padding: clamp(50px, 6.3vw, 98px) 0; }
.about__believe ol { border-top: var(--bw) solid var(--c-fg); margin-top: 20px; }
.about__b { display: grid; grid-template-columns: 1fr 7fr 4fr; gap: var(--gutter); padding: 20px 0; border-bottom: var(--bw) solid var(--c-fg); align-items: baseline; }
.about__bn { color: var(--c-accent); font-weight: 600; }
.about__bt { font-size: clamp(18px, 2.1vw, 34px); }
.about__bd { color: var(--c-muted); font-size: 14px; }

.about__kit { display: grid; grid-template-columns: repeat(12, minmax(0, 1fr)); column-gap: var(--gutter); }
.about__kit-title { grid-column: 1 / span 4; font-size: clamp(26px, 2.8vw, 45px); }
.about__kit-grid { grid-column: 6 / span 7; display: grid; grid-template-columns: repeat(3, 1fr); gap: var(--gutter); }
.about__kit-col { border-top: var(--bw) solid var(--c-fg); padding-top: 9px; display: grid; gap: 7px; align-content: start; }
.about__kit-col .label { color: var(--c-accent); font-weight: 600; }
.about__kit-col li { font-weight: 600; font-size: 14px; }
.about__space { height: clamp(67px, 8.4vw, 126px); }

@media (max-width: 900px) {
  .ap__card { width: min(320px, 70vw); }
  .about__story, .about__kit { grid-template-columns: 1fr; }
  .about__photo, .about__text, .about__kit-title, .about__kit-grid { grid-column: 1; }
  .about__photo { max-width: 320px; margin-bottom: 28px; }
  .about__b { grid-template-columns: 1fr; gap: 8px; }
  .about__kit-grid { grid-template-columns: 1fr 1fr; margin-top: 24px; }
  .about__behind { padding-left: 0; }
}
@media (max-width: 560px) {
  .ap__card { width: 78vw; }
}
@media (prefers-reduced-motion: reduce) {
  .about__pic { transition: none; }
  .about__pic--front:hover { transform: rotate(-4deg); }
  .about__pic--back:hover { transform: rotate(7deg); }
}
</style>
