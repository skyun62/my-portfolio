<script setup lang="ts">
import { services } from '~/data/site'
// ─────────────────────────────────────────────
// 主視覺的起司格子牆：6 格 = 6 個方案（資料在 app/data/site.ts 的 services）
// 每一格的起司圖片 = services 的 tile，底色 = tone
// 「誰搬走了我的乳酪」：每隔一段時間，兩塊起司會互換位置，不需要滑鼠也會動
// 滑鼠移到格子牆上時會暫停，方便點選；點格子會捲到下方對應的方案
// SWAP_EVERY = 多久換一次（毫秒）
// ─────────────────────────────────────────────
const SWAP_EVERY = 1800

// .jpg / .jpeg 白底照片 → 白色背景會自動融進格子底色（只看到起司和影子）
// .png / .webp / .svg 去背圖 → 起司浮在色塊上
const isPhoto = (src: string) => /\.jpe?g$/i.test(src)

// order[位置] = 該位置目前放的方案 index（先固定順序，避免伺服器與瀏覽器畫面不一致）
const order = ref(services.map((_, i) => i))
const paused = ref(false)
let timer: ReturnType<typeof setInterval> | undefined

function swap() {
  if (paused.value || document.hidden) return
  const n = order.value.length
  const a = Math.floor(Math.random() * n)
  let b = Math.floor(Math.random() * (n - 1))
  if (b >= a) b++
  const next = [...order.value]
  ;[next[a], next[b]] = [next[b]!, next[a]!]
  order.value = next
}

onMounted(() => {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
  timer = setInterval(swap, SWAP_EVERY)
})
onBeforeUnmount(() => clearInterval(timer))
</script>

<template>
  <nav
    class="hg" aria-label="六種方案"
    @mouseenter="paused = true" @mouseleave="paused = false"
    @focusin="paused = true" @focusout="paused = false"
  >
    <NuxtLink
      v-for="(si, pos) in order" :key="pos"
      :to="{ path: '/services', hash: `#svc-${services[si]!.n}` }"
      class="hg__tile" :style="{ backgroundColor: services[si]!.tone, '--d': `${pos * -0.9}s` }"
      :aria-label="`${services[si]!.n} ${services[si]!.title}：看方案內容`"
    >
      <Transition name="hg-swap">
        <span :key="si" class="hg__piece" :class="{ 'hg__piece--photo': isPhoto(services[si]!.tile) }">
          <img
            class="hg__img" :class="{ 'hg__img--photo': isPhoto(services[si]!.tile) }"
            :src="asset(services[si]!.tile)" alt="" width="600" height="600" decoding="async"
          >
        </span>
      </Transition>
      <!-- hover：圖片變暗，方案名稱出現在正中央 -->
      <span class="hg__shade" aria-hidden="true" />
      <span class="hg__center" aria-hidden="true">
        <span class="hg__center-t display">{{ services[si]!.title }}</span>
        
      </span>
      <!-- 手機、平板沒有游標：左上角一直顯示編號 -->
      <span class="hg__tag label" aria-hidden="true">{{ services[si]!.n }} →</span>
    </NuxtLink>
  </nav>
</template>

<style scoped>
.hg {
  display: grid; grid-template-columns: repeat(3, 1fr); grid-template-rows: repeat(2, 1fr);
  width: 100%; height: 100%;
}
.hg__tile {
  position: relative; overflow: hidden; display: block; text-decoration: none; color: var(--warm-white);
  transition: background-color 0.9s var(--ease);
}
.hg__tile:focus-visible { outline: 3px solid var(--signal-orange); outline-offset: -3px; }
.hg__piece { position: absolute; inset: 0; display: block; }
.hg__img {
  position: absolute; left: 50%; top: 50%; width: min(72%, 78%); height: 72%; object-fit: contain;
  translate: -50% -50%;
  filter: drop-shadow(0 18px 24px rgba(0, 0, 0, 0.28));
  animation: hg-float 6s ease-in-out infinite; animation-delay: var(--d);
  transition: scale 0.5s var(--ease);
}
.hg__tile:hover .hg__img, .hg__tile:focus-visible .hg__img { scale: 1.08; }
/* 白底照片：用「色彩增值」讓白色變成格子底色，照片自帶影子所以不加陰影 */
.hg__piece--photo { mix-blend-mode: multiply; }
.hg__img--photo { width: 84%; height: 84%; filter: none; }

/* hover：整格變暗，文字出現在正中央 */
.hg__shade {
  position: absolute; inset: 0; z-index: 1; background: rgba(23, 23, 23, 0.55);
  opacity: 0; transition: opacity 0.4s var(--ease);
}
.hg__center {
  position: absolute; inset: 0; z-index: 2; display: grid; place-content: center; justify-items: center; gap: 10px;
  padding: 16px; text-align: center; color: var(--warm-white);
  opacity: 0; transform: translateY(10px); transition: opacity 0.4s var(--ease), transform 0.4s var(--ease);
}
.hg__center-n { color: var(--signal-orange); font-weight: 700; }
.hg__center-t { font-size: clamp(22px, 2.4vw, 40px); line-height: 1; }
.hg__center-go { font-size: 11px; border-bottom: 1px solid currentColor; padding-bottom: 2px; }
.hg__tile:hover .hg__shade, .hg__tile:focus-visible .hg__shade { opacity: 1; }
.hg__tile:hover .hg__center, .hg__tile:focus-visible .hg__center { opacity: 1; transform: none; }

/* 手機、平板（沒有游標）才顯示的左上角編號 */
.hg__tag {
  position: absolute; left: 8px; top: 8px; z-index: 2; display: none;
  background: var(--charcoal); color: var(--warm-white); padding: 4px 7px; font-size: 10px;
}
@media (hover: none) {
  .hg__tag { display: block; }
  .hg__shade, .hg__center { display: none; }
}

/* 待機時也會輕微浮動 */
@keyframes hg-float {
  0%, 100% { transform: translateY(0) rotate(0deg); }
  50% { transform: translateY(-3%) rotate(-1.5deg); }
}
/* 互換位置：舊的往上滑出，新的從下方滑入 */
.hg-swap-enter-active, .hg-swap-leave-active { transition: transform 0.9s cubic-bezier(0.7, 0, 0.2, 1), opacity 0.9s; }
.hg-swap-enter-from { transform: translateY(105%); opacity: 0; }
.hg-swap-leave-to { transform: translateY(-105%); opacity: 0; }

@media (max-width: 600px) {
  .hg__img { width: 70%; height: 62%; top: 56%; }
  .hg__img--photo { width: 92%; height: 92%; top: 50%; }
}
@media (prefers-reduced-motion: reduce) {
  .hg__img { animation: none; }
}
</style>
