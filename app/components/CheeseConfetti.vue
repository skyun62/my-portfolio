<script setup lang="ts">
// 起司彩帶：呼叫 fire() 會從畫面某一點噴出起司碎片（覆蓋整個視窗，不擋點擊）
// 使用者開啟「減少動態效果」時不播放
type P = { x: number; y: number; vx: number; vy: number; r: number; vr: number; s: number; wedge: boolean; c: string }
const COLORS = ['#f6c445', '#ffd96b', '#ff4d00', '#f3f0e8', '#d79a1c']
const cv = ref<HTMLCanvasElement>()
const on = ref(false)
let parts: P[] = []
let raf = 0
let last = 0
let dpr = 1

function fire(x?: number, y?: number, count = 120) {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
  on.value = true
  nextTick(() => {
    const c = cv.value
    if (!c) return
    dpr = Math.min(window.devicePixelRatio || 1, 2)
    c.width = innerWidth * dpr
    c.height = innerHeight * dpr
    const ox = x ?? innerWidth / 2
    const oy = y ?? innerHeight * 0.65
    for (let i = 0; i < count; i++) {
      const a = -Math.PI / 2 + (Math.random() - 0.5) * Math.PI * 0.95
      const sp = 520 + Math.random() * 760
      parts.push({
        x: ox, y: oy, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp,
        r: Math.random() * Math.PI, vr: (Math.random() - 0.5) * 12,
        s: 7 + Math.random() * 9, wedge: Math.random() < 0.65,
        c: COLORS[Math.floor(Math.random() * COLORS.length)]!
      })
    }
    if (!raf) { last = performance.now(); raf = requestAnimationFrame(tick) }
  })
}

function tick(t: number) {
  const c = cv.value
  const dt = Math.min((t - last) / 1000, 0.05)
  last = t
  if (!c) { raf = 0; return }
  const ctx = c.getContext('2d')!
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
  ctx.clearRect(0, 0, innerWidth, innerHeight)
  for (const p of parts) {
    p.vy += 1100 * dt
    p.vx *= 1 - 1.2 * dt
    p.vy *= 1 - 0.6 * dt
    p.x += p.vx * dt
    p.y += p.vy * dt
    p.r += p.vr * dt
    ctx.save()
    ctx.translate(p.x, p.y)
    ctx.rotate(p.r)
    ctx.fillStyle = p.c
    ctx.strokeStyle = '#171717'
    ctx.lineWidth = 1.5
    ctx.beginPath()
    if (p.wedge) { ctx.moveTo(-p.s, p.s * 0.5); ctx.lineTo(p.s, p.s * 0.5); ctx.lineTo(p.s * 0.6, -p.s * 0.6); ctx.closePath() } else ctx.arc(0, 0, p.s * 0.4, 0, Math.PI * 2)
    ctx.fill()
    if (p.wedge) ctx.stroke()
    ctx.restore()
  }
  parts = parts.filter((p) => p.y < innerHeight + 60)
  if (parts.length) raf = requestAnimationFrame(tick)
  else { raf = 0; on.value = false }
}

onBeforeUnmount(() => cancelAnimationFrame(raf))
defineExpose({ fire })
</script>

<template>
  <ClientOnly>
    <Teleport to="body">
      <canvas v-if="on" ref="cv" class="cc" aria-hidden="true" />
    </Teleport>
  </ClientOnly>
</template>

<style scoped>
.cc { position: fixed; inset: 0; width: 100vw; height: 100vh; pointer-events: none; z-index: 400; }
</style>
