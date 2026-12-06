<script setup lang="ts">
import { site } from '~/data/site'

// 5. Navigation：清楚的導覽列＋目前頁面狀態
const route = useRoute()
const open = ref(false)
const links = [
  { to: '/works', label: 'Design Cases', n: '01' },
  { to: '/services', label: 'Services', n: '02' },
  { to: '/about', label: 'About', n: '03' },
  { to: '/contact', label: 'Contact', n: '04' }
]
const isActive = (to: string) => (to === '/' ? route.path === '/' : route.path.startsWith(to))

watch(() => route.fullPath, () => { open.value = false })
watch(open, (v) => { if (import.meta.client) document.documentElement.style.overflow = v ? 'hidden' : '' })
</script>

<template>
  <header class="nav theme-dark" :class="{ 'is-open': open }">
    <div class="nav__bar wrap">
      <NuxtLink to="/" class="nav__brand" data-cursor="HOME">
        <img :src="asset('/logo.svg')" class="nav__logo" width="34" height="34" alt="" aria-hidden="true">{{ site.brand }}
      </NuxtLink>

      <nav id="menu" class="nav__menu" aria-label="主要導覽">
        <ul class="nav__list">
          <li v-for="l in links" :key="l.to">
            <NuxtLink :to="l.to" class="nav__link" :class="{ 'is-active': isActive(l.to) }" :aria-current="isActive(l.to) ? 'page' : undefined">
              <span class="nav__n label">{{ l.n }}</span>{{ l.label }}
            </NuxtLink>
          </li>
        </ul>
        <p class="nav__menu-foot label">Based in {{ site.location }} — Available for freelance</p>
      </nav>

      <button class="nav__toggle label" :aria-expanded="open" aria-controls="menu" @click="open = !open">
        <span>{{ open ? 'Close' : 'Menu' }}</span>
        <span class="nav__burger" :class="{ 'is-x': open }" aria-hidden="true"><i /><i /></span>
      </button>
    </div>
  </header>
</template>

<style scoped>
.nav {
  position: fixed; inset: 0 0 auto 0; z-index: 100;
  border-bottom: var(--bw) solid var(--c-line);
}
.nav__bar { height: calc(var(--nav-h) - var(--bw)); display: flex; align-items: center; gap: 32px; }
.nav__brand {
  display: inline-flex; align-items: center; gap: 12px; margin-right: auto;
  font-family: var(--font-display); font-size: 19px; text-transform: uppercase; text-decoration: none; letter-spacing: -0.02em;
}
.nav__logo { width: 34px; height: 34px; transition: transform 0.4s var(--ease); }
.nav__brand:hover .nav__logo { transform: rotate(-8deg); }
.nav__menu { display: flex; align-items: center; gap: 28px; }
.nav__list { display: flex; gap: 4px; }
.nav__link {
  position: relative; display: inline-flex; align-items: baseline; gap: 6px;
  padding: 8px 12px; font-weight: 700; text-decoration: none; text-transform: uppercase; font-size: 14px; letter-spacing: 0.02em;
}
.nav__n { font-size: 10px; color: var(--c-muted); }
.nav__link::after {
  content: ''; position: absolute; left: 12px; right: 12px; bottom: 2px; height: var(--bw);
  background: var(--c-accent); transform: scaleX(0); transform-origin: left; transition: transform 0.3s var(--ease);
}
.nav__link:hover::after { transform: scaleX(1); }
.nav__link.is-active { background: var(--c-fg); color: var(--c-bg); }
.nav__link.is-active .nav__n { color: var(--c-accent); }
.nav__link.is-active::after { display: none; }
.nav__menu-foot { display: none; }
.nav__toggle { display: none; align-items: center; gap: 12px; font-weight: 600; min-height: 44px; }
.nav__burger { position: relative; width: 26px; height: 14px; }
.nav__burger i { position: absolute; left: 0; right: 0; height: 3px; background: var(--c-fg); transition: transform 0.3s var(--ease), top 0.3s; }
.nav__burger i:first-child { top: 0; }
.nav__burger i:last-child { top: 11px; }
.nav__burger.is-x i:first-child { top: 5px; transform: rotate(45deg); }
.nav__burger.is-x i:last-child { top: 5px; transform: rotate(-45deg); }

/* Mobile：重新設計的全螢幕選單，不是縮小版 */
@media (max-width: 860px) {
  .nav__toggle { display: inline-flex; }
  .nav__menu {
    position: fixed; inset: var(--nav-h) 0 0 0; z-index: -1;
    flex-direction: column; align-items: stretch; justify-content: space-between; gap: 32px;
    background: var(--charcoal); color: var(--warm-white); padding: 28px var(--gutter) 32px;
    transform: translateY(-102%); transition: transform 0.5s var(--ease); visibility: hidden;
  }
  .is-open .nav__menu { transform: none; visibility: visible; }
  .nav__list { flex-direction: column; gap: 0; }
  .nav__link {
    display: flex; padding: 14px 0; border-bottom: var(--bw) solid var(--c-fg);
    font-family: var(--font-display); font-size: clamp(34px, 10vw, 56px); line-height: 1; letter-spacing: -0.03em;
    border-bottom-color: rgba(243, 240, 232, 0.25);
  }
  .nav__n { font-family: var(--font-label); font-size: 12px; color: var(--gray-on-dark); align-self: flex-start; margin-top: 6px; }
  .nav__link::after { display: none; }
  .nav__link.is-active { background: none; color: var(--signal-orange); }
  .nav__link.is-active .nav__n { color: var(--signal-orange); }
  .nav__menu :focus-visible { outline-color: var(--signal-orange); }
  .nav__menu-foot { display: block; }
}
</style>
