<script setup lang="ts">
import { site, igUrl, mailto } from '~/data/site'

usePageSeo({ title: 'Contact', description: `跟 ${site.brand} 聊聊你在找的起司：Email、Instagram，或填寫接案詢問。台灣，可接遠端專案。` })

const copied = ref(false)
async function copy() {
  try {
    await navigator.clipboard.writeText(site.email)
    copied.value = true
    setTimeout(() => (copied.value = false), 2000)
  } catch {
    window.location.href = mailto('Hello')
  }
}
</script>

<template>
  <div class="contact theme-light">
    <PageHead :crumbs="[{ label: 'Home', to: '/' }, { label: 'Contact' }]" kicker="Lost your cheese?">
      Let's find it<span class="accent">.</span>
    </PageHead>

    <div class="wrap contact__grid">
      <aside class="contact__direct">
        <!-- 照片：換成你的照片（工作室、本人或起司蛋糕都可以），放到 public/，改下面的 src -->
        <figure class="contact__photo tex-grain-img">
          <img :src="asset('/contact-photo.svg')" width="1200" height="1500" alt="設計師照片（請替換）" loading="lazy" decoding="async">
          <figcaption class="contact__photo-cap">
            <span class="label">Say hi</span>
            <span class="zh">第一次聊聊，我們先一起看看起司在哪裡。</span>
          </figcaption>
        </figure>

        <div class="contact__card">
          <div class="contact__block">
            <p class="label">Email</p>
            <a :href="mailto('Hello')" class="contact__big">{{ site.email }}</a>
            <button class="contact__copy label" @click="copy">{{ copied ? 'Copied ✓' : 'Copy email' }}</button>
            <span class="sr-only" aria-live="polite">{{ copied ? '已複製 Email' : '' }}</span>
          </div>
          <div class="contact__block">
            <p class="label">Instagram</p>
            <a :href="igUrl" target="_blank" rel="noopener noreferrer" class="contact__big">@{{ site.instagram }} ↗</a>
          </div>
          <div class="contact__block">
            <p class="label">Location</p>
            <p class="contact__med">Based in {{ site.location }}. Remote friendly.</p>
          </div>
          <div class="contact__note zh">
            <p>通常 1–2 個工作天內回覆。</p>
            <p>還不確定要找哪一塊起司也沒關係，帶著大致的想法來就好。</p>
          </div>
        </div>
      </aside>

      <section class="contact__form" aria-labelledby="inq-title">
        <h2 id="inq-title" class="display contact__h">Freelance inquiry<span class="accent">.</span></h2>
        <InquiryForm />
      </section>
    </div>
    <div class="contact__space" />
  </div>
</template>

<style scoped>
/* 柔和版：淺色底、圓角卡片、細線、柔和陰影 */
.contact { --soft-line: rgba(23, 23, 23, 0.1); --soft-card: rgba(255, 255, 255, 0.6); --radius: 22px; }
.contact__grid { display: grid; grid-template-columns: repeat(12, minmax(0, 1fr)); column-gap: var(--gutter); row-gap: 40px; align-items: start; }

.contact__direct { grid-column: 1 / span 5; display: grid; gap: 20px; }
.contact__photo { position: relative; margin: 0; border-radius: var(--radius); overflow: hidden; aspect-ratio: 4 / 5; background: #e9e1d4; }
.contact__photo img { width: 100%; height: 100%; object-fit: cover; }
.contact__photo-cap {
  position: absolute; z-index: 1; left: 14px; right: 14px; bottom: 14px; display: grid; gap: 2px;
  padding: 12px 16px; border-radius: 14px; background: rgba(243, 240, 232, 0.82);
  backdrop-filter: blur(8px); -webkit-backdrop-filter: blur(8px); font-size: 14px;
}
.contact__photo-cap .label { color: var(--c-accent); }

.contact__card { background: var(--soft-card); border: 1px solid var(--soft-line); border-radius: var(--radius); padding: 8px 24px; }
.contact__block { padding: 18px 0; border-bottom: 1px solid var(--soft-line); display: grid; gap: 6px; justify-items: start; }
.contact__block .label { color: var(--c-muted); }
.contact__big { font-size: clamp(18px, 1.6vw, 22px); font-weight: 600; text-decoration: none; word-break: break-all; }
.contact__big:hover { color: var(--c-accent); }
.contact__med { font-weight: 600; }
.contact__copy { border: 1px solid var(--soft-line); border-radius: 999px; padding: 6px 14px; font-weight: 600; background: #fff; transition: background 0.2s, color 0.2s; }
.contact__copy:hover { background: var(--c-fg); color: var(--c-bg); }
.contact__note { padding: 18px 0; color: var(--c-muted); font-size: 14px; display: grid; gap: 4px; }

.contact__form {
  grid-column: 6 / span 7; display: grid; gap: 28px; align-content: start;
  background: var(--soft-card); border: 1px solid var(--soft-line); border-radius: var(--radius);
  padding: clamp(24px, 3.4vw, 48px); box-shadow: 0 24px 60px -32px rgba(60, 40, 20, 0.25);
}
.contact__h { font-size: clamp(26px, 2.4vw, 36px); }
.contact__space { height: clamp(96px, 12vw, 180px); }

@media (max-width: 900px) {
  .contact__grid { grid-template-columns: 1fr; }
  .contact__direct, .contact__form { grid-column: 1; }
  .contact__photo { aspect-ratio: 4 / 3; }
}
</style>
