<script setup lang="ts">
// 找不到頁面：對搜尋引擎回傳 404，對訪客呈現「新土地」探索頁
if (import.meta.server) {
  const event = useRequestEvent()
  if (event) setResponseStatus(event, 404)
}
usePageSeo({ title: 'Uncharted', description: '這一頁還沒被畫進地圖。' })
useHead({ meta: [{ name: 'robots', content: 'noindex' }] })
</script>

<template>
  <ExploreRoom />
</template>
