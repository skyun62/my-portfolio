<script setup lang="ts">
// 1. Custom Cursor：Desktop 才啟用（pointer: fine），手機與觸控裝置自動關閉
const dot = ref<HTMLElement | null>(null)
const ring = ref<HTMLElement | null>(null)
const enabled = ref(false)
const label = ref('')
const state = ref<'idle' | 'link' | 'label'>('idle')
const shown = ref(false)

let mx = 0, my = 0, rx = 0, ry = 0, raf = 0
const reduce = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

function loop() {
  const k = reduce() ? 1 : 0.18
  rx += (mx - rx) * k
  ry += (my - ry) * k
  if (dot.value) dot.value.style.transform = `translate3d(${mx}px, ${my}px, 0)`
  if (ring.value) ring.value.style.transform = `translate3d(${rx}px, ${ry}px, 0)`
  raf = requestAnimationFrame(loop)
}
function onMove(e: PointerEvent) { mx = e.clientX; my = e.clientY; shown.value = true }
function onOver(e: Event) {
  const t = e.target as HTMLElement
  const tagged = t.closest<HTMLElement>('[data-cursor]')
  const clickable = t.closest('a, button, label, select, [role="button"]')
  if (tagged) { state.value = 'label'; label.value = tagged.dataset.cursor || '' }
  else if (clickable) { state.value = 'link'; label.value = '' }
  else { state.value = 'idle'; label.value = '' }
}
const onLeave = () => { shown.value = false }

onMounted(() => {
  if (!window.matchMedia('(pointer: fine) and (hover: hover)').matches) return
  enabled.value = true
  document.documentElement.classList.add('has-cursor')
  window.addEventListener('pointermove', onMove, { passive: true })
  document.addEventListener('pointerover', onOver)
  document.documentElement.addEventListener('pointerleave', onLeave)
  raf = requestAnimationFrame(loop)
})
onBeforeUnmount(() => {
  cancelAnimationFrame(raf)
  document.documentElement.classList.remove('has-cursor')
  window.removeEventListener('pointermove', onMove)
  document.removeEventListener('pointerover', onOver)
  document.documentElement.removeEventListener('pointerleave', onLeave)
})
</script>

<template>
  <div v-if="enabled" class="cur" :class="[`is-${state}`, { 'is-shown': shown }]" aria-hidden="true">
    <div ref="ring" class="cur__ring"><span class="cur__label">{{ label }}</span></div>
    <div ref="dot" class="cur__dot" />
  </div>
</template>

<style scoped>
/* 小尺寸游標：只做提示，不搶畫面 */
.cur { position: fixed; inset: 0; pointer-events: none; z-index: 1000; opacity: 0; transition: opacity 0.2s; }
.cur.is-shown { opacity: 1; }
.cur__dot, .cur__ring { position: absolute; left: 0; top: 0; will-change: transform; }
.cur__dot { width: 6px; height: 6px; margin: -3px 0 0 -3px; border-radius: 50%; background: var(--signal-orange); }
.cur__ring {
  width: 22px; height: 22px; margin: -11px 0 0 -11px; border-radius: 50%;
  border: 1.5px solid var(--muted-grey);
  transition: width 0.2s var(--ease), height 0.2s var(--ease), margin 0.2s var(--ease), border-color 0.2s, opacity 0.2s;
}
.cur.is-link .cur__ring, .cur.is-label .cur__ring { width: 32px; height: 32px; margin: -16px 0 0 -16px; border-color: var(--signal-orange); }
.cur__label {
  position: absolute; left: calc(100% + 6px); top: 50%; transform: translateY(-50%);
  font-family: var(--font-label); font-size: 10px; font-weight: 700; letter-spacing: 0.08em; white-space: nowrap;
  background: var(--signal-orange); color: var(--charcoal); padding: 2px 6px; opacity: 0; transition: opacity 0.15s;
}
.cur.is-label .cur__label { opacity: 1; }
</style>
