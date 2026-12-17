<script setup lang="ts">
// 4. Marquee Text：hover 或鍵盤聚焦時暫停；減少動態時改為靜態
// tone：dark 黑底、light 米白底、orange 橘底（橘底時星號會變米白）
withDefaults(defineProps<{ items: string[]; tone?: 'dark' | 'light' | 'orange'; speed?: number }>(), {
  tone: 'dark', speed: 38
})
</script>

<template>
  <div class="mq" :class="`theme-${tone}`" role="marquee" :aria-label="items.join(', ')">
    <div class="mq__track" :style="{ animationDuration: `${speed}s` }" tabindex="0">
      <ul v-for="c in 2" :key="c" class="mq__list" :aria-hidden="c === 2 ? 'true' : undefined">
        <li v-for="it in items" :key="it">{{ it }}<span class="mq__star" aria-hidden="true">✶</span></li>
      </ul>
    </div>
  </div>
</template>

<style scoped>
.mq { overflow: hidden; border-top: var(--bw) solid var(--charcoal); border-bottom: var(--bw) solid var(--charcoal); position: relative; z-index: 2; }
.mq__track { display: flex; width: max-content; animation: mq linear infinite; outline: none; }
.mq:hover .mq__track, .mq__track:focus { animation-play-state: paused; }
.mq__list { display: flex; }
.mq__list li {
  display: flex; align-items: center; gap: 22px; padding: 10px 22px 10px 0; white-space: nowrap;
  font-family: var(--font-display); font-size: clamp(15px, 1.7vw, 24px); line-height: 1; text-transform: uppercase; letter-spacing: -0.02em;
}
.mq__star { color: var(--c-accent); font-size: 0.7em; }
@keyframes mq { to { transform: translateX(-50%); } }
@media (prefers-reduced-motion: reduce) {
  .mq__track { animation: none; width: auto; }
  .mq__list { flex-wrap: wrap; padding: 0 var(--gutter); }
  .mq__list[aria-hidden] { display: none; }
}
</style>
