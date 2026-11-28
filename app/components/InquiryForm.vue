<script setup lang="ts">
import { services, mailto } from '~/data/site'

// Freelance Inquiry：不需要後端，整理好內容後開啟使用者的郵件 App
const route = useRoute()
const initial = services.find((s) => s.n === route.query.service)?.title

const form = reactive({
  name: '',
  services: (initial ? [initial] : []) as string[], // 可複選
  timeline: '',
  budget: '',
  message: ''
})
const timelines = ['盡快開始', '1 個月內', '1–3 個月內', '還在規劃']
const budgets = ['NT$50,000 以下', 'NT$50,000–150,000', 'NT$150,000 以上', '還不確定']
const opened = ref(false)
const error = ref('')

function submit() {
  if (!form.message.trim()) {
    error.value = '請簡單描述你的專案，再寄出。'
    document.getElementById('f-msg')?.focus()
    return
  }
  error.value = ''
  const body = [
    `Hi，我是 ${form.name || '（你的名字）'}。`,
    '',
    `想合作的方向：${form.services.length ? form.services.join('、') : '還不確定'}`,
    `預計時程：${form.timeline || '還不確定'}`,
    `預算範圍：${form.budget || '還不確定'}`,
    '',
    '專案描述：',
    form.message.trim()
  ].join('\n')
  window.location.href = mailto(`Freelance Inquiry — ${form.services.join(' + ') || 'New project'}`, body)
  opened.value = true
}
</script>

<template>
  <form class="inq" novalidate @submit.prevent="submit">
    <fieldset class="inq__group">
      <legend class="label">01 — What do you need? <span class="inq__multi">（可複選）</span></legend>
      <div class="inq__chips">
        <label v-for="s in services" :key="s.n" class="inq__chip">
          <input v-model="form.services" type="checkbox" name="service" :value="s.title">
          <span>{{ s.n }} / {{ s.title }}</span>
        </label>
        <!-- 還不確定：勾選時會清掉其他選項 -->
        <label class="inq__chip">
          <input type="checkbox" name="service" :checked="!form.services.length" @change="form.services = []">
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

    <div class="inq__submit">
      <button type="submit" class="btn" data-cursor="SEND">Open email draft <span aria-hidden="true">→</span></button>
      <p class="inq__hint zh">按下後會打開你的郵件 App，內容已經幫你整理好，確認後再寄出。</p>
    </div>
    <p v-if="opened" class="inq__ok" role="status">郵件草稿已開啟。如果沒有跳出來，請直接寄信到上方的 Email。</p>
  </form>
</template>

<style scoped>
/* 柔和版表單：膠囊選項、圓角輸入框、細線 */
.inq { --soft-line: rgba(23, 23, 23, 0.14); display: grid; gap: 28px; }
.inq__group { border: 0; padding: 0; margin: 0; }
.inq__group legend { margin-bottom: 12px; }
.inq__chips { display: flex; flex-wrap: wrap; gap: 8px; }
.inq__chip { position: relative; }
.inq__chip input { position: absolute; opacity: 0; inset: 0; margin: 0; cursor: pointer; }
.inq__chip span {
  display: inline-flex; align-items: center; gap: 6px; padding: 9px 16px; border: 1px solid var(--soft-line); border-radius: 999px;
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
  width: 100%; border: 1px solid var(--soft-line); background: #fff; padding: 12px 14px; font-size: 16px; border-radius: 12px;
  transition: border-color 0.2s, box-shadow 0.2s;
}
.inq__field textarea { resize: vertical; line-height: 1.6; }
.inq__field :is(input, select, textarea):focus-visible { outline: none; border-color: var(--c-accent); box-shadow: 0 0 0 4px rgba(255, 77, 0, 0.15); }
.inq__err { color: var(--c-fg); font-weight: 600; margin-top: -12px; background: #ffe6d9; border-radius: 10px; padding: 8px 12px; }
.inq__err:empty { display: none; }
.inq__submit { display: flex; flex-wrap: wrap; gap: 16px; align-items: center; }
.inq__submit .btn { border-radius: 999px; background: var(--c-accent); border-color: var(--c-accent); color: var(--c-on-accent); }
.inq__submit .btn:hover { background: var(--c-fg); border-color: var(--c-fg); color: var(--c-bg); }
.inq__hint { color: var(--c-muted); font-size: 14px; max-width: 26em; }
.inq__ok { background: #fff; border: 1px solid var(--soft-line); border-radius: 12px; padding: 12px 14px; font-weight: 600; }
@media (max-width: 760px) { .inq__row { grid-template-columns: 1fr; } }
</style>
