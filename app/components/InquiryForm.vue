<script setup lang="ts">
import { site, services, timelines, budgets, mailto, maze } from '~/data/site'

// Freelance Inquiry：不需要後端，整理好內容後開啟使用者的郵件 App
// 欄位資料和迷宮遊戲共用（app/composables/useInquiry.ts），玩完遊戲時這裡已經填好了
// 上方有填寫進度條；5 項都填好會出現提示，按下寄出後跳出慶祝視窗＋起司彩帶
const { form } = useInquiry()
const error = ref('')
const sent = ref(false)
const copied = ref(false)
const confetti = ref<{ fire: (x?: number, y?: number, n?: number) => void }>()
const closeBtn = ref<HTMLElement>()
const submitBtn = ref<HTMLElement>()

const mouseSrc = asset(maze.mouseOnLight) // 淺色背景用的老鼠圖片：app/data/site.ts 的 maze.mouseOnLight
const steps = ['需求', '稱呼', '時程', '預算', '專案描述']
const filled = computed(() => [
  form.value.services.length > 0 || form.value.unsure,
  !!form.value.name.trim(),
  !!form.value.timeline,
  !!form.value.budget,
  !!form.value.message.trim()
])
const allDone = computed(() => filled.value.every(Boolean))

// 剛好填完最後一項時，送出按鈕附近跳一下小彩帶
watch(allDone, (v, old) => {
  if (!v || old) return
  nextTick(() => {
    const r = submitBtn.value?.getBoundingClientRect()
    if (r) confetti.value?.fire(r.left + r.width / 2, r.top, 40)
  })
})

function onServiceChange() {
  if (form.value.services.length) form.value.unsure = false
}
function chooseUnsure() {
  form.value.services = []
  form.value.unsure = true
}

function submit() {
  if (!form.value.message.trim()) {
    error.value = '請簡單描述你的專案，再寄出。'
    document.getElementById('f-msg')?.focus()
    return
  }
  error.value = ''
  const body = [
    `Hi，我是 ${form.value.name || '（你的名字）'}。`,
    '',
    `想合作的方向：${form.value.services.length ? form.value.services.join('、') : '還不確定'}`,
    `預計時程：${form.value.timeline || '還不確定'}`,
    `預算範圍：${form.value.budget || '還不確定'}`,
    '',
    '專案描述：',
    form.value.message.trim()
  ].join('\n')
  window.location.href = mailto(`Freelance Inquiry — ${form.value.services.join(' + ') || 'New project'}`, body)
  celebrate()
}

function celebrate() {
  sent.value = true
  confetti.value?.fire(undefined, undefined, 160)
  try { navigator.vibrate?.([30, 60, 30]) } catch {}
  nextTick(() => closeBtn.value?.focus())
}
function close() {
  sent.value = false
  nextTick(() => submitBtn.value?.focus())
}
async function copy() {
  try {
    await navigator.clipboard.writeText(site.email)
    copied.value = true
    setTimeout(() => (copied.value = false), 2000)
  } catch {}
}
function onEsc(e: KeyboardEvent) { if (e.key === 'Escape' && sent.value) close() }
onMounted(() => window.addEventListener('keydown', onEsc))
onBeforeUnmount(() => window.removeEventListener('keydown', onEsc))
</script>

<template>
  <form class="inq" novalidate @submit.prevent="submit">
    <!-- 填寫進度 -->
    <div class="inq__prog" :class="{ 'is-done': allDone }">
      <div class="inq__bar" role="progressbar" aria-label="填寫進度" aria-valuemin="0" aria-valuemax="5" :aria-valuenow="filled.filter(Boolean).length">
        <span v-for="(s, i) in steps" :key="s + (filled[i] ? '-ok' : '')" class="inq__seg" :class="{ 'is-ok': filled[i] }" />
      </div>
    </div>

    <fieldset class="inq__group">
      <legend class="label">01 — What do you need? <span class="inq__multi">（可複選）</span></legend>
      <div class="inq__chips">
        <label v-for="s in services" :key="s.n" class="inq__chip">
          <input v-model="form.services" type="checkbox" name="service" :value="s.title" @change="onServiceChange">
          <span>{{ s.n }} / {{ s.title }}</span>
        </label>
        <!-- 還不確定：勾選時會清掉其他選項 -->
        <label class="inq__chip">
          <input type="checkbox" name="service" :checked="!form.services.length && form.unsure" @change="chooseUnsure">
          <span>Not sure yet</span>
        </label>
      </div>
    </fieldset>

    <div class="inq__row">
      <label class="inq__field">
        <span class="label">02 — Your name</span>
        <input v-model="form.name" type="text" autocomplete="name" placeholder="怎麼稱呼你？">
      </label>
      <label class="inq__field">
        <span class="label">03 — Timeline</span>
        <select v-model="form.timeline">
          <option value="">選擇時程</option>
          <option v-for="t in timelines" :key="t" :value="t">{{ t }}</option>
        </select>
      </label>
      <label class="inq__field">
        <span class="label">04 — Budget</span>
        <select v-model="form.budget">
          <option value="">選擇預算範圍</option>
          <option v-for="b in budgets" :key="b" :value="b">{{ b }}</option>
        </select>
      </label>
    </div>

    <label class="inq__field">
      <span class="label">05 — About the project *</span>
      <textarea id="f-msg" v-model="form.message" rows="6" :aria-invalid="!!error" aria-describedby="f-err" placeholder="你在找什麼起司？（這是什麼產品、現在遇到什麼問題、希望做到什麼）" />
    </label>
    <p id="f-err" class="inq__err" role="alert">{{ error }}</p>

    <!-- 全部填好時的提示 -->
    <Transition name="inq-tip">
      <div v-if="allDone" class="inq__tip" role="status">
        <svg class="inq__tip-cheese" viewBox="0 0 40 28" aria-hidden="true"><path d="M3 24 L37 24 L37 10 L3 19 Z" fill="#f6c445" stroke="#171717" stroke-width="2.5" stroke-linejoin="round" /><path d="M3 19 L37 10 L28 3 Z" fill="#ffd96b" stroke="#171717" stroke-width="2.5" stroke-linejoin="round" /><circle cx="12" cy="20" r="2" fill="#d79a1c" /><circle cx="26" cy="18" r="2.6" fill="#d79a1c" /></svg>
        <p class="zh"><strong>完成！</strong>按下面的按鈕就能寄出。</p>
      </div>
    </Transition>

    <div class="inq__submit">
      <button ref="submitBtn" type="submit" class="btn" :class="{ 'is-ready': allDone }" data-cursor="SEND">Open email draft <span aria-hidden="true">→</span></button>
    </div>
  </form>

  <CheeseConfetti ref="confetti" />

  <!-- 寄出後的慶祝視窗 -->
  <ClientOnly>
    <Teleport to="body">
      <Transition name="inq-modal">
        <div v-if="sent" class="sent" @click.self="close">
          <div class="sent__box theme-light" role="dialog" aria-modal="true" aria-labelledby="sent-title">
            <div class="sent__art">
              <img :src="mouseSrc" alt="" width="400" height="400">
            </div>
            <h2 id="sent-title" class="display sent__title">完成！</h2>
            <p class="zh sent__text">嗨{{ form.name ? `，${form.name}` : '' }}很開心收到你的來信！
              <br>郵件草稿已經打開，記得在郵件 App 裡按下寄出喔。
              <br>我通常 1–3 個工作天內回覆。</p>
            <div class="sent__fallback zh">
              <span>郵件 App 沒有跳出來？直接寄到</span>
              <button type="button" class="sent__mail" @click="copy">{{ site.email }} <span class="label">{{ copied ? 'Copied ✓' : 'Copy' }}</span></button>
            </div>
            <div class="sent__actions">
              <NuxtLink to="/works" class="sent__btn sent__btn--ghost" @click="sent = false">繼續逛逛作品</NuxtLink>
              <button ref="closeBtn" type="button" class="sent__btn" @click="close">好</button>
            </div>
          </div>
        </div>
      </Transition>
    </Teleport>
  </ClientOnly>
</template>

<style scoped>
/* 柔和版表單：膠囊選項、圓角輸入框、細線 */
.inq { --soft-line: rgba(23, 23, 23, 0.14); display: grid; gap: 28px; }

.inq__prog { display: grid; gap: 10px; padding: 14px 16px; border-radius: 16px; background: #fff; border: 1px solid var(--soft-line); transition: background 0.3s, border-color 0.3s; }
.inq__prog.is-done { background: #fff6dc; border-color: #f6c445; }
.inq__bar { display: grid; grid-template-columns: repeat(5, 1fr); gap: 6px; }
.inq__seg { position: relative; height: 8px; border-radius: 999px; background: rgba(23, 23, 23, 0.1); overflow: hidden; }
.inq__seg.is-ok { animation: inq-seg 0.45s var(--ease); }
.inq__seg.is-ok::after { content: ''; position: absolute; inset: 0; background: #f6c445; animation: inq-fill 0.45s var(--ease); transform-origin: left; }
@keyframes inq-fill { from { transform: scaleX(0); } }
@keyframes inq-seg { 40% { transform: scaleY(1.8); } }

.inq__group { border: 0; padding: 0; margin: 0; }
.inq__group legend { margin-bottom: 12px; }
.inq__chips { display: flex; flex-wrap: wrap; gap: 8px; }
.inq__chip { position: relative; }
.inq__chip input { position: absolute; opacity: 0; inset: 0; margin: 0; cursor: pointer; }
.inq__chip span {
  display: inline-flex; align-items: center; gap: 6px; min-height: 42px; padding: 9px 16px; border: 1px solid var(--soft-line); border-radius: 999px;
  background: #fff; font-weight: 500; font-size: 14px;
  transition: background 0.2s, border-color 0.2s, color 0.2s;
}
.inq__chip:hover span { border-color: var(--c-fg); }
.inq__chip input:checked + span { background: #ffe6d9; border-color: var(--c-accent); color: var(--c-fg); }
.inq__chip input:checked + span::before { content: '✓'; color: var(--c-accent); font-weight: 700; }
.inq__multi { text-transform: none; letter-spacing: 0; color: var(--c-muted); font-weight: 400; }
.inq__chip input:focus-visible + span { outline: 2px solid var(--c-accent); outline-offset: 2px; }
.inq__row { display: grid; grid-template-columns: 1.2fr 1fr 1fr; gap: 16px; }
.inq__field { display: grid; gap: 8px; }
.inq__field input, .inq__field select, .inq__field textarea {
  width: 100%; min-height: 48px; border: 1px solid var(--soft-line); background: #fff; padding: 12px 14px; font-size: 16px; border-radius: 12px;
  transition: border-color 0.2s, box-shadow 0.2s;
}
.inq__field textarea { resize: vertical; line-height: 1.6; }
.inq__field :is(input, select, textarea):focus-visible { outline: none; border-color: var(--c-accent); box-shadow: 0 0 0 4px rgba(255, 77, 0, 0.15); }
.inq__err { color: var(--c-fg); font-weight: 600; margin-top: -12px; background: #ffe6d9; border-radius: 10px; padding: 8px 12px; }
.inq__err:empty { display: none; }

.inq__tip { display: flex; align-items: center; gap: 12px; padding: 12px 16px; border-radius: 14px; background: #fff6dc; border: 2px solid #f6c445; margin-top: -8px; font-size: 14px; }
.inq__tip-cheese { flex: none; width: 36px; height: 26px; animation: inq-wiggle 0.7s var(--ease) 0.2s; }
@keyframes inq-wiggle { 30% { transform: rotate(-16deg) scale(1.25); } 60% { transform: rotate(8deg); } }
.inq-tip-enter-active { transition: opacity 0.35s var(--ease), transform 0.35s var(--ease); }
.inq-tip-enter-from { opacity: 0; transform: translateY(8px) scale(0.97); }

.inq__submit { display: flex; flex-wrap: wrap; gap: 16px; align-items: center; }
.inq__submit .btn { min-height: 52px; border-radius: 999px; background: var(--c-accent); border-color: var(--c-accent); color: var(--c-on-accent); }
.inq__submit .btn:hover { background: var(--c-fg); border-color: var(--c-fg); color: var(--c-bg); }
.inq__submit .btn.is-ready { animation: inq-ready 1.8s ease-in-out infinite; }
@keyframes inq-ready { 0%, 100% { box-shadow: 0 0 0 0 rgba(255, 77, 0, 0.45); } 50% { box-shadow: 0 0 0 10px rgba(255, 77, 0, 0); } }
.inq__hint { color: var(--c-muted); font-size: 14px; max-width: 26em; }

/* 慶祝視窗 */
.sent__art img { display: block; width: 100%; height: auto; object-fit: contain; filter: drop-shadow(0 10px 18px rgba(0, 0, 0, 0.25)); }
.sent { position: fixed; inset: 0; z-index: 350; display: grid; place-items: center; padding: 20px; background: rgba(13, 13, 13, 0.55); backdrop-filter: blur(4px); -webkit-backdrop-filter: blur(4px); }
.sent__box { position: relative; width: min(100%, 460px); display: grid; justify-items: center; gap: 12px; text-align: center; padding: 28px 26px 24px; border-radius: 28px; border: 3px solid var(--c-fg); box-shadow: 8px 8px 0 var(--c-fg); }
.sent__art { width: 150px; margin-top: -90px; animation: inq-jump 0.8s var(--ease) 0.15s 3 both; }
@keyframes inq-jump { 0%, 100% { transform: translateY(0); } 40% { transform: translateY(-18px) rotate(-3deg); } 70% { transform: translateY(0) rotate(2deg); } }
.sent__k { color: var(--c-accent); }
.sent__title { font-size: clamp(26px, 6vw, 34px); }
.sent__text { color: var(--c-muted); font-size: 15px; line-height: 1.7; }
.sent__fallback { display: grid; gap: 6px; justify-items: center; font-size: 13px; color: var(--c-muted); padding: 12px 14px; background: #fff; border-radius: 14px; width: 100%; }
.sent__mail { display: inline-flex; align-items: center; gap: 8px; background: none; border: 0; padding: 2px 0; font-weight: 700; font-size: 15px; color: var(--c-fg); word-break: break-all; }
.sent__mail .label { color: var(--c-accent); }
.sent__actions { display: flex; gap: 10px; width: 100%; margin-top: 4px; }
.sent__btn { flex: 1; display: inline-flex; align-items: center; justify-content: center; min-height: 50px; border-radius: 999px; font-weight: 700; background: var(--c-accent); color: var(--c-on-accent); border: 2.5px solid var(--c-fg); text-decoration: none; }
.sent__btn--ghost { background: transparent; color: var(--c-fg); }
.sent__btn:hover { background: var(--c-fg); color: var(--c-bg); }
.sent__btn:focus-visible, .sent__mail:focus-visible { outline: 2px solid var(--c-accent); outline-offset: 2px; }
.inq-modal-enter-active, .inq-modal-leave-active { transition: opacity 0.3s var(--ease); }
.inq-modal-enter-active .sent__box { transition: transform 0.45s cubic-bezier(0.34, 1.56, 0.64, 1); }
.inq-modal-enter-from, .inq-modal-leave-to { opacity: 0; }
.inq-modal-enter-from .sent__box { transform: scale(0.85) translateY(20px); }

@media (max-width: 760px) {
  .inq__row { grid-template-columns: 1fr; }
  .inq__submit .btn { width: 100%; justify-content: center; }
  .sent { align-items: end; padding: 0; }
  .sent__box { width: 100%; border-radius: 28px 28px 0 0; border-width: 3px 0 0; box-shadow: none; padding-bottom: calc(24px + env(safe-area-inset-bottom)); }
  .inq-modal-enter-from .sent__box { transform: translateY(100%); }
}
@media (prefers-reduced-motion: reduce) {
  .inq__seg.is-ok, .inq__seg.is-ok::after, .inq__tip-cheese, .inq__submit .btn.is-ready, .sent__art { animation: none; }
  .inq-modal-enter-active .sent__box { transition: none; }
}
</style>
