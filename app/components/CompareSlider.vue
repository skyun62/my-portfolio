<script setup lang="ts">
import type { Img } from '~/data/works'

// 線框 ↔ 完稿對照：在圖上任何位置按住拖曳、點一下跳到該位置，或聚焦後用方向鍵操作
defineProps<{ before: Img; after: Img }>()
const pos = ref(50)
const stage = ref<HTMLElement | null>(null)
let dragging = false

const setFromX = (clientX: number) => {
  const el = stage.value
  if (!el) return
  const r = el.getBoundingClientRect()
  if (!r.width) return
  pos.value = Math.min(100, Math.max(0, ((clientX - r.left) / r.width) * 100))
}

const onDown = (e: PointerEvent) => {
  if (e.button !== 0) return
  dragging = true
  stage.value?.setPointerCapture(e.pointerId)
  setFromX(e.clientX)
  e.preventDefault() // 避免拖到圖片本身（瀏覽器預設的圖片拖曳）
}
const onMove = (e: PointerEvent) => { if (dragging) setFromX(e.clientX) }
const onUp = (e: PointerEvent) => {
  dragging = false
  if (stage.value?.hasPointerCapture(e.pointerId)) stage.value.releasePointerCapture(e.pointerId)
}

const onKey = (e: KeyboardEvent) => {
  const step = e.shiftKey ? 10 : 2
  if (e.key === 'ArrowLeft' || e.key === 'ArrowDown') pos.value = Math.max(0, pos.value - step)
  else if (e.key === 'ArrowRight' || e.key === 'ArrowUp') pos.value = Math.min(100, pos.value + step)
  else if (e.key === 'Home') pos.value = 0
  else if (e.key === 'End') pos.value = 100
  else return
  e.preventDefault()
}
</script>

<template>
  <figure class="cmp">
    <div
      ref="stage"
      class="cmp__stage tex-grain-img"
      :style="{ '--pos': pos + '%' }"
      data-cursor="DRAG"
      role="slider"
      tabindex="0"
      aria-label="拖曳比較線框與最終介面"
      aria-valuemin="0"
      aria-valuemax="100"
      :aria-valuenow="Math.round(pos)"
      @pointerdown="onDown"
      @pointermove="onMove"
      @pointerup="onUp"
      @pointercancel="onUp"
      @keydown="onKey"
    >
      <img :src="asset(after.src)" :width="after.w" :height="after.h" :alt="after.alt" loading="lazy" decoding="async" draggable="false">
      <img class="cmp__before" :src="asset(before.src)" :width="before.w" :height="before.h" :alt="before.alt" loading="lazy" decoding="async" draggable="false">
      <span class="cmp__line" aria-hidden="true"><span>⟷</span></span>
      <span class="cmp__tag cmp__tag--l label">Wireframe</span>
      <span class="cmp__tag cmp__tag--r label">Final UI</span>
    </div>
    <figcaption class="label cmp__cap">Drag to compare — 拖曳比較線框與完稿</figcaption>
  </figure>
</template>

<style scoped>
.cmp__stage { position: relative; border: var(--bw) solid var(--c-fg); overflow: hidden; cursor: ew-resize; user-select: none; -webkit-user-select: none; touch-action: pan-y; }
.cmp__stage img { width: 100%; display: block; pointer-events: none; -webkit-user-drag: none; }
.cmp__before { position: absolute; inset: 0; height: 100%; object-fit: cover; clip-path: inset(0 calc(100% - var(--pos)) 0 0); }
.cmp__line { position: absolute; top: 0; bottom: 0; left: var(--pos); width: var(--bw); background: var(--c-accent); transform: translateX(-50%); pointer-events: none; z-index: 2; }
.cmp__line span {
  position: absolute; top: 50%; left: 50%; transform: translate(-50%, -50%);
  width: 48px; height: 48px; display: grid; place-items: center; background: var(--c-accent); border: var(--bw) solid var(--c-fg); font-weight: 700;
}
.cmp__tag { position: absolute; top: 12px; background: var(--charcoal); color: var(--warm-white); padding: 4px 8px; font-size: 11px; pointer-events: none; z-index: 2; }
.cmp__tag--l { left: 12px; }
.cmp__tag--r { right: 12px; }
.cmp__stage:focus-visible { outline: 3px solid var(--c-accent); outline-offset: 3px; }
.cmp__cap { margin-top: 10px; color: var(--c-muted); }
</style>
