<script setup lang="ts">
import { site, igUrl, mailto } from '~/data/site'

// 7. Back to Top
function toTop() {
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' })
  document.querySelector<HTMLElement>('.nav__brand')?.focus({ preventScroll: true })
}
</script>

<template>
  <footer class="foot theme-dark tex-noise">
    <div class="wrap">
      <div class="foot__top">
        <p class="foot__brand display tex-print">{{ site.brand }}</p>
        <button class="foot__totop label" data-cursor="UP" @click="toTop">Back to top <span aria-hidden="true">↑</span></button>
      </div>
      <div class="foot__grid">
        <div>
          <p class="label foot__k">Email</p>
          <a :href="mailto('Hello')" class="foot__v">{{ site.email }}</a>
        </div>
        <div>
          <p class="label foot__k">Instagram</p>
          <a :href="igUrl" target="_blank" rel="noopener noreferrer" class="foot__v">@{{ site.instagram }} ↗</a>
        </div>
        <div>
          <p class="label foot__k">Location</p>
          <p class="foot__v">{{ site.location }}.</p>
        </div>
        <div>
          <p class="label foot__k">Pages</p>
          <p class="foot__pages">
            <NuxtLink to="/works">Design Cases</NuxtLink>
            <NuxtLink to="/services">Services</NuxtLink>
            <NuxtLink to="/about">About</NuxtLink>
            <NuxtLink to="/contact">Contact</NuxtLink>
          </p>
        </div>
      </div>
      <div class="foot__bottom label">
        <span>© {{ site.year }} {{ site.brand }}. All rights reserved.</span>
        <span>Find your cheese — Baked by hand in Taiwan.</span>
      </div>
    </div>
  </footer>
</template>

<style scoped>
.foot { padding: 56px 0 28px; }
.foot__top { display: flex; justify-content: space-between; align-items: flex-end; gap: 24px; border-bottom: 1px solid var(--c-line-soft); padding-bottom: 28px; }
.foot__brand { font-size: clamp(30px, 4.6vw, 72px); }
.foot__totop {
  flex: none; border: var(--bw) solid var(--c-line); padding: 12px 16px; font-weight: 600;
  transition: background 0.2s, color 0.2s, border-color 0.2s;
}
.foot__totop:hover { background: var(--c-accent); border-color: var(--c-accent); color: var(--c-on-accent); }
.foot__grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 24px; padding: 32px 0 56px; }
.foot__k { color: var(--c-muted); margin-bottom: 8px; }
.foot__v { font-weight: 600; text-decoration: none; word-break: break-all; }
a.foot__v:hover { color: var(--c-accent); }
.foot__pages { display: flex; flex-direction: column; gap: 4px; }
.foot__pages a { text-decoration: none; font-weight: 600; }
.foot__pages a:hover { color: var(--c-accent); }
.foot__bottom { display: flex; justify-content: space-between; flex-wrap: wrap; gap: 12px; color: var(--c-muted); font-size: 11px; }
@media (max-width: 760px) {
  .foot__grid { grid-template-columns: 1fr 1fr; }
  .foot__top { flex-direction: column; align-items: flex-start; }
}
@media (max-width: 480px) {
  .foot__grid { grid-template-columns: 1fr; }
}
</style>
