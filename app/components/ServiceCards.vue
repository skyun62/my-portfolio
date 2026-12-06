<script setup lang="ts">
import { services } from '~/data/site'
// head = false：不顯示區塊自己的標題（用在 Services 頁，標題改由 PageHead 顯示）
withDefaults(defineProps<{ head?: boolean }>(), { head: true })
// 六個方案的卡片排版（內容在 app/data/site.ts 的 services）
// 從首頁主視覺點起司格子時，網址會帶 #svc-01 這類錨點：捲到對應卡片並短暫標示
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

// 標題寫成「01 Website Audit｜網站健檢與評估」：
// 卡片上去掉開頭的編號（編號另外顯示），再用「｜」拆成英文、中文兩行
const cards = computed(() => services.map((s) => {
  const [en, zh] = s.title.replace(/^\d+\s*/, '').split(/\s*[｜|]\s*/)
  return { ...s, en: en ?? s.title, zh: zh ?? '' }
}))
</script>

<template>
  <section class="section svc theme-dark tex-noise" :class="{ 'svc--bare': !head }" :aria-labelledby="head ? 'svc-title' : undefined" :aria-label="head ? undefined : '方案列表'">
    <div class="wrap">
      <header v-if="head" class="svc__head">
        <p class="sec-head__no label">Services</p>
        <h2 id="svc-title" class="sec-title display">Pick your<br><span class="svc__do">cheese<span class="accent">.</span></span></h2>
        <p class="svc__note zh">六種起司，對應專案的六種狀況。<br>不確定要哪一塊？先聊聊，我陪你一起挑。</p>
      </header>

      <ol class="svc__grid">
        <li
          v-for="(s, i) in cards" :id="`svc-${s.n}`" :key="s.n" v-reveal="(i % 3) * 80"
          class="card" :class="{ 'is-target': focused === s.n }"
        >
          <figure class="card__media tex-grain-img">
            <img :src="asset(s.img)" width="1200" height="900" :alt="`${s.en} 方案示意圖`" loading="lazy" decoding="async">
            <span class="card__n display">{{ s.n }}</span>
          </figure>

          <div class="card__body">
            <header class="card__head">
              <h3 class="card__t display">{{ s.en }}</h3>
              <p v-if="s.zh" class="card__zh zh">{{ s.zh }}</p>
            </header>
            <p v-if="s.cheese" class="card__desc zh">{{ s.cheese }}</p>
            <ul class="card__items">
              <li v-for="it in s.items" :key="it">{{ it }}</li>
            </ul>
            <p v-if="s.note" class="card__note zh">{{ s.note }}</p>
            <NuxtLink :to="{ path: '/contact', query: { service: s.n } }" class="card__go label">
              Start with this <span aria-hidden="true">→</span>
            </NuxtLink>
          </div>
        </li>
      </ol>
    </div>
  </section>
</template>

<style scoped>
.svc__head { display: grid; grid-template-columns: repeat(12, minmax(0, 1fr)); column-gap: var(--gutter); align-items: end; margin-bottom: 72px; }
.svc__head .sec-head__no { grid-column: 1 / -1; margin-bottom: 18px; }
.svc__head .sec-title { grid-column: 1 / span 8; }
.svc__do { display: inline-block; margin-left: 1.4em; }
.svc__note { grid-column: 10 / span 3; color: var(--c-muted); font-size: 15px; border-top: 1px solid var(--c-rule); padding-top: 12px; }
.svc--bare { padding-top: 0; }

/* 卡片格線：電腦 3 欄、平板 2 欄、手機 1 欄 */
.svc__grid { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: clamp(14px, 1.6vw, 22px); list-style: none; margin: 0; padding: 0; }

.card {
  position: relative; display: flex; flex-direction: column; min-width: 0;
  background: var(--c-surface); border: 1px solid var(--c-line-soft); border-radius: 18px; overflow: hidden;
  scroll-margin-top: calc(var(--nav-h) + 24px);
  transition: transform 0.35s var(--ease), border-color 0.3s;
}
.card:hover, .card:focus-within, .card.is-target {
  transform: translateY(-4px); border-color: var(--c-accent);
  /* 陰影：想加回來可以寫 box-shadow: 4px 4px 0 var(--c-accent); */
}

.card__media { position: relative; margin: 0; aspect-ratio: 16 / 9; overflow: hidden; background: #2a2a2a; }
.card__media img { width: 100%; height: 100%; object-fit: cover; transition: transform 0.6s var(--ease); }
.card:hover .card__media img, .card:focus-within .card__media img { transform: scale(1.06); }
.card__n {
  position: absolute; left: 10px; top: 10px; z-index: 1;
  display: grid; place-items: center; min-width: 38px; height: 38px; padding: 0 9px; border-radius: 999px;
  background: var(--c-bg); color: var(--c-fg); font-size: 14px; line-height: 1;
  transition: background 0.25s, color 0.25s;
}
.card:hover .card__n, .card:focus-within .card__n, .card.is-target .card__n { background: var(--c-accent); color: var(--c-on-accent); }

.card__body { flex: 1; display: flex; flex-direction: column; gap: 10px; padding: 16px 18px 18px; }
.card__head { display: grid; gap: 4px; }
.card__t { font-size: clamp(17px, 1.3vw, 20px); line-height: 1.15; }
.card__zh { color: var(--c-accent); font-weight: 700; font-size: 13px; }
.card__desc { color: var(--c-muted); font-size: 13px; line-height: 1.6; }
.card__items { display: grid; gap: 4px; padding: 10px 0 0; margin: 0; list-style: none; border-top: 1px solid var(--c-line-soft); font-size: 13px; font-weight: 500; }
.card__items li { position: relative; padding-left: 15px; }
.card__items li::before { content: ''; position: absolute; left: 0; top: 0.62em; width: 6px; height: 6px; border-radius: 1px; background: var(--c-accent); transform: rotate(45deg); }
.card__note { color: var(--c-muted); font-size: 13px; }
.card__go {
  margin-top: auto; align-self: flex-start;
  display: inline-flex; align-items: center; gap: 6px; padding: 7px 14px; border-radius: 999px; font-size: 11px;
  border: 1.5px solid var(--c-line-soft); color: var(--c-fg); font-weight: 600; text-decoration: none;
  transition: background 0.2s, color 0.2s, border-color 0.2s;
}
.card__go:hover, .card:hover .card__go { background: var(--c-accent); border-color: var(--c-accent); color: var(--c-on-accent); }

/* 從主視覺點進來的方案：卡片閃一下 */
.card.is-target { animation: svc-flash 2.6s var(--ease); }
@keyframes svc-flash { 0%, 40% { background: rgba(255, 77, 0, 0.16); } 100% { background: var(--c-surface); } }

@media (max-width: 1100px) { .svc__grid { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
@media (max-width: 900px) {
  .svc__head { grid-template-columns: 1fr; margin-bottom: 40px; }
  .svc__head .sec-title, .svc__note { grid-column: 1; }
  .svc__note { margin-top: 24px; max-width: 28em; }
}
@media (max-width: 640px) {
  .svc__grid { grid-template-columns: 1fr; }
  .card__media { aspect-ratio: 2 / 1; }
}
@media (prefers-reduced-motion: reduce) {
  .card, .card__media img { transition: none; }
  .card:hover, .card:focus-within, .card.is-target { transform: none; }
  .card.is-target { animation: none; }
}
</style>
