<script setup lang="ts">
import { services } from '~/data/site'
// head = false：不顯示區塊自己的標題（用在 Services 頁，標題改由 PageHead 顯示）
withDefaults(defineProps<{ head?: boolean }>(), { head: true })
// 實驗室索引式的服務清單（非三欄卡片）
// 從首頁主視覺點起司格子時，網址會帶 #svc-01 這類錨點：捲到對應方案並短暫標示
const route = useRoute()
const focused = ref('')
let clear: ReturnType<typeof setTimeout> | undefined
function highlight(hash: string) {
  const m = hash.match(/^#svc-(\d+)$/)
  if (!m) return
  focused.value = m[1]!
  clearTimeout(clear)
  clear = setTimeout(() => (focused.value = ''), 2600)
}
onMounted(() => highlight(route.hash))
watch(() => route.hash, highlight)
onBeforeUnmount(() => clearTimeout(clear))
</script>

<template>
  <section class="section svc theme-dark tex-noise" :class="{ 'svc--bare': !head }" :aria-labelledby="head ? 'svc-title' : undefined" :aria-label="head ? undefined : '方案列表'">
    <div class="wrap">
      <header v-if="head" class="svc__head">
        <p class="sec-head__no label">Services</p>
        <h2 id="svc-title" class="sec-title display">Pick your<br><span class="svc__do">cheese<span class="accent">.</span></span></h2>
        <p class="svc__note zh">六種起司，對應專案的六種狀況。<br>不確定要哪一塊？先聊聊，我陪你一起挑。</p>
      </header>

      <ol class="svc__list">
        <li
          v-for="(s, i) in services" :id="`svc-${s.n}`" :key="s.n" v-reveal="(i % 3) * 80"
          class="svc__row" :class="{ 'is-target': focused === s.n }"
        >
          <span class="svc__n display">{{ s.n }} /</span>
          <figure class="svc__cheese">
            <span class="svc__photo tex-grain-img">
              <img :src="asset(s.img)" width="1200" height="1500" :alt="`${s.cheeseZh}起司（${s.title} 方案）`" loading="lazy" decoding="async">
            </span>
          </figure>
          <div class="svc__name">
            <h3 class="svc__t display">{{ s.title }}</h3>
            <p class="svc__cz"><span class="label">{{ s.cheese }}</span><span class="zh">{{ s.cheeseZh }} — {{ s.metaphor }}</span></p>
          </div>
          <ul class="svc__items">
            <li v-for="it in s.items" :key="it">{{ it }}</li>
          </ul>
          <div class="svc__more">
            <p class="zh">{{ s.note }}</p>
            <NuxtLink :to="{ path: '/contact', query: { service: s.n } }" class="svc__go label">Start with this <span aria-hidden="true">→</span></NuxtLink>
          </div>
        </li>
      </ol>
    </div>
  </section>
</template>

<style scoped>
.svc { }
.svc__head { display: grid; grid-template-columns: repeat(12, minmax(0, 1fr)); column-gap: var(--gutter); align-items: end; margin-bottom: 72px; }
.svc__head .sec-head__no { grid-column: 1 / -1; margin-bottom: 18px; }
.svc__head .sec-title { grid-column: 1 / span 8; }
.svc__do { display: inline-block; margin-left: 1.4em; }
.svc__note { grid-column: 10 / span 3; color: var(--c-muted); font-size: 15px; border-top: 1px solid var(--c-rule); padding-top: 12px; }

.svc--bare { padding-top: 0; }
.svc__list { border-bottom: 1px solid var(--c-rule); }
.svc__row {
  position: relative; display: grid; grid-template-columns: repeat(12, minmax(0, 1fr)); column-gap: var(--gutter);
  align-items: start; padding: 28px 0; border-top: 1px solid var(--c-rule);
  transition: background 0.3s var(--ease), padding 0.3s var(--ease);
}
.svc__n { grid-column: 1 / span 1; font-size: clamp(20px, 2vw, 32px); color: var(--c-fg); transition: color 0.2s; }
.svc__cheese { grid-column: 2 / span 2; margin: 0; }
.svc__photo { display: block; aspect-ratio: 4 / 5; }
.svc__photo img { width: 100%; height: 100%; object-fit: cover; transition: transform 0.6s var(--ease); }
.svc__row:hover .svc__photo img { transform: scale(1.05); }
.svc__name { grid-column: 4 / span 3; display: grid; gap: 14px; align-content: start; }
.svc__cz { display: grid; gap: 4px; font-size: 14px; color: var(--c-muted); border-left: 2px solid var(--c-accent); padding-left: 10px; }
.svc__cz .label { color: var(--c-accent); }
.svc__t {
  font-size: clamp(20px, 2vw, 32px); line-height: 1;
  transition: transform 0.35s var(--ease);
}
.svc__items { grid-column: 7 / span 3; display: grid; gap: 2px; font-weight: 500; padding-top: 6px; }
.svc__items li::before { content: '— '; color: var(--c-muted); }
.svc__more {
  grid-column: 10 / span 3; display: grid; gap: 14px; padding-top: 6px;
  opacity: 0; transform: translateX(-12px); transition: opacity 0.3s, transform 0.35s var(--ease);
}
.svc__more p { font-size: 15px; }
.svc__go { justify-self: start; font-weight: 600; text-decoration: none; border-bottom: 2px solid currentColor; color: var(--c-accent); }
.svc__go:hover { color: var(--c-fg); }

/* Hover：背景變色、標題位移、顯示說明 */
.svc__row::before {
  content: ''; position: absolute; left: 0; top: -1px; bottom: 0; width: 6px;
  background: var(--c-accent); transform: scaleY(0); transform-origin: top; transition: transform 0.3s var(--ease);
}
.svc__row { scroll-margin-top: calc(var(--nav-h) + 24px); }
.svc__row:hover, .svc__row:focus-within, .svc__row.is-target { padding-left: 28px; }
.svc__row:hover::before, .svc__row:focus-within::before, .svc__row.is-target::before { transform: none; }
.svc__row:hover .svc__n, .svc__row:focus-within .svc__n, .svc__row.is-target .svc__n { color: var(--c-accent); }
.svc__row:hover .svc__t, .svc__row:focus-within .svc__t, .svc__row.is-target .svc__t { transform: translateX(18px); }
.svc__row:hover .svc__more, .svc__row:focus-within .svc__more, .svc__row.is-target .svc__more { opacity: 1; transform: none; }
/* 從主視覺點進來的方案：背景閃一下 */
.svc__row.is-target { animation: svc-flash 2.6s var(--ease); }
@keyframes svc-flash { 0%, 40% { background: rgba(255, 77, 0, 0.14); } 100% { background: transparent; } }
@media (prefers-reduced-motion: reduce) { .svc__row.is-target { animation: none; background: rgba(255, 77, 0, 0.1); } }

@media (hover: none), (max-width: 900px) {
  .svc__more { opacity: 1; transform: none; }
}
@media (max-width: 900px) {
  .svc__head { grid-template-columns: 1fr; }
  .svc__head .sec-title, .svc__note { grid-column: 1; }
  .svc__note { margin-top: 24px; max-width: 28em; }
  .svc__row { grid-template-columns: 1fr; gap: 12px; }
  .svc__n, .svc__name, .svc__items, .svc__more, .svc__cheese { grid-column: 1; }
  .svc__cheese { max-width: 220px; }
  .svc__n { font-size: 20px; }
}
</style>
