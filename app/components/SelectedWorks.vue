<script setup lang="ts">
import { works } from '~/data/works'
// ─────────────────────────────────────────────
// Selected Works：橫向卡片
// 電腦版：區塊會「釘住」，往下捲動時卡片往左滑（捲完全部卡片才繼續往下）
// 手機 / 平板，或開啟「減少動態」時：改成手指左右滑動，每張卡片會自動對齊
// 卡片內容來自 app/data/works.ts；卡片高度改 .sel 裡的 --card-h
// ─────────────────────────────────────────────
const root = ref<HTMLElement>()
const viewport = ref<HTMLElement>()
const track = ref<HTMLElement>()
const pinned = ref(false)
const distance = ref(0) // 卡片要橫移的總距離（px）
const x = ref(0)
const progress = ref(0)
const current = computed(() => Math.min(works.length, Math.floor(progress.value * works.length) + 1))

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
</script>

<template>
  <section
    ref="root" class="sel theme-dark tex-noise" :class="{ 'is-pinned': pinned }"
    :style="pinned ? { height: `calc(100vh + ${distance}px)` } : undefined"
    aria-labelledby="sel-title"
  >
    <div class="sel__sticky">
      <header class="wrap sel__head">
        <div>
          <p class="sec-head__no label">Selected Design Cases</p>
          <h2 id="sel-title" class="sec-title display">Cheese <span class="sel__indent">I've found<span class="accent">.</span></span></h2>
        </div>
        <div class="sel__aside">
          <p class="zh">每個案例都是一段找起司的過程：起司被搬到哪裡、路怎麼走、最後找到了什麼。</p>
          <NuxtLink to="/works" class="link-arrow">All design cases <span aria-hidden="true">→</span></NuxtLink>
        </div>
      </header>

      <div ref="viewport" class="sel__viewport" @scroll.passive="onScroll">
        <div ref="track" class="sel__track" :style="pinned ? { transform: `translate3d(${-x}px, 0, 0)` } : undefined">
          <div
            v-for="(w, i) in works" :key="w.slug" class="sel__slot"
            :style="{ '--ar': `${w.cover.w} / ${w.cover.h}`, '--arn': w.cover.w / w.cover.h }"
          >
            <WorkCard :work="w" :index="i" />
          </div>
          <!-- 最後一張：看全部作品 -->
          <NuxtLink to="/works" class="sel__end" data-cursor="ALL">
            <span class="label">The cheese map</span>
            <span class="sel__end-t display">See all<br>design cases <span aria-hidden="true">→</span></span>
          </NuxtLink>
        </div>
      </div>

      <div class="wrap sel__bar" aria-hidden="true">
        <span class="label">{{ String(current).padStart(2, '0') }} / {{ String(works.length).padStart(2, '0') }}</span>
        <span class="sel__progress"><span :style="{ transform: `scaleX(${Math.max(progress, 0.02)})` }" /></span>
        <span class="label sel__hint">{{ pinned ? 'Scroll' : 'Swipe' }} →</span>
      </div>
    </div>
  </section>
</template>

<style scoped>
.sel {
  --card-h: clamp(240px, 48vh, 540px); /* 卡片圖片高度 */
  position: relative; padding: clamp(80px, 9vw, 140px) 0;
}
.sel__head {
  display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 360px); column-gap: var(--gutter);
  align-items: end; margin-bottom: clamp(32px, 4vh, 56px);
}
.sel__head .sec-head__no { margin-bottom: 14px; }
.sel__indent { display: inline-block; }
.sel__aside { display: grid; gap: 14px; justify-items: start; color: var(--c-muted); font-size: 15px; }

/* 橫向軌道 */
.sel__viewport { overflow: hidden; }
.sel__track {
  display: flex; align-items: flex-start; gap: clamp(20px, 3vw, 48px);
  width: max-content; padding: 0 var(--gutter);
  will-change: transform;
}
.sel__slot { flex: none; width: calc(var(--card-h) * var(--arn)); }
.sel__slot :deep(.wk__media) { height: var(--card-h); aspect-ratio: auto !important; }

.sel__end {
  flex: none; width: calc(var(--card-h) * 0.75); height: var(--card-h);
  display: grid; align-content: space-between; padding: 24px;
  border: var(--bw) solid var(--c-fg); color: var(--c-fg); text-decoration: none;
  transition: background 0.25s, color 0.25s;
}
.sel__end-t { font-size: clamp(28px, 3vw, 48px); line-height: 0.95; }
.sel__end:hover, .sel__end:focus-visible { background: var(--c-accent); border-color: var(--c-accent); color: var(--c-on-accent); }

/* 進度條 */
.sel__bar { display: grid; grid-template-columns: auto 1fr auto; align-items: center; gap: 18px; margin-top: clamp(24px, 3vh, 40px); color: var(--c-muted); }
.sel__progress { height: 2px; background: var(--c-rule); overflow: hidden; }
.sel__progress span { display: block; height: 100%; background: var(--c-accent); transform-origin: left; transition: transform 0.15s linear; }

/* 電腦版：釘住後隨捲動橫移 */
.sel.is-pinned { padding: 0; }
.sel.is-pinned .sel__sticky {
  position: sticky; top: var(--nav-h); height: calc(100vh - var(--nav-h));
  display: flex; flex-direction: column; justify-content: center; overflow: hidden;
}

/* 手機 / 平板：手指橫向滑動、自動對齊 */
.sel:not(.is-pinned) .sel__viewport {
  overflow-x: auto; scroll-snap-type: x mandatory; scrollbar-width: none;
  scroll-padding: 0 var(--gutter); overscroll-behavior-x: contain;
}
.sel:not(.is-pinned) .sel__viewport::-webkit-scrollbar { display: none; }
.sel:not(.is-pinned) .sel__slot, .sel:not(.is-pinned) .sel__end { scroll-snap-align: start; }

@media (max-width: 900px) {
  .sel { --card-h: clamp(220px, 58vw, 420px); }
  .sel__head { grid-template-columns: 1fr; row-gap: 20px; }
  .sel__slot { width: min(calc(var(--card-h) * var(--arn)), 82vw); }
}
@media (max-width: 600px) {
  .sel__head .sec-title { font-size: 10.4vw; }
}
</style>
