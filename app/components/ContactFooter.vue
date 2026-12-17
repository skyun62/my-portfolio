<script setup lang="ts">
import { site, igUrl, mailto } from '~/data/site'
// Section 07 — Contact：大面積橘紅 CTA（首頁與作品內頁共用）
withDefaults(defineProps<{ no?: string; hideLabel?: boolean }>(), { no: '', hideLabel: false }) // 想顯示編號就傳 no="07"；hide-label 會隱藏「Contact」小副標（首頁用）
</script>

<template>
  <section class="ct theme-orange" aria-labelledby="ct-title">
    <div class="ct__dots tex-halftone" aria-hidden="true" />
    <div class="wrap">
      <p v-if="!hideLabel" class="sec-head__no label"><span v-if="no" class="sec-num tex-print">{{ no }}</span>Contact</p>
      <h2 id="ct-title" class="ct__title display tex-print">Where is your cheese?<br><span class="ct__real">Let's find it together.</span></h2>

      <ul class="ct__rows">
        <li>
          <a :href="mailto('Hello from your portfolio')" class="ct__row" data-cursor="MAIL">
            <span class="label">Email</span>
            <span class="ct__v">{{ site.email }}</span>
            <span class="ct__arrow" aria-hidden="true">→</span>
          </a>
        </li>
        <li>
          <a :href="igUrl" target="_blank" rel="noopener noreferrer" class="ct__row" data-cursor="OPEN ↗">
            <span class="label">Instagram</span>
            <span class="ct__v">@{{ site.instagram }}</span>
            <span class="ct__arrow" aria-hidden="true">→</span>
          </a>
        </li>
        <li>
          <NuxtLink to="/contact" class="ct__row" data-cursor="BRIEF">
            <span class="label">Freelance inquiry</span>
            <span class="ct__v">Tell me what you're looking for</span>
            <span class="ct__arrow" aria-hidden="true">→</span>
          </NuxtLink>
        </li>
      </ul>

      <!-- 一片小蛋糕：放你的蛋糕照片或插畫（目前用 public/process/p1.png，和 Working Process 01 Discover 同一張） -->
      <figure class="ct__cake">
        <span class="ct__cake-img tex-grain-img"><img :src="asset('/process/p1.png')" width="1200" height="1500" alt="瑞可塔新鮮起司" loading="lazy" decoding="async"></span>
        <figcaption>
          <span class="label">A slice before we start</span>
          <span class="zh">就算只有初步想法，也沒關係，先吃一小片蛋糕，來聊聊吧！</span>
        </figcaption>
      </figure>
    </div>
  </section>
</template>

<style scoped>
.ct { position: relative; overflow: hidden; isolation: isolate; padding: clamp(88px, 11vw, 160px) 0 clamp(56px, 7vw, 96px); border-bottom: var(--bw) solid var(--charcoal); }
.ct .sec-head__no, .ct .sec-num { color: var(--c-fg); }
/* 網點圖形：橘色區塊的印刷感，只出現在這裡 */
.ct__dots {
  position: absolute; z-index: -1; right: -6vw; top: -8vw; width: 34vw; aspect-ratio: 1; border-radius: 50%; opacity: 0.4;
  -webkit-mask-image: radial-gradient(circle at 35% 65%, #000 0, transparent 68%); mask-image: radial-gradient(circle at 35% 65%, #000 0, transparent 68%);
}
@media (max-width: 600px) { .ct__dots { width: 110vw; right: -40vw; top: -30vw; opacity: 0.35; } }
.ct__title { font-size: clamp(40px, 6vw, 104px); margin: 18px 0 clamp(40px, 5vw, 72px); }
.ct__real { display: inline-block; padding-left: 0.9em; }
.ct__cake { display: flex; align-items: center; gap: 20px; margin-top: 40px; max-width: 560px; }
.ct__cake-img { display: block; flex: none; width: 112px; height: 112px; }
.ct__cake img { width: 112px; height: 112px; object-fit: cover; display: block; }
.ct__cake figcaption { display: grid; gap: 6px; font-size: 15px; }
.ct__rows { border-top: var(--bw) solid var(--c-fg); }
.ct__rows li { border-bottom: var(--bw) solid var(--c-fg); }
.ct__row {
  display: grid; grid-template-columns: 220px 1fr auto; align-items: center; gap: 24px;
  padding: 16px 0; text-decoration: none; transition: background 0.2s, color 0.2s, padding 0.3s var(--ease);
}
.ct__v { font-family: var(--font-display); font-size: clamp(18px, 2.2vw, 32px); line-height: 1.1; text-transform: none; word-break: break-word; letter-spacing: -0.02em; }
.ct__arrow { font-family: var(--font-display); font-size: clamp(16px, 1.6vw, 24px); transition: transform 0.3s var(--ease); }
.ct__row:hover, .ct__row:focus-visible { background: var(--c-hover-bg); color: var(--c-hover-fg); padding-left: 18px; padding-right: 18px; }
.ct__row:active { transform: translateY(2px); }
.ct__arrow { display: inline-grid; place-items: center; width: 1.3em; height: 1.3em; background: var(--c-accent); color: var(--c-on-accent); }
.ct__row:hover .ct__arrow { transform: translateX(8px); }
@media (max-width: 760px) {
  .ct__row { grid-template-columns: 1fr auto; gap: 6px 16px; }
  .ct__row .label { grid-column: 1 / -1; }
  .ct__real { padding-left: 0; }
}
</style>
