<script setup lang="ts">
import { site } from '~/data/site'

// 全站分頁標題模板：「頁面名稱 — 品牌名」（取代 nuxt.config 裡的 YOUR NAME 預設值）
useHead({ titleTemplate: `%s — ${site.brand}` })

useHead({
  script: [{
    type: 'application/ld+json',
    innerHTML: JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'Person',
      name: site.brand,
      jobTitle: site.role,
      address: { '@type': 'PostalAddress', addressCountry: 'TW' },
      email: `mailto:${site.email}`,
      url: site.url,
      sameAs: [`https://www.instagram.com/${site.instagram}/`]
    })
  }]
})
</script>

<template>
  <div class="site">
    <a href="#main" class="skip label">Skip to content</a>
    <SiteNav />
    <main id="main">
      <NuxtPage />
    </main>
    <SiteFooter />
    <!-- 右下角懸浮旋轉起司（只在 Home / Works / About 出現）：app/components/FloatingBadge.vue -->
    <FloatingBadge />
    <CustomCursor />
  </div>
</template>

<style>
#main { padding-top: var(--nav-h); min-height: 100vh; }
.skip {
  position: fixed; left: 12px; top: -80px; z-index: 300;
  background: var(--c-fg); color: var(--c-bg); padding: 12px 16px; text-decoration: none;
}
.skip:focus { top: 12px; }
</style>
