<script setup lang="ts">
import { works, tags, type Tag } from '~/data/works'

usePageSeo({ title: 'Works', description: '起司地圖：每個案例都是一段幫使用者找到起司的過程，包含網站、App、UX 研究與產品優化。' })

const route = useRoute()
const router = useRouter()
const active = computed<Tag | 'All'>(() => {
  const q = String(route.query.tag || '')
  return (tags as string[]).includes(q) ? (q as Tag) : 'All'
})
const list = computed(() => (active.value === 'All' ? works : works.filter((w) => w.tags.includes(active.value as Tag))))
const count = (t: Tag | 'All') => (t === 'All' ? works.length : works.filter((w) => w.tags.includes(t)).length)
const pick = (t: Tag | 'All') => router.replace({ query: t === 'All' ? {} : { tag: t } })
</script>

<template>
  <div class="works theme-dark tex-noise">
    <PageHead :crumbs="[{ label: 'Home', to: '/' }, { label: 'Works' }]" kicker="The cheese map">
      Works<span class="accent">.</span>
      <template #aside>
        <p class="zh works__intro">每個案例都是一段找起司的過程：背景、挑戰、我的角色與設計過程。依類型篩選：</p>
      </template>
    </PageHead>

    <div class="wrap">
      <div class="works__filter" role="group" aria-label="依類型篩選作品">
        <button
          v-for="t in (['All', ...tags] as const)" :key="t"
          class="works__chip" :aria-pressed="active === t" @click="pick(t)"
        >
          {{ t }} <sup class="label">{{ count(t) }}</sup>
        </button>
      </div>

      <div v-if="list.length" class="works__grid">
        <WorkCard
          v-for="(w, i) in list" :key="w.slug" :work="w" :index="works.indexOf(w)" :eager="i < 2"
          :class="`works__item works__item--${(i % 4) + 1}`"
        />
      </div>
      <div v-else class="works__empty">
        <p class="display">No cheese here yet.</p>
        <p class="zh">這個分類的作品還在熟成中。</p>
        <NuxtLink to="/contact" class="btn">Bring your cheese →</NuxtLink>
      </div>
    </div>
    <div class="works__space" />
    <ContactFooter no="" />
  </div>
</template>

<style scoped>
.works__intro { color: var(--c-muted); font-size: 15px; }
.works__filter { display: flex; flex-wrap: wrap; gap: 0; border-top: var(--bw) solid var(--c-fg); border-bottom: var(--bw) solid var(--c-fg); margin-bottom: 72px; }
.works__chip {
  padding: 14px 20px; font-weight: 700; text-transform: uppercase; font-size: 14px;
  border-right: var(--bw) solid var(--c-fg); transition: background 0.2s;
}
.works__chip:hover { background: var(--c-surface); }
.works__chip[aria-pressed='true'] { background: var(--c-fg); color: var(--c-bg); }
.works__chip[aria-pressed='true'] sup { color: var(--c-accent); }
.works__chip:active { transform: translateY(1px); }
.works__chip sup { font-size: 10px; margin-left: 2px; }
.works__grid { display: grid; grid-template-columns: repeat(12, minmax(0, 1fr)); column-gap: var(--gutter); row-gap: 96px; align-items: start; }
.works__item--1 { grid-column: 1 / span 7; }
.works__item--2 { grid-column: 9 / span 4; margin-top: 120px; }
.works__item--3 { grid-column: 1 / span 5; }
.works__item--4 { grid-column: 7 / span 6; margin-top: 80px; }
.works__empty { display: grid; gap: 16px; justify-items: start; padding: 40px 0; }
.works__empty .display { font-size: clamp(36px, 5vw, 72px); }
.works__space { height: clamp(96px, 12vw, 180px); }
@media (max-width: 900px) {
  .works__grid { grid-template-columns: 1fr; row-gap: 64px; }
  .works__item--1, .works__item--2, .works__item--3, .works__item--4 { grid-column: 1; margin-top: 0; }
  .works__item--2 { padding-left: 14%; }
  .works__item--3 { padding-right: 14%; }
  .works__chip { flex: 1 1 auto; padding: 12px 14px; font-size: 13px; }
}
</style>
