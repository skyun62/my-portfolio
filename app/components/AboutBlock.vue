<script setup lang="ts">
import { ref } from 'vue'
// 兩張照片斜放疊在一起：前面 me.jpg，後面第二張
// 第二張照片：放到 public/me-2.jpg（建議直式 4:5，例如 800×1000）
// 還沒放檔案時，第二張會自動隱藏，只顯示一張斜放的照片
const photo2 = '/me-2.jpg'
const hasPhoto2 = ref(true)
</script>

<template>
  <section class="section ab theme-dark tex-noise" aria-labelledby="ab-title">
    <span class="ab__sep" aria-hidden="true" />
    <div class="wrap ab__grid">
      <header class="ab__head">
        <h2 id="ab-title" class="sec-title display">about the baker<span class="accent">.</span></h2>
      </header>

      <div v-reveal class="ab__photos" :class="{ 'ab__photos--single': !hasPhoto2 }">
        <figure v-if="hasPhoto2" class="ab__photo ab__photo--back">
          <div class="tex-grain-img"><img :src="asset(photo2)" width="800" height="1000" alt="設計師的另一張照片" loading="lazy" decoding="async" @error="hasPhoto2 = false"></div>
        </figure>
        <figure class="ab__photo ab__photo--front">
          <div class="tex-grain-img"><img :src="asset('/me.jpg')" width="800" height="1000" alt="設計師拿著蛋糕的拍立得照片" loading="lazy" decoding="async"></div>
          <span class="ab__sticker label">The baker</span>
        </figure>
      </div>

      <div class="ab__body">
        <p v-reveal class="ab__pos">
          <strong>Find your cheese!</strong><br>
          找到熱愛、追求
          <br>每一個靈感，都有機會成為獨一無二的作品。
        </p>
        <NuxtLink to="/about" class="link-arrow">Read the full story <span aria-hidden="true">→</span></NuxtLink>
      </div>
    </div>
  </section>
</template>

<style scoped>
.ab { padding: clamp(54px, 6.8vw, 105px) 0; } /* 整個區塊縮小約 25% */
/* 和上方 Design cases（同樣是黑底）之間的分隔：一條細線，左側一小段橘色 */
.ab::after { content: ''; position: absolute; left: 0; right: 0; top: 0; height: 1px; background: var(--c-line-soft); }
.ab__sep { position: absolute; left: max(var(--gutter), calc((100% - var(--max)) / 2 + var(--gutter))); top: -1px; width: 72px; height: 3px; background: var(--c-accent); z-index: 1; }
.ab .sec-title { font-size: clamp(30px, 4.2vw, 72px); }
.ab__grid { display: grid; grid-template-columns: repeat(12, minmax(0, 1fr)); column-gap: var(--gutter); row-gap: 40px; }
.ab__head { grid-column: 1 / -1; display: grid; gap: 14px; }
.ab__human { padding-left: 2.2em; display: inline-block; }
/* 照片：兩張斜放疊在一起，滑鼠移上去會輕微轉動並浮到最前面 */
.ab__photos { grid-column: 2 / span 4; position: relative; padding: 4% 0 10%; }
.ab__photo { position: relative; margin: 0; box-shadow: 0 18px 40px rgba(0, 0, 0, 0.45); transition: transform 0.5s var(--ease), box-shadow 0.5s var(--ease); }
.ab__photo img { width: 100%; }
.ab__photo--front { width: 64%; z-index: 2; transform: rotate(-4deg); }
.ab__photo--back { position: absolute; right: 0; top: 16%; width: 56%; z-index: 1; transform: rotate(7deg); }
.ab__photo--front:hover { transform: rotate(-1deg) translateY(-6px); }
.ab__photo--back:hover { z-index: 3; transform: rotate(3deg) translateY(-6px); box-shadow: 0 24px 50px rgba(0, 0, 0, 0.55); }
.ab__photos--single { grid-column: 2 / span 3; }
.ab__photos--single .ab__photo--front { width: 100%; }
.ab__sticker { position: absolute; right: -12px; top: 24px; background: var(--c-accent); color: var(--c-on-accent); padding: 4px 7px; font-size: 10px; transform: rotate(4deg); font-weight: 600; }
.ab__body { grid-column: 7 / span 5; display: grid; gap: 20px; align-content: start; justify-items: start; padding-top: 18px; }
.ab__pos { font-size: clamp(16px, 1.25vw, 19px); line-height: 1.45; }
.ab__pos strong { font-family: var(--font-display); font-weight: 400; text-transform: uppercase; letter-spacing: -0.01em; }
.ab__body .zh { color: var(--c-muted); }
.ab__k { margin-bottom: 12px; color: var(--c-muted); }
.ab__skills { display: flex; flex-wrap: wrap; gap: 8px; }
.ab__skills .tag { font-size: 12px; padding: 6px 10px; }
@media (max-width: 900px) {
  .ab__grid { grid-template-columns: 1fr; }
  .ab__photos, .ab__body { grid-column: 1; }
  .ab__photos { max-width: 320px; }
  .ab__photos--single { max-width: 220px; }
  .ab__human { padding-left: 0; }
}
@media (prefers-reduced-motion: reduce) {
  .ab__photo { transition: none; }
  .ab__photo--front:hover { transform: rotate(-4deg); }
  .ab__photo--back:hover { transform: rotate(7deg); }
}
</style>
