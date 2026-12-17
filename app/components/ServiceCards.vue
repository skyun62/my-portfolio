<script setup lang="ts">
import { services, serviceTiers } from '~/data/site'
// head = false：不顯示區塊自己的標題（用在 Services 頁，標題改由 PageHead 顯示）
const props = withDefaults(defineProps<{ head?: boolean }>(), { head: true })
// 標題層級：首頁有區塊標題（h2）→ 分層 h3、卡片 h4；Services 頁沒有 → 分層 h2、卡片 h3
const tierTag = computed(() => (props.head ? 'h3' : 'h2'))
const cardTag = computed(() => (props.head ? 'h4' : 'h3'))
// 六個方案的卡片排版（內容在 app/data/site.ts 的 services），依 serviceTiers 分成三層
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

// 把卡片放進各自的層級；沒被分到任何一層的方案，放在最後一個有卡片的層級，避免漏掉
const tiers = computed(() => {
  const groups = serviceTiers.map((t) => ({ ...t, cards: cards.value.filter((c) => t.services.includes(c.n)) }))
  const placed = new Set(serviceTiers.flatMap((t) => t.services))
  const rest = cards.value.filter((c) => !placed.has(c.n))
  const last = [...groups].reverse().find((g) => g.cards.length)
  if (rest.length && last) last.cards.push(...rest)
  return groups
})
</script>

<template>
  <section class="section svc theme-dark tex-noise" :class="{ 'svc--bare': !head }" :aria-labelledby="head ? 'svc-title' : undefined" :aria-label="head ? undefined : '方案列表'">
    <div class="wrap">
      <header v-if="head" class="svc__head">
        <p class="sec-head__no label">Services</p>
        <h2 id="svc-title" class="sec-title display">Pick your<br><span class="svc__do">cheese<span class="accent">.</span></span></h2>
        <p class="svc__note zh">六種起司，對應專案的六種狀況。</p>
      </header>

      <section
        v-for="t in tiers" :key="t.key" class="tier" :class="`tier--${t.key}`"
        :aria-labelledby="`tier-${t.key}`"
      >
        <header class="tier__head">
          <p class="tier__no label">{{ t.no }} / {{ t.en }}</p>
          <component :is="tierTag" :id="`tier-${t.key}`" class="tier__t zh">
            {{ t.zh }}<span class="tier__lead">{{ t.lead }}</span>
          </component>
          <p class="tier__desc zh">{{ t.desc }}</p>
        </header>

      <ol v-if="t.cards.length" class="svc__grid">
        <li
          v-for="(s, i) in t.cards" :id="`svc-${s.n}`" :key="s.n" v-reveal="(i % 3) * 80"
          class="card" :class="{ 'is-target': focused === s.n }"
        >
          <figure class="card__media tex-grain-img">
            <img :src="asset(s.img)" width="1200" height="900" :alt="`${s.en} 方案示意圖`" loading="lazy" decoding="async">
            <span class="card__n display">{{ s.n }}</span>
          </figure>

          <div class="card__body">
            <header class="card__head">
              <component :is="cardTag" class="card__t display">{{ s.en }}</component>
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

      <!-- 沒有卡片的層級（協作服務）：用一條虛線框列出項目 -->
      <div v-else class="collab">
        <ul class="collab__items">
          <li v-for="it in t.items" :key="it" class="label">{{ it }}</li>
        </ul>
        <NuxtLink to="/contact" class="card__go label">
          聊聊你的需求 <span aria-hidden="true">→</span>
        </NuxtLink>
      </div>
      </section>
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

/* 三層分組：每層上方一條標題列 */
.tier + .tier { margin-top: clamp(56px, 7vw, 96px); }
.tier__head {
  display: grid; grid-template-columns: repeat(12, minmax(0, 1fr)); column-gap: var(--gutter); align-items: end;
  padding-top: 14px; margin-bottom: 24px; border-top: 1px solid var(--c-rule);
}
.tier__no { grid-column: 1 / -1; margin-bottom: 10px; color: var(--c-accent); }
.tier__t { grid-column: 1 / span 6; display: flex; flex-wrap: wrap; align-items: baseline; gap: 4px 14px; margin: 0; font-size: clamp(22px, 2.2vw, 32px); font-weight: 900; line-height: 1.2; }
.tier__lead { font-size: 14px; font-weight: 500; color: var(--c-muted); }
.tier__desc { grid-column: 8 / span 5; margin: 0; color: var(--c-muted); font-size: 14px; line-height: 1.7; }

/* 延伸服務：標題小一號，份量比核心服務輕 */
.tier--extend .tier__t { font-size: clamp(19px, 1.8vw, 26px); }

/* 協作服務：虛線框＝和夥伴一起做，不放照片 */
.tier--collab .tier__t { font-size: clamp(17px, 1.5vw, 22px); }
.collab {
  display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 14px 24px;
  padding: 18px 20px; border: 1.5px dashed var(--c-line-soft); border-radius: 18px;
}
.collab__items { display: flex; flex-wrap: wrap; gap: 8px; margin: 0; padding: 0; list-style: none; }
.collab__items li { padding: 6px 12px; border: 1px solid var(--c-line-soft); border-radius: 999px; font-size: 12px; }
.collab .card__go { margin-top: 0; }
.collab:hover .card__go { border-color: var(--c-accent); }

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
  .tier__head { grid-template-columns: 1fr; }
  .tier__t, .tier__desc { grid-column: 1; }
  .tier__desc { margin-top: 10px; max-width: 32em; }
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
