<script setup lang="ts">
// 內頁頁首：麵包屑＋巨大標題
defineProps<{ crumbs: { label: string; to?: string }[]; kicker?: string }>()
</script>

<template>
  <header class="ph wrap">
    <Breadcrumb :items="crumbs" />
    <p v-if="kicker" class="ph__kicker label">{{ kicker }}</p>
    <h1 class="ph__title display"><slot /></h1>
    <div v-if="$slots.aside" class="ph__aside"><slot name="aside" /></div>
  </header>
</template>

<style scoped>
.ph { padding-top: 36px; padding-bottom: clamp(40px, 6vw, 88px); display: grid; grid-template-columns: repeat(12, minmax(0, 1fr)); column-gap: var(--gutter); align-items: end; }
.ph > :first-child { grid-column: 1 / -1; }
.ph__kicker { grid-column: 1 / -1; margin-top: clamp(40px, 6vw, 80px); color: var(--c-muted); }
.ph__title { grid-column: 1 / span 9; font-size: clamp(44px, 7.5vw, 128px); margin-top: 12px; }
.ph__aside { grid-column: 10 / span 3; padding-bottom: 12px; }
@media (max-width: 900px) {
  .ph { grid-template-columns: 1fr; }
  .ph__title, .ph__aside { grid-column: 1; }
  .ph__aside { margin-top: 24px; }
}
</style>
