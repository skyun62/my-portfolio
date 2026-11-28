<script setup lang="ts">
import { site, skills } from '~/data/site'

usePageSeo({
  title: 'About',
  description: `關於 ${site.brand}：做過 PM、選擇 UX 的獨立 UI/UX 設計師。起司會移動，我幫你的產品跟上它。`
})

const beliefs = [
  { n: '01', t: 'Notice the move.', d: '起司不會一直待在原地，所以越早察覺需求的變化，越不用大改。' },
  { n: '02', t: 'Follow the path.', d: '在迷宮裡，用研究和原型一步步找路，就算慢一點，也沒關係。' },
  { n: '03', t: 'Enjoy the new cheese.', d: '改變不可怕，新的起司如果更好？' }
]
const toolkit = [
  { k: 'Research', v: ['使用者訪談', '可用性測試', 'UIUX設計'] },
  { k: 'Design', v: ['Figma', '資訊架構', 'User Flow', '設計系統'] },
  { k: 'Build', v: ['HTML', 'CSS', 'JavaScript', 'collaborate with engineers'] }
]
</script>

<template>
  <div class="about theme-light">
    <PageHead :crumbs="[{ label: 'Home', to: '/' }, { label: 'About' }]" kicker="About the baker">
      The human<br><span class="about__behind">behind<span class="accent">.</span></span>
    </PageHead>

    <section class="wrap about__story">
      <figure class="about__photo">
        <div class="tex-grain-img"><img :src="asset('/portrait.svg')" width="800" height="1000" alt="設計師照片（請替換）" fetchpriority="high"></div>
        <figcaption class="label">Replace with your photo — 自然光、看得到臉就好</figcaption>
      </figure>
      <div class="about__text">
        <p class="about__pos">
          <strong>{{ site.role }}.</strong>
        </p>
        <div class="zh about__zh">
          <p>HI，我是天雲，是一個長期主義者，相信好的設計不應該只停留在完成與交付。就像複利，真正有價值的事物，往往不是在某個瞬間創造巨大成果，而是在每一次累積中，延續影響力。</p>
          <p>在政府標案公司開發近三年的系統建置與功能擴充，看過許多功能順利交付，卻不一定真正回應使用者需求的專案。</p>
          <p>很多時候，客戶與真正的使用者，不一定同一群人。</p>
          
        </div>
        <ul class="about__facts">
          <li><span class="display">PM</span><span class="label">Background</span></li>
          <li><span class="display">UX</span><span class="label">Focus</span></li>
          <li><span class="display">TW</span><span class="label">Based in {{ site.location }}</span></li>
        </ul>
      </div>
    </section>

    <Marquee :items="skills" tone="dark" :speed="34" />

    <section class="section about__believe" aria-labelledby="believe-title"><div class="wrap">
      <p class="sec-head__no label">What I believe</p>
      <h2 id="believe-title" class="sr-only">設計理念</h2>
      <ol>
        <li v-for="b in beliefs" :key="b.n" v-reveal class="about__b">
          <span class="about__bn label">{{ b.n }}</span>
          <p class="about__bt display">{{ b.t }}</p>
          <p class="about__bd zh">{{ b.d }}</p>
        </li>
      </ol>
    </div></section>

    <section class="wrap about__kit" aria-labelledby="kit-title">
      <h2 id="kit-title" class="display about__kit-title">Toolkit<span class="accent">.</span></h2>
      <div class="about__kit-grid">
        <div v-for="g in toolkit" :key="g.k" v-reveal class="about__kit-col">
          <p class="label">{{ g.k }}</p>
          <ul><li v-for="v in g.v" :key="v">{{ v }}</li></ul>
        </div>
      </div>
    </section>

    <div class="about__space" />
    <ContactFooter no="" />
  </div>
</template>

<style scoped>
.about__behind { padding-left: 1.3em; display: inline-block; }
.about__story { display: grid; grid-template-columns: repeat(12, minmax(0, 1fr)); column-gap: var(--gutter); padding-bottom: clamp(80px, 10vw, 140px); }
.about__photo { grid-column: 1 / span 5; }
.about__photo img { width: 100%; }
.about__photo figcaption { margin-top: 8px; color: var(--c-muted); font-size: 10px; text-transform: none; }
.about__text { grid-column: 7 / span 6; display: grid; gap: 32px; align-content: start; }
.about__pos { font-size: clamp(20px, 1.8vw, 28px); line-height: 1.3; }
.about__pos strong { font-family: var(--font-display); font-weight: 400; text-transform: uppercase; }
.about__zh { display: grid; gap: 16px; font-size: 17px; max-width: 34em; }
.about__facts { display: grid; grid-template-columns: repeat(3, 1fr); border-top: var(--bw) solid var(--c-fg); }
.about__facts li { padding: 16px 12px 0 0; display: grid; gap: 4px; }
.about__facts li + li { border-left: 1px solid var(--c-fg); padding-left: 12px; }
.about__facts .display { font-size: clamp(28px, 2.8vw, 44px); }
.about__facts li:first-child .display { color: var(--c-accent); }
.about__facts .label { color: var(--c-muted); font-size: 10px; }

.about__believe ol { border-top: var(--bw) solid var(--c-fg); margin-top: 28px; }
.about__b { display: grid; grid-template-columns: 1fr 7fr 4fr; gap: var(--gutter); padding: 28px 0; border-bottom: var(--bw) solid var(--c-fg); align-items: baseline; }
.about__bn { color: var(--c-accent); font-weight: 600; }
.about__bt { font-size: clamp(24px, 3vw, 48px); }
.about__bd { color: var(--c-muted); }

.about__kit { display: grid; grid-template-columns: repeat(12, minmax(0, 1fr)); column-gap: var(--gutter); }
.about__kit-title { grid-column: 1 / span 4; font-size: clamp(36px, 4vw, 64px); }
.about__kit-grid { grid-column: 6 / span 7; display: grid; grid-template-columns: repeat(3, 1fr); gap: var(--gutter); }
.about__kit-col { border-top: var(--bw) solid var(--c-fg); padding-top: 12px; display: grid; gap: 10px; align-content: start; }
.about__kit-col .label { color: var(--c-accent); font-weight: 600; }
.about__kit-col li { font-weight: 600; }
.about__space { height: clamp(96px, 12vw, 180px); }

@media (max-width: 900px) {
  .about__story, .about__kit { grid-template-columns: 1fr; }
  .about__photo, .about__text, .about__kit-title, .about__kit-grid { grid-column: 1; }
  .about__photo { max-width: 300px; margin-bottom: 40px; }
  .about__b { grid-template-columns: 1fr; gap: 8px; }
  .about__kit-grid { grid-template-columns: 1fr 1fr; margin-top: 24px; }
  .about__behind { padding-left: 0; }
}
</style>
