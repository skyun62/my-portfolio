<script setup lang="ts">
import { skills } from '~/data/site'
</script>

<template>
  <section class="section ab theme-light" aria-labelledby="ab-title">
    <div class="wrap ab__grid">
      <header class="ab__head">
        <p class="sec-head__no label">About Me</p>
        <h2 id="ab-title" class="sec-title display">A little<br>about the<br><span class="ab__human">baker<span class="accent">.</span></span></h2>
      </header>

      <figure v-reveal class="ab__photo">
        <div class="tex-grain-img"><img :src="asset('/portrait.svg')" width="800" height="1000" alt="設計師照片（請替換）" loading="lazy" decoding="async"></div>
        <span class="ab__sticker label">The baker</span>
      </figure>

      <div class="ab__body">
        <p v-reveal class="ab__pos">
          <strong>Find your cheese.</strong><br>
          起司代表我們想追求的事物。與其停留在熟悉的地方等待，不如帶著好奇與勇氣，主動尋找下一個可能。
        </p>
        <p v-reveal="80" class="zh">做過 PM，最後選擇了 UX。我的 logo 是一塊頂著雲朵的起司蛋糕：起司是你想要的目標，雲朵是還沒成形的想法，而我的工作，就是把兩者烤成一塊真的吃得到的蛋糕。</p>
        <div v-reveal="160">
          <p class="label ab__k">Skills &amp; tools</p>
          <ul class="ab__skills">
            <li v-for="s in skills" :key="s" class="tag">{{ s }}</li>
          </ul>
        </div>
        <NuxtLink to="/about" class="link-arrow">Read the full story <span aria-hidden="true">→</span></NuxtLink>
      </div>
    </div>
  </section>
</template>

<style scoped>
.ab { }
.ab__grid { display: grid; grid-template-columns: repeat(12, minmax(0, 1fr)); column-gap: var(--gutter); row-gap: 56px; }
.ab__head { grid-column: 1 / -1; display: grid; gap: 18px; }
.ab__human { padding-left: 2.2em; display: inline-block; }
.ab__photo { grid-column: 2 / span 4; position: relative; }
.ab__photo img { width: 100%; }
.ab__sticker { position: absolute; right: -12px; top: 24px; background: var(--c-accent); color: var(--c-on-accent); padding: 5px 9px; transform: rotate(4deg); font-weight: 600; }
.ab__body { grid-column: 8 / span 5; display: grid; gap: 28px; align-content: start; justify-items: start; padding-top: 24px; }
.ab__pos { font-size: clamp(19px, 1.6vw, 24px); line-height: 1.35; }
.ab__pos strong { font-family: var(--font-display); font-weight: 400; text-transform: uppercase; letter-spacing: -0.01em; }
.ab__body .zh { color: var(--c-muted); }
.ab__k { margin-bottom: 12px; color: var(--c-muted); }
.ab__skills { display: flex; flex-wrap: wrap; gap: 8px; }
.ab__skills .tag { font-size: 12px; padding: 6px 10px; }
@media (max-width: 900px) {
  .ab__grid { grid-template-columns: 1fr; }
  .ab__photo, .ab__body { grid-column: 1; }
  .ab__photo { max-width: 280px; }
  .ab__human { padding-left: 0; }
}
</style>
