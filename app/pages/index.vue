<script setup lang="ts">
import { site } from '~/data/site'

usePageSeo({
  title: 'Independent UI/UX Designer',
  description: `${site.brand} — Find your cheese. 台灣的獨立 UI/UX 設計師，用 UX 研究、資訊架構與介面設計，幫你的產品跟上改變，讓使用者找到他們想要的東西。`
})
useHead({ titleTemplate: `${site.brand} — %s` })

const tools = ['Find your cheese', 'UX Research', 'Information Architecture', 'UI Design', 'Prototyping', 'Baked in Taiwan']
const marquee2 = ['Ricotta', 'Brie', 'Gouda', 'Parmigiano', 'Cheesecake']
</script>

<template>
  <div>
    <SelectedWorks />
    <AboutBlock />
    <Marquee :items="tools" tone="orange" />
    <HeroBlock />
    <CheeseWall />
    <Marquee :items="marquee2" tone="light" :speed="28" />
    <ProcessTimeline />
    <ContactFooter hide-label />
  </div>
</template>
