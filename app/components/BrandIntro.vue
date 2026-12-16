<script setup lang="ts">
/**
 * 開場動畫：黃色起司 → 變橘 → 被咬三口（logo 1→2→3→4）→ 縮回導覽列 logo 的位置。
 *
 * - 每個分頁工作階段只播一次（sessionStorage）。
 * - 系統開啟「減少動態效果」時不播放，直接顯示網站。
 * - 播放中按任意鍵或點一下就會跳過。
 * - 預覽：任何網址後面加 ?intro（例如 http://localhost:3000/?intro）就會重播。
 * - 時間在下面的 TIMING（秒），大小在 SIZE，改完存檔即可。
 */

const TIMING = {
  appear: [0.0, 0.5],    // 黃色起司淡入、微微放大
  color: [0.45, 1.4],    // 黃 → 橘
  bites: [[0.6, 0.92], [1.25, 1.57], [1.9, 2.22]], // 三口，咬完分別等於 logo 2、3、4
  flight: [2.75, 3.45],  // 縮小並飛回導覽列 logo
  fade: [3.25, 3.75]     // 黑色背景淡出
} as const

// 畫面中央起司的大小（px）：寬度 = 視窗寬 × vw，但不小於 min、不大於 max
const SIZE = { vw: 0.5, min: 20, max: 50 }

const YELLOW = [0xf7, 0xc9, 0x48]
const ORANGE = [0xff, 0x4d, 0x00] // = --signal-orange
const SESSION_KEY = 'ftc-intro-seen'

// ---- logo 形狀（viewBox 0 0 119 68）----
const STAGES = [
  // 1：沒咬過的起司
  'M94.3188 0.267822C94.8774 -0.117898 95.6398 -0.0946039 96.1577 0.386963C104.499 8.14479 119.628 31.122 118.76 66.2727C118.74 67.0807 118.078 67.7356 117.265 67.7356H1.50244C0.0312512 67.7356 -0.560386 65.8376 0.649902 65.0012L94.3188 0.267822Z',
  // 2
  'M94.3188 0.267822C94.8774 -0.117898 95.6398 -0.0946039 96.1577 0.386963C104.499 8.14479 119.628 31.122 118.76 66.2727C118.74 67.0807 118.078 67.7356 117.265 67.7356H1.50244C0.0312512 67.7356 -0.560386 65.8376 0.649902 65.0012L49.7523 31.0672A15 15 0 0 0 50.9282 41.5481C53.4099 46.4082 58.4649 49.7356 64.2964 49.7356C72.5807 49.7356 79.2964 43.0199 79.2964 34.7356C79.2964 30.6397 77.6539 26.9279 74.9927 24.2209C74.3838 21.237 72.8885 18.5762 70.7944 16.5237L94.3188 0.267822Z',
  // 3
  'M94.3188 0.267822C94.8774 -0.117898 95.6398 -0.0946039 96.1577 0.386963C104.499 8.14479 119.628 31.122 118.76 66.2727C118.74 67.0807 118.078 67.7356 117.265 67.7356H1.50244C0.0312512 67.7356 -0.560386 65.8376 0.649902 65.0012L32.4858 42.9983C34.4921 46.0426 37.6919 48.0129 41.2964 48.0129C45.4449 48.0129 49.0544 45.4016 50.9282 41.5481C53.4099 46.4082 58.4649 49.7356 64.2964 49.7356C72.5807 49.7356 79.2964 43.0199 79.2964 34.7356C79.2964 30.6397 77.6539 26.9279 74.9927 24.2209C74.3838 21.237 72.8885 18.5762 70.7944 16.5237L94.3188 0.267822Z',
  // 4：最終 logo（與 public/logo.svg 相同）
  'M94.3188 0.267822C94.8774 -0.117898 95.6398 -0.0946039 96.1577 0.386963C104.499 8.14479 119.628 31.122 118.76 66.2727C118.74 67.0807 118.078 67.7356 117.265 67.7356H1.50244C0.0312512 67.7356 -0.560386 65.8376 0.649902 65.0012L32.4868 42.9983C34.4931 46.0423 37.6921 48.0129 41.2964 48.0129C45.4449 48.0129 49.0544 45.4016 50.9282 41.5481C53.4099 46.4082 58.4649 49.7356 64.2964 49.7356C72.5807 49.7356 79.2964 43.0199 79.2964 34.7356C79.2964 32.6343 78.8637 30.6341 78.0835 28.8186C81.4393 28.4262 84.4372 26.6791 86.1216 23.762C88.9442 18.873 87.0838 12.43 82.0093 8.77271L94.3188 0.267822Z'
]
// 每一口的「嘴」(cx, cy, rx, ry)。只會咬掉嘴裡、下一階段沒有的部分，所以咬完一定等於 logo 原檔。
const PAD = 1
const MOUTHS = [
  [[64.297, 34.736, 15, 15], [60.008, 27.179, 15.28, 15.04]],
  [[41.295, 35.505, 11, 12.51]],
  [[78.001, 18.415, 9.41, 10.29]]
]
const NX = 0.5685, NY = 0.8227 // 斜邊往內的法向量
const depth = (x: number, y: number) => (x - 0.649902) * NX + (y - 65.0012) * NY

const clamp = (v: number) => Math.max(0, Math.min(1, v))
const prog = (t: number, s: readonly number[]) => clamp((t - s[0]!) / (s[1]! - s[0]!))
const easeOut = (p: number) => 1 - (1 - p) ** 3
const easeInOut = (p: number) => (p < 0.5 ? 4 * p ** 3 : 1 - (-2 * p + 2) ** 3 / 2)
const chomp = (p: number) => 1 - 2 ** (-10 * clamp(p / 0.45))
const lerp = (a: number, b: number, p: number) => a + (b - a) * p

const playing = ref(true) // SSR 一律輸出；是否顯示由 <html class="intro-on"> 決定
const wrap = ref<HTMLElement>()
const bg = ref<HTMLElement>()
const body = ref<SVGGElement>()
const shape = ref<SVGPathElement>()
const next = ref<SVGPathElement>()
const m0 = ref<SVGEllipseElement>()
const m1 = ref<SVGEllipseElement>()

// 在第一次繪製前決定要不要播，避免網站先閃一下
useHead({
  script: [{
    key: 'brand-intro',
    tagPosition: 'head',
    innerHTML: `(function(){try{var d=document.documentElement;if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;if(location.search.indexOf('intro')<0&&sessionStorage.getItem('${SESSION_KEY}'))return;d.classList.add('intro-on')}catch(e){}})()`
  }]
})

let raf = 0
let t0 = 0

function finish() {
  cancelAnimationFrame(raf)
  document.documentElement.classList.remove('intro-on')
  window.removeEventListener('keydown', finish)
  playing.value = false
}

function frame(now: number) {
  const t = (now - t0) / 1000
  const T = TIMING

  // 起司本身
  const pa = easeOut(prog(t, T.appear))
  const pc = easeInOut(prog(t, T.color))
  const col = YELLOW.map((c, i) => Math.round(lerp(c, ORANGE[i]!, pc)))
  let stage = 0
  let mouth: number[][] = []
  let squash = 0
  for (let i = 0; i < 3; i++) {
    const pb = prog(t, T.bites[i]!)
    if (pb <= 0) break
    stage = pb >= 1 ? i + 1 : i
    if (pb < 1) {
      const e = chomp(pb)
      mouth = MOUTHS[i]!.map(([mx, my, rx, ry]) => {
        const out = depth(mx!, my!) - Math.max(rx!, ry!) - PAD - 1.5 // 從起司外面咬進來
        return [lerp(mx! + out * NX, mx!, e), lerp(my! + out * NY, my!, e), rx! + PAD, ry! + PAD]
      })
    }
    const q = (pb - 0.12) / 0.88
    if (q > 0) squash += Math.sin(2 * Math.PI * q * 1.1) * Math.exp(-4.5 * q)
  }

  shape.value!.setAttribute('d', STAGES[stage]!)
  shape.value!.setAttribute('fill', `rgb(${col.join(',')})`)
  if (mouth.length) {
    shape.value!.setAttribute('mask', 'url(#brand-intro-bite)')
    next.value!.setAttribute('d', STAGES[stage + 1]!)
    ;[m0.value!, m1.value!].forEach((el, i) => {
      const m = mouth[i]
      el.setAttribute('cx', String(m ? m[0] : 0)); el.setAttribute('cy', String(m ? m[1] : 0))
      el.setAttribute('rx', String(m ? m[2] : 0)); el.setAttribute('ry', String(m ? m[3] : 0))
    })
  } else {
    shape.value!.removeAttribute('mask')
  }
  const sx = 1 + 0.035 * squash, sy = 1 - 0.05 * squash
  const s = lerp(0.94, 1, pa)
  body.value!.setAttribute('transform',
    `translate(${59.5 + squash * NX * 2.2} ${68 + squash * NY * 1.2}) scale(${sx * s} ${sy * s}) translate(-59.5 -68)`)

  // 位置：畫面中央 → 導覽列 logo（每一格都重新量，視窗大小改變也對得準）
  const vw = window.innerWidth, vh = window.innerHeight
  const w0 = Math.min(SIZE.max, Math.max(SIZE.min, vw * SIZE.vw))
  const home = document.querySelector('.nav__logo')?.getBoundingClientRect()
  const pf = easeInOut(prog(t, T.flight))
  const w = home ? lerp(w0, home.width, pf) : w0
  const cx = home ? lerp(vw / 2, home.left + home.width / 2, pf) : vw / 2
  const cy = home ? lerp(vh / 2, home.top + home.height / 2, pf) : vh / 2
  const h = w * 68 / 119
  wrap.value!.style.width = `${w}px`
  wrap.value!.style.transform = `translate(${cx - w / 2}px, ${cy - h / 2}px)`
  wrap.value!.style.opacity = String(pa)

  const pfade = easeInOut(prog(t, T.fade))
  bg.value!.style.opacity = String(1 - pfade)
  if (pfade > 0) bg.value!.style.pointerEvents = 'none'

  if (t >= T.fade[1]) finish()
  else raf = requestAnimationFrame(frame)
}

onMounted(() => {
  if (!document.documentElement.classList.contains('intro-on')) { playing.value = false; return }
  try { sessionStorage.setItem(SESSION_KEY, '1') } catch {}
  window.addEventListener('keydown', finish)
  raf = requestAnimationFrame((now) => { t0 = now; frame(now) })
})
onBeforeUnmount(() => { cancelAnimationFrame(raf); window.removeEventListener('keydown', finish) })
</script>

<template>
  <div v-if="playing" class="brand-intro" aria-hidden="true">
    <div ref="bg" class="brand-intro__bg" @click="finish" />
    <div ref="wrap" class="brand-intro__logo">
      <svg viewBox="0 0 119 68" width="100%">
        <defs>
          <mask id="brand-intro-bite" maskUnits="userSpaceOnUse" x="-20" y="-20" width="160" height="110">
            <rect x="-20" y="-20" width="160" height="110" fill="#fff" />
            <ellipse ref="m0" fill="#000" rx="0" ry="0" />
            <ellipse ref="m1" fill="#000" rx="0" ry="0" />
            <path ref="next" fill="#fff" />
          </mask>
        </defs>
        <g ref="body">
          <path ref="shape" :d="STAGES[0]" fill="#F7C948" />
        </g>
      </svg>
    </div>
  </div>
</template>

<style>
/* 預設不顯示；<head> 裡的小腳本判斷要播放時才加上 html.intro-on */
.brand-intro { display: none; }
html.intro-on .brand-intro { display: block; }
/* 播放中先藏起導覽列的 logo（保留位置，不會位移），動畫起司落地後再換回來 */
html.intro-on .nav__logo { visibility: hidden; }

.brand-intro__bg {
  position: fixed; inset: 0; z-index: 400;
  background: var(--charcoal);
  cursor: pointer;
}
.brand-intro__logo {
  position: fixed; left: 0; top: 0; z-index: 401;
  width: 240px; opacity: 0;
  transform: translate(calc(50vw - 120px), calc(50vh - 69px));
  pointer-events: none; will-change: transform, width;
}
.brand-intro__logo svg { display: block; overflow: visible; }
</style>
