<script setup lang="ts">
// ─────────────────────────────────────────────
// 懸浮旋轉起司：固定在畫面右下角，往下滑才出現
// 換圖：替換 public/cheese-badge.svg（或改下面的 src）
// 出現的頁面：改 SHOW_ON；出現的時機：改 SHOW_AFTER（往下滑多少 px 才出現）
// ─────────────────────────────────────────────
const SHOW_ON = ['/', '/works', '/about'] // '/works' 也包含作品內頁 /works/xxx
const SHOW_AFTER = 320

const route = useRoute()
const onPage = computed(() =>
  SHOW_ON.some((p) => (p === '/' ? route.path === '/' : route.path === p || route.path.startsWith(`${p}/`)))
)
const scrolled = ref(false)
const onScroll = () => { scrolled.value = window.scrollY > SHOW_AFTER }
onMounted(() => { onScroll(); window.addEventListener('scroll', onScroll, { passive: true }) })
onBeforeUnmount(() => window.removeEventListener('scroll', onScroll))
watch(() => route.path, () => nextTick(onScroll))
</script>

<template>
  <Transition name="fb">
    <NuxtLink
      v-if="onPage && scrolled" to="/contact" class="fb"
      aria-label="Find your cheese — 聯絡我" data-cursor="SAY HI"
    >
      <span class="fb__spin">
        <img :src="asset('/cheese-badge.svg')" width="800" height="800" alt="" aria-hidden="true">
        <svg viewBox="0 0 200 200" aria-hidden="true">
          <defs><path id="fb-ring" d="M100,100 m-82,0 a82,82 0 1,1 164,0 a82,82 0 1,1 -164,0" /></defs>
          <text><textPath href="#fb-ring">FIND YOUR CHEESE ✶ AVAILABLE FOR FREELANCE ✶</textPath></text>
        </svg>
      </span>
      <span class="fb__arrow" aria-hidden="true">↗</span>
    </NuxtLink>
  </Transition>
</template>

<style scoped>
.fb {
  position: fixed; z-index: 90; right: clamp(16px, 2.5vw, 32px); bottom: clamp(16px, 2.5vw, 32px);
  width: clamp(96px, 8vw, 128px); aspect-ratio: 1; border-radius: 50%;
  display: grid; place-items: center; text-decoration: none;
  filter: drop-shadow(0 10px 24px rgba(0, 0, 0, 0.25));
}
.fb__spin {
  position: absolute; inset: 0; border-radius: 50%; overflow: hidden;
  border: 3px solid var(--charcoal);
  animation: fb-spin 24s linear infinite;
}
.fb__spin img { width: 100%; height: 100%; object-fit: cover; display: block; }
.fb__spin svg { position: absolute; inset: 0; width: 100%; height: 100%; }
.fb__spin text { font-family: var(--font-label); font-size: 13px; font-weight: 700; letter-spacing: 0.14em; fill: var(--charcoal); }
.fb__arrow {
  position: relative; width: 36px; height: 36px; border-radius: 50%; display: grid; place-items: center;
  background: var(--charcoal); color: var(--warm-white); font-size: 17px;
  transition: background 0.2s, color 0.2s, transform 0.3s var(--ease);
}
.fb:hover .fb__arrow, .fb:focus-visible .fb__arrow { background: var(--signal-orange); color: var(--warm-white); transform: rotate(45deg); }
.fb:hover .fb__spin { animation-duration: 8s; }
@keyframes fb-spin { to { transform: rotate(360deg); } }

/* 出現 / 消失：從右下角彈出 */
.fb-enter-active, .fb-leave-active { transition: opacity 0.35s var(--ease), transform 0.45s var(--ease); }
.fb-enter-from, .fb-leave-to { opacity: 0; transform: translateY(24px) scale(0.7); }

@media (max-width: 600px) {
  .fb { width: 84px; }
  .fb__arrow { width: 30px; height: 30px; font-size: 14px; }
}
@media (prefers-reduced-motion: reduce) {
  .fb__spin { animation: none; }
  .fb-enter-active, .fb-leave-active { transition: opacity 0.2s; }
  .fb-enter-from, .fb-leave-to { transform: none; }
}
</style>
