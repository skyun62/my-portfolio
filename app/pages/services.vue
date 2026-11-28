<script setup lang="ts">
// Services 頁：六種方案（內容在 app/data/site.ts 的 services）
// 首頁主視覺的起司格子會連到這裡的 #svc-01 ~ #svc-06
usePageSeo({
  title: 'Services',
  description: '六種起司，對應專案的六種狀況：UX 策略、介面設計、產品體驗、體驗健檢、設計系統與產品規劃。'
})
</script>

<template>
  <div class="services theme-dark tex-noise">
    <PageHead :crumbs="[{ label: 'Home', to: '/' }, { label: 'Services' }]" kicker="Services">
      Pick your<br>cheese<span class="accent">.</span>
      <template #aside>
        <p class="zh services__note">六種起司，對應專案的六種狀況。<br>不確定要哪一塊？先聊聊，我陪你一起挑。</p>
      </template>
    </PageHead>
    <ServiceCards :head="false" />
    <ContactFooter />
  </div>
</template>

<style scoped>
.services__note { color: var(--c-muted); font-size: 15px; }
</style>
