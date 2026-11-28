<script setup lang="ts">
// 找不到頁面時顯示：不呈現錯誤，而是一片還沒被探索的新土地
const route = useRoute()
const seed = computed(() => [...route.path].reduce((a, c) => a + c.charCodeAt(0), 0))
const x = computed(() => 620 + (seed.value * 37) % 280)
const y = computed(() => 70 + (seed.value * 53) % 120)
</script>

<template>
  <section class="ex theme-dark tex-noise">
    <svg class="ex__map" viewBox="0 0 1000 500" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <path class="ex__ln" d="M40 440 L220 320 L360 360 L520 210" fill="none" stroke-width="3" />
      <path class="ex__ln" d="M520 210 L700 150 L900 240" fill="none" stroke-width="3" stroke-dasharray="8 10" />
      <g :transform="`translate(${x} ${y})`">
        <rect x="-36" y="-36" width="72" height="72" fill="none" stroke-width="4" class="ex__pulse ex__mk" />
        <path class="ex__mk" d="M-18 0H18M0 -18V18" stroke-width="4" />
      </g>
    </svg>
    <div class="wrap ex__body">
      <Breadcrumb :items="[{ label: 'Home', to: '/' }, { label: 'Uncharted' }]" />
      <p class="label ex__coords">Uncharted territory — X:{{ x }} Y:{{ y }}</p>
      <h1 class="ex__title zh">恭喜你發現了一片我自己也還沒發現的配方，</h1>
      <p class="ex__text zh">歡迎你共同跟我一起發掘更多可能。</p>
      <div class="ex__cta">
        <NuxtLink to="/works" class="btn">一起去看看作品 →</NuxtLink>
        <NuxtLink to="/" class="btn btn--ghost">回到首頁</NuxtLink>
      </div>
    </div>
  </section>
</template>

<style scoped>
.ex { position: relative; min-height: calc(100svh - var(--nav-h)); display: flex; overflow: hidden; border-bottom: var(--bw) solid var(--c-fg); }
.ex__map { position: absolute; inset: 0; width: 100%; height: 100%; opacity: 0.35; }
.ex__mk { opacity: 1; }
.ex__pulse { transform-box: fill-box; transform-origin: center; animation: ex 2.4s var(--ease) infinite; }
@keyframes ex { 50% { transform: rotate(45deg) scale(1.2); } }
.ex__body { position: relative; display: grid; align-content: space-between; gap: 24px; padding-top: 36px; padding-bottom: 72px; }
.ex__body > :nth-child(2) { margin-top: auto; }
.ex__coords { color: var(--c-accent); font-weight: 600; }
.ex__title { font-size: clamp(28px, 3.6vw, 56px); font-weight: 900; line-height: 1.15; max-width: 15em; }
.ex__text { font-size: clamp(18px, 1.8vw, 26px); font-weight: 700; }
.ex__text { justify-self: start; border-bottom: var(--bw) solid var(--c-accent); }
.ex__ln { stroke: var(--c-line); }
.ex__mk { stroke: var(--c-accent); }
.ex__cta { display: flex; gap: 12px; flex-wrap: wrap; }
</style>
