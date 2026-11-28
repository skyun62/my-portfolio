<script setup lang="ts">
import { site } from '~/data/site'

const props = defineProps<{ items: { label: string; to?: string }[] }>()

// 結構化資料：讓搜尋引擎看懂麵包屑
useHead(() => ({
  script: [{
    type: 'application/ld+json',
    key: 'breadcrumb',
    innerHTML: JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: props.items.map((it, i) => ({
        '@type': 'ListItem', position: i + 1, name: it.label, ...(it.to ? { item: site.url + it.to } : {})
      }))
    })
  }]
}))
</script>

<template>
  <nav class="crumb label" aria-label="Breadcrumb">
    <ol>
      <li v-for="(it, i) in items" :key="i">
        <NuxtLink v-if="it.to" :to="it.to">{{ it.label }}</NuxtLink>
        <span v-else aria-current="page">{{ it.label }}</span>
        <span v-if="i < items.length - 1" class="crumb__sep" aria-hidden="true">/</span>
      </li>
    </ol>
  </nav>
</template>

<style scoped>
.crumb ol { display: flex; flex-wrap: wrap; gap: 10px; }
.crumb li { display: inline-flex; gap: 10px; align-items: center; }
.crumb a { text-decoration: none; border-bottom: 2px solid var(--c-fg); }
.crumb a:hover { color: var(--c-accent); border-color: var(--c-accent); }
.crumb [aria-current] { color: var(--c-fg); border-bottom: 2px solid var(--c-accent); }
.crumb__sep { color: var(--c-muted); }
</style>
