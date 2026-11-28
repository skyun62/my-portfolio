<script setup lang="ts">
// ─────────────────────────────────────────────
// 起司概念：設計就像起司，從新鮮到熟成，每一步都需要時間
// 換照片：把照片放到 public/process/，改下面的 img 路徑（建議直式 4:5，例如 1200×1500）
// 起司名稱和比喻（cheese / cheeseZh / metaphor）都可以自由改
// ─────────────────────────────────────────────
const steps = [
  {
    n: '01', t: 'Discover', d: '了解需求、目標與問題。', note: '訪談 / 現況分析 / 需求整理',
    cheese: 'Ricotta', cheeseZh: '瑞可塔・新鮮起司', metaphor: '最新鮮的原料。先把你的想法、需求和問題原汁原味地收集起來。',
    img: '/process/p1.png'
  },
  {
    n: '02', t: 'Define', d: '整理資訊、建立架構與設計方向。', note: 'Sitemap / User Flow / 方向提案',
    cheese: 'Brie', cheeseZh: '布里・軟質起司', metaphor: '外皮開始成形。零散的資訊有了結構，方向漸漸清楚。',
    img: '/process/p2.png'
  },
  {
    n: '03', t: 'Design', d: '進行 Wireframe、UI Design 與 Prototype。', note: '線框 / 介面 / 可互動原型',
    cheese: 'Gouda', cheeseZh: '高達・半硬質起司', metaphor: '形狀與風味定型。線框、介面與原型一層層做出來。',
    img: '/process/p3.png'
  },
  {
    n: '04', t: 'Deliver', d: '交付設計成果、整理規範與協助開發銜接。', note: '設計檔 / 元件規範 / 開發對接',
    cheese: 'Parmigiano', cheeseZh: '帕瑪森・熟成起司', metaphor: '熟成完成，烤成蛋糕上桌。交付完整的設計與規範，陪你走到上線。',
    img: '/process/p4.png',
    fog: true // 霧化效果：不要的話刪掉這行，或改成 false
  }
]
</script>

<template>
  <section class="section proc theme-dark tex-noise" aria-labelledby="proc-title">
    <div class="wrap">
      <header class="proc__head">
        <p class="sec-head__no label">Working Process</p>
        <h2 id="proc-title" class="sec-title display">From cheese<br>to <span class="proc__outline">cheese</span>cake<span class="accent">.</span></h2>
        <p class="proc__lead zh">好的設計跟起司一樣，需要時間熟成。<br>四種起司一步步加進去，最後烤成一塊完整的蛋糕——那就是你的產品。</p>
      </header>

      <ol class="proc__steps">
        <li v-for="(s, i) in steps" :key="s.n" v-reveal="i * 90" class="proc__step" :style="{ '--i': i }">
          <figure class="proc__cheese">
            <span class="proc__photo tex-grain-img" :class="{ 'proc__photo--fog': 'fog' in s && s.fog }">
              <img :src="asset(s.img)" width="1200" height="1500" :alt="`${s.cheeseZh}（${s.t} 階段的起司照片）`" loading="lazy" decoding="async">
              <span v-if="'fog' in s && s.fog" class="proc__mist" aria-hidden="true" />
            </span>
            <figcaption class="proc__tag label">{{ s.cheese }}</figcaption>
          </figure>
          <span class="proc__n display tex-print" aria-hidden="true">{{ s.n }}</span>
          <h3 class="proc__t display"><span class="sr-only">{{ s.n }} / </span>{{ s.t }}</h3>
          <p class="proc__d zh">{{ s.d }}</p>
          <p class="proc__meta zh"><span class="proc__cz">{{ s.cheeseZh }}</span>{{ s.metaphor }}</p>
          <p class="proc__note label">{{ s.note }}</p>
        </li>
      </ol>
    </div>
  </section>
</template>

<style scoped>
.proc__lead { color: var(--c-muted); font-size: 15px; max-width: 30em; }
.proc__cheese { position: relative; margin: 0 0 6px; }
.proc__photo { display: block; aspect-ratio: 4 / 5; }
.proc__photo img { width: 100%; height: 100%; object-fit: cover; transition: transform 0.6s var(--ease); }
.proc__step:hover .proc__photo img { transform: scale(1.04); }
/* 霧化：圖片模糊＋一層淡淡的霧 */
.proc__photo { position: relative; overflow: hidden; }
.proc__photo--fog img { filter: blur(5px) saturate(0.85); transform: scale(1.08); }
.proc__step:hover .proc__photo--fog img { transform: scale(1.12); }
.proc__mist {
  position: absolute; inset: 0; z-index: 1; pointer-events: none;
  background: radial-gradient(ellipse at 50% 60%, rgba(243, 240, 232, 0.18), rgba(243, 240, 232, 0.42));
  backdrop-filter: blur(2px); -webkit-backdrop-filter: blur(2px);
}
.proc__tag {
  position: absolute; right: 10px; top: 10px; z-index: 2;
  background: var(--c-accent); color: var(--c-on-accent); padding: 3px 8px; font-size: 10px;
}
.proc__meta { font-size: 14px; color: var(--c-muted); border-left: 2px solid var(--c-accent); padding-left: 10px; }
.proc__cz { display: block; color: var(--c-fg); font-weight: 700; margin-bottom: 2px; }

.proc { overflow: hidden; }
.proc__head { margin-bottom: 88px; display: grid; gap: 18px; }
.proc__outline { color: transparent; -webkit-text-stroke: 2px var(--c-fg); }
.proc__steps { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: var(--gutter); align-items: start; }
/* 階梯式排列：每一步往下錯開 */
.proc__step {
  position: relative; display: grid; gap: 14px; align-content: start;
  margin-top: calc(var(--i) * 40px); padding-top: 18px; border-top: 1px solid var(--c-rule);
}
.proc__n {
  font-size: clamp(48px, 5vw, 84px); line-height: 0.8; color: var(--c-accent);
}
.proc__t { font-size: clamp(20px, 1.9vw, 28px); }
.proc__d { font-size: 16px; color: var(--c-fg); }
.proc__note { color: var(--c-muted); font-size: 11px; }
@media (max-width: 900px) {
  .proc__steps { grid-template-columns: 1fr 1fr; }
  .proc__step { margin-top: calc(var(--i) * 0px); }
  .proc__step:nth-child(even) { margin-top: 48px; }
}
@media (max-width: 600px) {
  .proc__steps { grid-template-columns: 1fr; gap: 40px; }
  .proc__step:nth-child(even) { margin-top: 0; }
  .proc__cheese { max-width: 300px; }
  .proc__n { font-size: 44px; }
}
</style>
