<template>
  <section class="section intro theme-light" aria-labelledby="intro-title">
    <div class="wrap intro__grid">
      <p class="intro__vert label" aria-hidden="true">Introduction</p>

      <h2 id="intro-title" v-reveal class="intro__title display">
        The cheese<br>always<br><span class="intro__strike">stays</span> <span class="accent">moves.</span>
      </h2>

      <figure v-reveal="120" class="intro__img">
        <div class="tex-grain-img"><img :src="asset('/portrait.svg')" width="800" height="1000" alt="設計師照片（請替換）" loading="lazy" decoding="async"></div>
        <figcaption class="label">Fig. 01 — Replace with your photo</figcaption>
      </figure>

      <div class="intro__text">
        <p v-reveal class="intro__lead">Markets change. Users change. What people wanted yesterday may not be where it is today.</p>
        <p v-reveal="80">I help teams notice the change early, follow the new path, and design the way to what people really want.</p>
        <p v-reveal="160" class="zh intro__zh">我曾在資訊產業當 PM，看過不少產品抱著舊的起司不放：功能越做越多，使用者卻越走越遠。後來我選擇專心做 UX，因為設計就是陪人在迷宮裡找路。PM 經驗讓我懂商業目標、時程與工程限制，設計交出去就做得出來。</p>
        <NuxtLink to="/about" class="link-arrow">More about me <span aria-hidden="true">→</span></NuxtLink>
      </div>
    </div>
  </section>
</template>

<style scoped>
.intro { }
.intro__no { color: var(--c-accent); font-weight: 600; }
.intro__grid { display: grid; grid-template-columns: repeat(12, minmax(0, 1fr)); column-gap: var(--gutter); position: relative; }
.intro__vert {
  grid-column: 1; grid-row: 1 / span 2; writing-mode: vertical-rl; transform: rotate(180deg);
  justify-self: start; align-self: start; border-left: var(--bw) solid var(--c-accent); padding-left: 10px; color: var(--c-muted);
}
.intro__title { grid-column: 2 / span 7; grid-row: 1; font-size: clamp(38px, 5.2vw, 88px); }
.intro__strike { position: relative; }
.intro__strike::after {
  content: ''; position: absolute; left: -2%; right: -2%; top: 52%; height: 0.1em; background: var(--c-accent); transform: rotate(-4deg);
}
.intro__img { grid-column: 9 / span 4; grid-row: 1 / span 2; margin-top: -40px; }
.intro__img img { width: 100%; }
.intro__img figcaption { margin-top: 8px; color: var(--c-muted); font-size: 10px; }
.intro__text { grid-column: 4 / span 5; grid-row: 2; margin-top: 64px; display: grid; gap: 20px; align-content: start; justify-items: start; }
.intro__lead { font-size: clamp(19px, 1.6vw, 24px); font-weight: 600; line-height: 1.35; }
.intro__zh { color: var(--c-muted); font-size: 16px; border-left: 1px solid var(--c-line-soft); padding-left: 16px; }

@media (max-width: 900px) {
  .intro__grid { grid-template-columns: 1fr; }
  .intro__vert { display: none; }
  .intro__title, .intro__img, .intro__text { grid-column: 1; grid-row: auto; }
  .intro__img { margin: 40px 0 0 auto; max-width: 280px; }
  .intro__text { margin-top: 40px; }
}
</style>
