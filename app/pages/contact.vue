<script setup lang="ts">
import { site, igUrl, mailto, services } from '~/data/site'

usePageSeo({ title: 'Contact', description: `跟 ${site.brand} 聊聊你的事業：Email、Instagram，或填寫接案詢問。台灣，可接遠端專案。` })

// Contact 頁有兩個滿版畫面：
// 1. 迷宮遊戲（CheeseMaze）：一進來先看到，可以選「開始找起司」或「直接填寫表單」
// 2. 詢問表單：玩完迷宮或選擇直接填表後出現，遊戲的答案已經填在裡面
const { form, unlocked } = useInquiry()
unlocked.value = false // 每次進來都先看到遊戲畫面

const route = useRoute()
const fromService = services.find((s) => s.n === route.query.service)?.title
if (fromService && !form.value.services.includes(fromService)) form.value.services = [...form.value.services, fromService]

const formEl = ref<HTMLElement>()
function openForm() {
  unlocked.value = true
  nextTick(() => {
    window.scrollTo({ top: 0, behavior: 'instant' })
    formEl.value?.querySelector<HTMLElement>('input:not([type=checkbox]), textarea')?.focus({ preventScroll: true })
  })
}
function backToGame() {
  unlocked.value = false
  nextTick(() => window.scrollTo({ top: 0, behavior: 'instant' }))
}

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
  <div class="contact">
    <!-- 畫面 1：黑暗迷宮小遊戲（app/components/CheeseMaze.vue） -->
    <CheeseMaze v-if="!unlocked" @done="openForm" @skip="openForm" />

    <!-- 畫面 2：滿版詢問表單 -->
    <section v-else ref="formEl" class="cf theme-light" aria-labelledby="inq-title">
      <aside class="cf__side">
        <Breadcrumb :items="[{ label: 'Home', to: '/' }, { label: 'Contact' }]" />
        <h1 id="inq-title" class="display cf__title">Tell me about your cheese<span class="accent">.</span></h1>

      </aside>

      <div class="cf__form">
        <InquiryForm />
      </div>

      <div class="cf__info">
        <div class="cf__card">
          <div class="cf__block">
            <p class="label">Email</p>
            <a :href="mailto('Hello')" class="cf__big">{{ site.email }}</a>
            <button class="cf__copy label" @click="copy">{{ copied ? 'Copied ✓' : 'Copy email' }}</button>
            <span class="sr-only" aria-live="polite">{{ copied ? '已複製 Email' : '' }}</span>
          </div>
          <div class="cf__block">
            <p class="label">Instagram</p>
            <a :href="igUrl" target="_blank" rel="noopener noreferrer" class="cf__big">@{{ site.instagram }} ↗</a>
          </div>
          <div class="cf__block">
            <p class="label">Location</p>
            <p class="cf__med">Based in {{ site.location }}. Remote friendly.</p>
          </div>
          <p class="cf__note zh">通常 1–3 個工作天內回覆。</p>
        </div>
      </div>
    </section>
  </div>
</template>

<style scoped>
/* 滿版表單：佔滿整個畫面（扣掉導覽列），左側資訊、右側表單 */
.cf {
  --soft-line: rgba(23, 23, 23, 0.1); --radius: 22px;
  min-height: calc(100svh - var(--nav-h));
  display: grid; grid-template-columns: minmax(0, 5fr) minmax(0, 7fr); column-gap: clamp(28px, 5vw, 96px); row-gap: 40px;
  padding: 36px var(--gutter) clamp(48px, 6vw, 96px);
  align-items: start;
}
.cf__side { grid-column: 1; grid-row: 1; display: grid; gap: 18px; justify-items: start; }
.cf__info { grid-column: 1; grid-row: 2; display: grid; gap: 16px; justify-items: start; }
.cf__kick { color: var(--c-accent); margin-top: clamp(16px, 4vh, 48px); }
.cf__title { font-size: clamp(40px, 5vw, 84px); line-height: 0.98; }
.cf__lead { color: var(--c-muted); font-size: 15px; max-width: 28em; }

.cf__card { width: 100%; background: rgba(255, 255, 255, 0.6); border: 1px solid var(--soft-line); border-radius: var(--radius); padding: 4px 22px; }
.cf__block { padding: 16px 0; border-bottom: 1px solid var(--soft-line); display: grid; gap: 6px; justify-items: start; }
.cf__block .label { color: var(--c-muted); }
.cf__big { font-size: clamp(17px, 1.4vw, 20px); font-weight: 600; text-decoration: none; word-break: break-all; }
.cf__big:hover { color: var(--c-accent); }
.cf__med { font-weight: 600; }
.cf__copy { border: 1px solid var(--soft-line); border-radius: 999px; padding: 6px 14px; font-weight: 600; background: #fff; transition: background 0.2s, color 0.2s; }
.cf__copy:hover { background: var(--c-fg); color: var(--c-bg); }
.cf__note { padding: 16px 0; color: var(--c-muted); font-size: 14px; }
.cf__back { background: none; border: 0; padding: 4px 0; color: var(--c-muted); text-decoration: underline; text-underline-offset: 3px; }
.cf__back:hover { color: var(--c-fg); }

.cf__form {
  background: rgba(255, 255, 255, 0.6); border: 1px solid var(--soft-line); border-radius: var(--radius);
  grid-column: 2; grid-row: 1 / span 2;
  padding: clamp(24px, 3.4vw, 56px); box-shadow: 0 24px 60px -32px rgba(60, 40, 20, 0.25);
  margin-top: clamp(0px, 6vh, 72px);
}

@media (max-width: 900px) {
  .cf { grid-template-columns: 1fr; }
  .cf__side, .cf__form, .cf__info { grid-column: 1; grid-row: auto; }
  .cf__form { margin-top: 0; }
}
</style>
