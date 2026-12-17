<script setup lang="ts">
import type { Work } from '~/data/works'

defineProps<{ work: Work; index: number; eager?: boolean }>()
</script>

<template>
  <article class="wk">
    <NuxtLink :to="`/works/${work.slug}`" class="wk__link" data-cursor="VIEW">
      <div class="wk__media tex-grain-img" :style="{ aspectRatio: `${work.cover.w} / ${work.cover.h}` }">
        <img
          :src="asset(work.cover.src)" :width="work.cover.w" :height="work.cover.h" :alt="work.cover.alt"
          :loading="eager ? 'eager' : 'lazy'" decoding="async"
        >
        <span class="wk__view label" aria-hidden="true">View project →</span>
        <span v-if="work.tags.length" class="wk__ph ph-badge">{{ work.tags.join(' / ') }}</span>
      </div>
      <div class="wk__meta">
        <span class="wk__no label">{{ String(index + 1).padStart(2, '0') }}</span>
        <h3 class="wk__title display">{{ work.title }}</h3>
        <dl class="wk__dl">
          <div><dt class="sr-only">年份</dt><dd>{{ work.year }}</dd></div>
          <div><dt class="sr-only">類型</dt><dd>{{ work.type }}</dd></div>
          <div><dt class="sr-only">負責範圍</dt><dd>{{ work.role.join(' / ') }}</dd></div>
        </dl>
      </div>
    </NuxtLink>
  </article>
</template>

<style scoped>
.wk__link { display: grid; gap: 14px; text-decoration: none; }
.wk__media { position: relative; overflow: hidden; background: var(--c-surface); }
.wk__media::before { content: ''; position: absolute; left: 0; top: 0; height: 4px; width: 100%; background: var(--c-accent); transform: scaleX(0); transform-origin: left; transition: transform 0.45s var(--ease); z-index: 2; }
.wk__link:hover .wk__media::before, .wk__link:focus-visible .wk__media::before { transform: none; }
.wk__media img { width: 100%; height: 100%; object-fit: cover; transition: transform 0.7s var(--ease); }
.wk__view {
  position: absolute; left: 0; bottom: 0; background: var(--c-accent); color: var(--c-on-accent); font-weight: 600;
  padding: 10px 14px; transform: translateY(100%); transition: transform 0.35s var(--ease);
}
.wk__ph { position: absolute; top: 10px; left: 10px; }
.wk__link:hover .wk__media img, .wk__link:focus-visible .wk__media img { transform: scale(1.05); }
.wk__link:hover .wk__view, .wk__link:focus-visible .wk__view { transform: none; }
.wk__meta { display: grid; grid-template-columns: auto 1fr; column-gap: 14px; row-gap: 4px; align-items: baseline; }
.wk__no { color: var(--c-accent); font-weight: 600; }
.wk__link:active .wk__media { transform: translateY(2px); }
.wk__title { font-size: clamp(18px, 1.5vw, 24px); transition: color 0.2s; }
.wk__link:hover .wk__title { color: var(--c-accent); }
.wk__dl { grid-column: 2; display: flex; flex-wrap: wrap; gap: 4px 14px; font-size: 14px; color: var(--c-muted); }
.wk__dl div:nth-child(2) dd::before { content: '/ '; margin-right: 2px; }
.wk__dl div:nth-child(3) { flex-basis: 100%; }
@media (hover: none) { .wk__view { display: none; } }
</style>
