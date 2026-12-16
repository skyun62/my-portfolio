<script setup lang="ts">
import { site } from '~/data/site'
// 主視覺：標題文字與按鈕
// 起司格子牆已移到 app/components/CheeseWall.vue（首頁 About 下方）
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


/* ── 進場順序：文字先出現，影像接著由下往上展開 ── */
.hero__in { animation: rise 0.9s var(--ease) both; animation-delay: var(--d, 0ms); }
.hero__line > .hero__in { animation-name: rise-line; }
@keyframes rise { from { opacity: 0; transform: translateY(16px); } }
@keyframes rise-line { from { transform: translateY(105%); } }

@media (prefers-reduced-motion: reduce) {
  .hero__in { animation: none; }
}
@media (max-width: 900px) {
  .hero__text { grid-template-columns: minmax(0, 1fr); row-gap: 24px; }
  .hero__title, .hero__side { grid-column: 1; }
}
@media (max-width: 600px) {
  .hero__title { font-size: clamp(38px, 11.5vw, 60px); }
  .hero__cta .btn { flex: 1 1 auto; justify-content: center; }
  .hero__text { padding-bottom: 72px; }
}
</style>
