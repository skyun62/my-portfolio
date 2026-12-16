<script setup lang="ts">
import { works, getWork } from '~/data/works'

const route = useRoute()
const work = computed(() => getWork(String(route.params.slug)))

if (!work.value) {
  if (import.meta.server) {
    const ev = useRequestEvent()
    if (ev) setResponseStatus(ev, 404)
  }
}

const idx = computed(() => (work.value ? works.indexOf(work.value) : 0))
const prev = computed(() => works[(idx.value - 1 + works.length) % works.length]!)
const next = computed(() => works[(idx.value + 1) % works.length]!)

if (work.value) {
  usePageSeo({ title: `${work.value.title} — Case Study`, description: `${work.value.type}｜${work.value.role.join('、')}。`, image: work.value.cover.src })
} else {
  usePageSeo({ title: 'Uncharted', description: '這一頁還沒被畫進地圖。' })
}

// detail 檔名是 .mp4 / .webm / .mov 時，改用影片播放
const isVideo = (src: string) => /\.(mp4|webm|mov)$/i.test(src)

const chapters = [
  ['01', 'Overview'], ['02', 'Background & Challenges'],
  ['03', 'Design Process'], ['04', 'Final Interface']
]
</script>

<template>
  <ExploreRoom v-if="!work" />
  <article v-else class="cs theme-light">
    <!-- Project Hero -->
    <PageHead :crumbs="[{ label: 'Home', to: '/' }, { label: 'Design Cases', to: '/works' }, { label: work.title }]">
      {{ work.title }}<span class="accent">.</span>
      <template #aside>
      </template>
    </PageHead>

    <div class="wrap">
      <dl class="cs__meta">
        <div><dt class="label">Year</dt><dd>{{ work.year }}</dd></div>
        <div><dt class="label">Type</dt><dd>{{ work.type }}</dd></div>
        <div><dt class="label">Duration</dt><dd :class="{ 'ph-text': work.placeholder }">{{ work.duration }}</dd></div>
        <div v-if="work.link?.url" class="cs__meta-link">
          <a :href="work.link.url" target="_blank" rel="noopener" class="cs__link label" data-cursor="OPEN">{{ work.link.label || 'Visit' }} ↗</a>
        </div>
      </dl>
    </div>

    <figure class="cs__cover tex-grain-img">
      <img :src="asset(work.cover.src)" :width="work.cover.w" :height="work.cover.h" :alt="work.cover.alt" fetchpriority="high" decoding="async">
    </figure>

    <div class="wrap cs__body">
      <nav class="cs__toc" aria-label="本頁章節">
        <p class="label">Contents</p>
        <ol>
          <li v-for="[n, t] in chapters" :key="n"><a :href="`#c${n}`" class="label">{{ n }} {{ t }}</a></li>
        </ol>
      </nav>

      <div class="cs__main">
        <!-- 介面細節（圖片或影片） -->
        <figure v-reveal class="cs__fig cs__detail">
          <span class="cs__img tex-grain-img">
            <video v-if="isVideo(work.detail.src)" :src="asset(work.detail.src)" :width="work.detail.w" :height="work.detail.h" :aria-label="work.detail.alt" autoplay muted loop playsinline preload="metadata" />
            <img v-else :src="asset(work.detail.src)" :width="work.detail.w" :height="work.detail.h" :alt="work.detail.alt" loading="lazy" decoding="async">
          </span>
          <figcaption v-if="work.detail.caption" class="label">{{ work.detail.caption }}</figcaption>
        </figure>

        <!-- 01. Overview -->
        <section id="c01" class="cs__sec">
          <h2 class="cs__h display"><span class="label"></span>Overview</h2>
          <p class="cs__lead" :class="{ 'ph-text': work.placeholder }">{{ work.summary }}</p>
          <p :class="{ 'ph-text': work.placeholder }">{{ work.overview }}</p>
        </section>

        <!-- 02. Background & Challenges -->
        <section id="c02" class="cs__sec">
          <h2 class="cs__h display"><span class="label"></span>Background &amp; Challenges</h2>
          <p :class="{ 'ph-text': work.placeholder }">{{ work.background }}</p>
          <ol class="cs__challenges">
            <li v-for="(c, i) in work.challenges" :key="i" v-reveal="i * 80">
              <span class="cs__cn display">{{ String(i + 1).padStart(2, '0') }}</span>
              <p :class="{ 'ph-text': work.placeholder }">{{ c }}</p>
            </li>
          </ol>
        </section>

        <!-- 03. Design Process -->
        <section id="c03" class="cs__sec">
          <h2 class="cs__h display"><span class="label"></span>Design Process</h2>
          <div v-for="(p, i) in work.process" :key="p.step" class="cs__step" :class="{ 'cs__step--flip': i % 2 }">
            <div class="cs__step-text">
              <p class="label cs__step-k">{{ String(i + 1).padStart(2, '0') }} / {{ p.step }}</p>
              <h3 class="cs__step-t" :class="{ 'ph-text': work.placeholder }">{{ p.title }}</h3>
              <p :class="{ 'ph-text': work.placeholder }">{{ p.text }}</p>
            </div>
            <figure v-reveal class="cs__fig">
              <span class="cs__img tex-grain-img">
                <video v-if="isVideo(p.image.src)" :src="asset(p.image.src)" :width="p.image.w" :height="p.image.h" :aria-label="p.image.alt" autoplay muted loop playsinline preload="metadata" />
                <img v-else :src="asset(p.image.src)" :width="p.image.w" :height="p.image.h" :alt="p.image.alt" loading="lazy" decoding="async">
              </span>
              <figcaption v-if="p.image.caption" class="label">{{ p.image.caption }}</figcaption>
            </figure>
          </div>
        </section>

        <!-- 04. Final Interface -->
        <section id="c04" class="cs__sec">
          <h2 class="cs__h display"><span class="label"></span>Final Interface</h2>
          <p :class="{ 'ph-text': work.placeholder }">{{ work.final.text }}</p>
        </section>
      </div>
    </div>

    <div class="wrap cs__wide">
      <CompareSlider :before="work.final.wire" :after="work.final.ui" />
    </div>

    <!-- 圖片來源與授權（works.ts 有填 credits 才顯示） -->
    <section v-if="work.credits" id="credits" class="wrap cs__credits" aria-labelledby="credits-h">
      <h2 id="credits-h" class="cs__credits-h">圖片來源與授權</h2>
      <p v-if="work.credits.original">改版前畫面出處：<a :href="work.credits.original.url" target="_blank" rel="noopener">{{ work.credits.original.label }}</a></p>
      <p v-for="(n, i) in work.credits.notes" :key="i">{{ n }}</p>
      <ul>
        <li v-for="c in work.credits.photos" :key="c.source">
          <a :href="c.source" target="_blank" rel="noopener">{{ c.subject }}</a>，{{ c.author }}，<a :href="c.licenseUrl" target="_blank" rel="noopener license">{{ c.license }}</a>
        </li>
      </ul>
    </section>

    <!-- Previous / Next -->
    <nav class="wrap cs__pager" aria-label="上一個與下一個專案">
      <NuxtLink :to="`/works/${prev.slug}`" class="cs__pg" data-cursor="PREV">
        <span class="label">← Previous project</span>
        <span class="cs__pg-t display">{{ prev.title }}</span>
      </NuxtLink>
      <NuxtLink :to="`/works/${next.slug}`" class="cs__pg cs__pg--next" data-cursor="NEXT">
        <span class="label">Next project →</span>
        <span class="cs__pg-t display">{{ next.title }}</span>
      </NuxtLink>
    </nav>

    <ContactFooter no="" />
  </article>
</template>

<style scoped>
.cs__meta { display: grid; grid-template-columns: repeat(3, 1fr) auto; border-top: var(--bw) solid var(--c-fg); }
.cs__meta > div { padding: 16px 16px 20px 0; }
.cs__meta > div + div { border-left: 1px solid var(--c-fg); padding-left: 16px; }
.cs__meta dt { color: var(--c-muted); font-size: 11px; margin-bottom: 4px; }
.cs__meta dd { font-weight: 700; }
.cs__meta-link { display: flex; align-items: center; justify-content: flex-end; }
.cs__link { display: inline-flex; align-items: center; gap: 6px; padding: 10px 18px; border: var(--bw) solid var(--c-fg); text-decoration: none; white-space: nowrap; transition: background 0.2s, color 0.2s; }
.cs__link:hover { background: var(--c-hover-bg); color: var(--c-hover-fg); }
.cs__cover { border-top: var(--bw) solid var(--c-line); border-bottom: var(--bw) solid var(--c-line); background: var(--c-surface); }
.cs__cover img { width: 100%; max-height: 82vh; object-fit: cover; }

.cs__body { display: grid; grid-template-columns: repeat(12, minmax(0, 1fr)); column-gap: var(--gutter); }
.cs__toc { grid-column: 1 / span 3; position: sticky; top: calc(var(--nav-h) + 24px); align-self: start; padding-top: 88px; }
.cs__toc > .label { color: var(--c-muted); margin-bottom: 10px; }
.cs__toc ol { display: grid; gap: 6px; border-left: var(--bw) solid var(--c-fg); padding-left: 14px; }
.cs__toc a { text-decoration: none; text-transform: none; }
.cs__toc a:hover { color: var(--c-accent); }
.cs__main { grid-column: 4 / span 8; display: grid; }
.cs__sec { padding-top: 88px; display: grid; gap: 20px; scroll-margin-top: calc(var(--nav-h) + 16px); font-size: 18px; }
.cs__h { display: flex; align-items: baseline; gap: 16px; font-size: clamp(26px, 2.8vw, 44px); border-bottom: var(--bw) solid var(--c-fg); padding-bottom: 14px; }
.cs__h .label { color: var(--c-accent); font-size: 14px; font-family: var(--font-label); }
/* 讓 works.ts 文字裡的 \n 顯示成換行 */
.cs__sec p { white-space: pre-line; }
.cs__lead { font-size: clamp(19px, 1.6vw, 24px); font-weight: 600; line-height: 1.35; }
.cs__challenges { display: grid; gap: 0; border-top: 1px solid var(--c-fg); }
.cs__challenges li { display: grid; grid-template-columns: 80px 1fr; gap: 16px; padding: 18px 0; border-bottom: 1px solid var(--c-fg); }
.cs__cn { font-size: 40px; color: var(--c-accent); line-height: 1; }
.cs__step { display: grid; gap: 20px; margin-top: 24px; }
.cs__step-k { color: var(--c-accent); font-weight: 600; }
.cs__step-t { font-size: 24px; font-weight: 800; }
.cs__img { display: block; }
.cs__fig img, .cs__fig video { display: block; width: 100%; height: auto; border: var(--bw) solid var(--c-fg); }
.cs__fig figcaption { margin-top: 8px; color: var(--c-muted); font-size: 11px; text-transform: none; }
.cs__wide { display: grid; gap: 48px; padding-top: 56px; }
.cs__detail { padding-top: 88px; }
.cs__two { display: grid; grid-template-columns: 1fr 1fr; gap: var(--gutter); }

.cs__credits { display: grid; gap: 10px; padding-top: 56px; font-size: 13px; line-height: 1.7; color: var(--c-muted); }
.cs__credits-h { font-size: 16px; font-weight: 700; color: var(--c-fg); }
.cs__credits ul { display: grid; grid-template-columns: repeat(auto-fill, minmax(300px, 1fr)); gap: 4px 24px; margin-top: 6px; }
.cs__credits a { text-decoration: underline; text-underline-offset: 3px; }
.cs__credits a:hover { color: var(--c-fg); }

.cs__pager { display: grid; grid-template-columns: 1fr 1fr; margin-top: clamp(96px, 12vw, 180px); margin-bottom: clamp(96px, 12vw, 180px); border-top: var(--bw) solid var(--c-fg); border-bottom: var(--bw) solid var(--c-fg); }
.cs__pg { display: grid; gap: 10px; padding: 28px 24px 28px 0; text-decoration: none; transition: background 0.2s; }
.cs__pg--next { text-align: right; border-left: var(--bw) solid var(--c-fg); padding: 28px 0 28px 24px; }
.cs__pg:hover { background: var(--c-hover-bg); color: var(--c-hover-fg); }
.cs__pg:hover .label { color: var(--c-accent); }
.cs__pg-t { font-size: clamp(22px, 2.4vw, 36px); }

@media (max-width: 900px) {
  .cs__meta { grid-template-columns: 1fr 1fr; }
  .cs__meta > div:nth-child(3) { border-left: 0; padding-left: 0; }
  .cs__meta > div:nth-child(n + 3) { border-top: 1px solid var(--c-fg); }
  .cs__meta-link { justify-content: flex-start; }
  .cs__body { grid-template-columns: 1fr; }
  .cs__toc { display: none; }
  .cs__main { grid-column: 1; }
  .cs__two { grid-template-columns: 1fr; }
  .cs__pager { grid-template-columns: 1fr; }
  .cs__pg--next { border-left: 0; border-top: var(--bw) solid var(--c-fg); padding-left: 0; }
  .cs__challenges li { grid-template-columns: 52px 1fr; }
  .cs__cn { font-size: 28px; }
}
</style>
