<script setup lang="ts">
import type { Img } from '~/data/works'

// 線框 ↔ 完稿對照：拖曳或用方向鍵操作（底層是 range input）
defineProps<{ before: Img; after: Img }>()
const pos = ref(50)
</script>

<template>
  <figure class="cmp">
    <div class="cmp__stage tex-grain-img" :style="{ '--pos': pos + '%' }" data-cursor="DRAG">
      <img :src="asset(after.src)" :width="after.w" :height="after.h" :alt="after.alt" loading="lazy" decoding="async">
      <img class="cmp__before" :src="asset(before.src)" :width="before.w" :height="before.h" :alt="before.alt" loading="lazy" decoding="async">
      <span class="cmp__line" aria-hidden="true"><span>⟷</span></span>
      <span class="cmp__tag cmp__tag--l label">Wireframe</span>
      <span class="cmp__tag cmp__tag--r label">Final UI</span>
      <input v-model.number="pos" type="range" min="0" max="100" class="cmp__range" aria-label="拖曳比較線框與最終介面">
    </div>
    <figcaption class="label cmp__cap">Drag to compare — 拖曳比較線框與完稿</figcaption>
  </figure>
</template>

<style scoped>
.cmp__stage { position: relative; border: var(--bw) solid var(--c-fg); overflow: hidden; }
.cmp__stage img { width: 100%; display: block; }
.cmp__before { position: absolute; inset: 0; height: 100%; object-fit: cover; clip-path: inset(0 calc(100% - var(--pos)) 0 0); }
.cmp__line { position: absolute; top: 0; bottom: 0; left: var(--pos); width: var(--bw); background: var(--c-accent); transform: translateX(-50%); pointer-events: none; }
.cmp__line span {
  position: absolute; top: 50%; left: 50%; transform: translate(-50%, -50%);
  width: 48px; height: 48px; display: grid; place-items: center; background: var(--c-accent); border: var(--bw) solid var(--c-fg); font-weight: 700;
}
.cmp__tag { position: absolute; top: 12px; background: var(--charcoal); color: var(--warm-white); padding: 4px 8px; font-size: 11px; }
.cmp__tag--l { left: 12px; }
.cmp__tag--r { right: 12px; }
.cmp__range { position: absolute; inset: 0; width: 100%; height: 100%; opacity: 0; margin: 0; cursor: ew-resize; }
.cmp__stage:has(.cmp__range:focus-visible) { outline: 3px solid var(--c-accent); outline-offset: 3px; }
.cmp__cap { margin-top: 10px; color: var(--c-muted); }
</style>
