<script setup lang="ts">
import { site } from '~/data/site'
// 主視覺：先出現文字，再由下往上展開一張滿版、帶底片顆粒的影像
// 格子牆：6 格對應 6 個方案，起司圖片與底色在 app/data/site.ts 的 services（tile / tone）
</script>

<template>
  <section class="hero theme-dark tex-noise" aria-labelledby="hero-title">
    <div class="wrap hero__text">
      <p class="hero__kicker label hero__in" style="--d: 0ms">
        <span class="hero__dot" aria-hidden="true" />{{ site.role }} — Based in {{ site.location }}
      </p>

      <h1 id="hero-title" class="hero__title display tex-print">
        <span class="hero__line"><span class="hero__in" style="--d: 80ms">Find your </span></span>
        <span class="hero__line"><span class="hero__in" style="--d: 180ms"><span class="accent">cheese.</span></span></span>
      </h1>

      <div class="hero__side hero__in" style="--d: 320ms">
        
        <div class="hero__cta">
          <NuxtLink to="/works" class="btn btn--accent">See design cases <span aria-hidden="true">→</span></NuxtLink>
          <NuxtLink to="/contact" class="btn btn--ghost">Find yours</NuxtLink>
        </div>
      </div>
    </div>

    <figure class="hero__media">
      <!-- 起司格子牆（自動輪播）：內容在 app/components/HeroGrid.vue -->
      <div class="hero__img tex-grain-img hero__img--grain">
        <HeroGrid />
      </div>
      <figcaption class="hero__cap wrap label">
        <span>Fig. 00 — Find your cheese</span>
        <span class="hero__scroll" aria-hidden="true">Scroll ↓</span>
      </figcaption>
    </figure>
  </section>
</template>

<style scoped>
.hero { padding-top: clamp(48px, 8vh, 96px); overflow: hidden; }

/* ── 文字 ── */
.hero__text {
  display: grid; grid-template-columns: repeat(12, minmax(0, 1fr)); column-gap: var(--gutter);
  align-items: end; padding-bottom: clamp(64px, 7vw, 104px);
}
.hero__kicker { grid-column: 1 / -1; display: inline-flex; align-items: center; gap: 10px; color: var(--c-muted); margin-bottom: 20px; }
.hero__dot { width: 7px; height: 7px; background: var(--c-accent); }
.hero__title { grid-column: 1 / span 8; font-size: clamp(44px, 6.4vw, 108px); line-height: 0.92; }
.hero__line { display: block; overflow: hidden; padding-bottom: 0.04em; }
.hero__line > .hero__in { display: inline-block; }
.hero__side { grid-column: 9 / span 4; display: grid; gap: 12px; padding-bottom: 6px; }
.hero__tagline { font-size: clamp(16px, 1.2vw, 18px); }
.hero__zh { color: var(--c-muted); font-size: 14px; }
.hero__cta { display: flex; flex-wrap: wrap; gap: 10px; margin-top: 8px; }
.hero__cta .btn { min-height: 44px; padding: 9px 16px; font-size: 14px; }

/* ── 滿版影像 ── */
.hero__media { position: relative; margin: 0; }
.hero__img { height: clamp(380px, 46vw, 760px); width: 100%; }
.hero__img img { width: 100%; height: 100%; object-fit: cover; }
.hero__img--grain::after { opacity: 0.55; }
.hero__cap {
  position: absolute; z-index: 2; pointer-events: none; left: 0; right: 0; bottom: 18px;
  display: flex; justify-content: space-between; gap: 16px;
  color: var(--warm-white); font-size: 10px; opacity: 0.8;
}


/* ── 進場順序：文字先出現，影像接著由下往上展開 ── */
.hero__in { animation: rise 0.9s var(--ease) both; animation-delay: var(--d, 0ms); }
.hero__line > .hero__in { animation-name: rise-line; }
.hero__img { animation: unveil 1.3s cubic-bezier(0.7, 0, 0.2, 1) 0.65s both; }
.hero__img img { animation: settle 2s var(--ease) 0.65s both; }
.hero__cap { animation: rise 0.8s var(--ease) 1.6s both; }
@keyframes rise { from { opacity: 0; transform: translateY(16px); } }
@keyframes rise-line { from { transform: translateY(105%); } }
@keyframes unveil { from { clip-path: inset(100% 0 0 0); } to { clip-path: inset(0 0 0 0); } }
@keyframes settle { from { transform: scale(1.12); } }

@media (prefers-reduced-motion: reduce) {
  .hero__in, .hero__img, .hero__img img, .hero__cap { animation: none; }
}
@media (max-width: 900px) {
  .hero__text { grid-template-columns: minmax(0, 1fr); row-gap: 24px; }
  .hero__title, .hero__side { grid-column: 1; }
  .hero__img { height: 72vw; max-height: 640px; }
}
@media (max-width: 600px) {
  .hero__title { font-size: clamp(38px, 11.5vw, 60px); }
  .hero__cta .btn { flex: 1 1 auto; justify-content: center; }
  .hero__img--grain::after { opacity: 0.4; }
  .hero__scroll { display: none; }
  .hero__cap { display: none; }
  .hero__text { padding-bottom: 72px; }
}
</style>
