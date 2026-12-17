<script setup lang="ts">
// Services 頁：六種方案（內容在 app/data/site.ts 的 services），分成核心／延伸／協作三層
// 首頁主視覺的起司格子會連到這裡的 #svc-01 ~ #svc-06
// SEO：title 會套上全站模板變成「Services｜網站設計與開發 — Cloudstudio」
// description 是搜尋結果標題下方那兩行，建議 80 字內、把最重要的關鍵字放前面；方案改了記得一起改
usePageSeo({
  title: 'Services｜網站設計與開發',
  description: '台灣獨立 UI/UX 設計師的網站服務：網站健檢、需求探索、介面設計與原型，到前端開發、RWD、測試部署與上線後維運；需要後端時，與合作夥伴一起完成。'
})
</script>

<template>
  <div class="services theme-dark tex-noise">
    <PageHead :crumbs="[{ label: 'Home', to: '/' }, { label: 'Services' }]">
      Pick your<br>cheese<span class="accent">.</span>
      <template #aside>
        <p class="zh services__note"></p>
      </template>
    </PageHead>
    <ServiceCards :head="false" />
    <ContactFooter />
  </div>
</template>

<style scoped>
.services__note { color: var(--c-muted); font-size: 15px; }
</style>
