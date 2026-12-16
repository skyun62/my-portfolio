<script setup lang="ts">
// 起司格子牆（原本在首頁主視覺下方，現在放在 About 下方）
// 6 格對應 6 個方案，起司圖片與底色在 app/data/site.ts 的 services（tile / tone）
// 格子內容與輪播在 app/components/HeroGrid.vue
</script>

<template>
  <section class="cw theme-dark" aria-label="六種方案">
    <figure v-reveal class="cw__media">
      <div class="cw__img tex-grain-img cw__img--grain">
        <HeroGrid />
      </div>
      <figcaption class="cw__cap wrap label">
        <span>Fig. 00 — Find your cheese</span>
      </figcaption>
    </figure>
  </section>
</template>

<style scoped>
.cw__media { position: relative; margin: 0; }
.cw__img { height: clamp(380px, 46vw, 760px); width: 100%; }
.cw__img--grain::after { opacity: 0.55; }
.cw__cap {
  position: absolute; z-index: 2; pointer-events: none; left: 0; right: 0; bottom: 18px;
  display: flex; justify-content: space-between; gap: 16px;
  color: var(--warm-white); font-size: 10px; opacity: 0.8;
}
@media (max-width: 900px) {
  .cw__img { height: 72vw; max-height: 640px; }
}
@media (max-width: 600px) {
  .cw__img--grain::after { opacity: 0.4; }
  .cw__cap { display: none; }
}
</style>
