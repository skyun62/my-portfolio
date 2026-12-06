<script setup lang="ts">
// ─────────────────────────────────────────────
// 黑暗迷宮找起司（Contact 頁的詢問小遊戲）
// 畫風：手繪粗線條的迷宮牆；老鼠是一張圖片（app/data/site.ts 的 maze.mouse），只看得到身邊一小圈。
// 版面：遊戲滿版；開場、問題、完成摘要都是蓋在迷宮上的彈跳視窗。
// 沿路有 5 塊起司碎片，每撿一塊會有小動畫，接著出現一個問題；
// 答案直接填進 Freelance inquiry 表單（共用 useInquiry 狀態）。
// 問題文字：下面的 questions；選項：app/data/site.ts 的 services / timelines / budgets
// ─────────────────────────────────────────────
import { services, timelines, budgets, maze } from '~/data/site'

// done：找到起司後按「檢查並寄出」；skip：不玩遊戲，直接填表
const emit = defineEmits<{ done: []; skip: [] }>()
const { form } = useInquiry()

type QKey = 'services' | 'name' | 'timeline' | 'budget' | 'message'
const questions: { key: QKey; n: string; en: string; q: string; hint: string }[] = [
  { key: 'services', n: '01', en: 'What do you need?', q: '你在找哪一種起司？', hint: '可複選，不確定也沒關係。' },
  { key: 'name', n: '02', en: 'Your name', q: '我該怎麼稱呼你？', hint: '名字、暱稱或公司名都可以。' },
  { key: 'timeline', n: '03', en: 'Timeline', q: '什麼時候想開始？', hint: '選一個最接近的。' },
  { key: 'budget', n: '04', en: 'Budget', q: '預算大概落在哪裡？', hint: '只是參考，之後可以再談。' },
  { key: 'message', n: '05', en: 'About the project', q: '最後一塊：說說你的專案。', hint: '這是什麼產品、現在卡在哪裡、希望做到什麼。' }
]
const yums = ['Yum!', 'Nice!', 'Cheesy!', 'Mmm!', 'Got it!']

// ── 迷宮資料 ──
const COLS = 9
const ROWS = 9
const START = { c: 4, r: 0 } // 入口：上方中間
const EXIT = { c: 6, r: ROWS - 1 } // 出口：下方偏右，起司在這裡
type Dir = 'n' | 'e' | 's' | 'w'
const DIRS: Record<Dir, { dc: number; dr: number; o: Dir; a: number }> = {
  n: { dc: 0, dr: -1, o: 's', a: -Math.PI / 2 },
  e: { dc: 1, dr: 0, o: 'w', a: 0 },
  s: { dc: 0, dr: 1, o: 'n', a: Math.PI / 2 },
  w: { dc: -1, dr: 0, o: 'e', a: Math.PI }
}
type Cell = Record<Dir, boolean> // true = 有牆

function rng(seed: number) {
  return () => {
    seed = (seed + 0x6d2b79f5) | 0
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

function build(seed: number) {
  const rand = rng(seed)
  const g: Cell[][] = Array.from({ length: ROWS }, () => Array.from({ length: COLS }, () => ({ n: true, e: true, s: true, w: true })))
  const seen = g.map((row) => row.map(() => false))
  const stack: [number, number][] = [[START.c, START.r]]
  seen[START.r]![START.c] = true
  while (stack.length) {
    const [c, r] = stack[stack.length - 1]!
    const opts = (Object.keys(DIRS) as Dir[]).filter((d) => {
      const nc = c + DIRS[d].dc, nr = r + DIRS[d].dr
      return nc >= 0 && nr >= 0 && nc < COLS && nr < ROWS && !seen[nr]![nc]
    })
    if (!opts.length) { stack.pop(); continue }
    const d = opts[Math.floor(rand() * opts.length)]!
    const nc = c + DIRS[d].dc, nr = r + DIRS[d].dr
    g[r]![c]![d] = false
    g[nr]![nc]![DIRS[d].o] = false
    seen[nr]![nc] = true
    stack.push([nc, nr])
  }
  const prev = new Map<string, string>()
  const q: [number, number][] = [[START.c, START.r]]
  const key = (c: number, r: number) => `${c},${r}`
  prev.set(key(START.c, START.r), '')
  while (q.length) {
    const [c, r] = q.shift()!
    if (c === EXIT.c && r === EXIT.r) break
    for (const d of Object.keys(DIRS) as Dir[]) {
      if (g[r]![c]![d]) continue
      const nc = c + DIRS[d].dc, nr = r + DIRS[d].dr
      if (prev.has(key(nc, nr))) continue
      prev.set(key(nc, nr), key(c, r))
      q.push([nc, nr])
    }
  }
  const path: { c: number; r: number }[] = []
  let k = key(EXIT.c, EXIT.r)
  while (k) { const [c, r] = k.split(',').map(Number); path.unshift({ c: c!, r: r! }); k = prev.get(k)! }
  return { g, path, rand }
}

// 每次進來都是新迷宮，路徑至少要有一定長度，問題才不會擠在一起
function newMaze() {
  let best = build(Math.floor(Math.random() * 1e9))
  for (let i = 0; i < 40 && best.path.length < 30; i++) {
    const m = build(Math.floor(Math.random() * 1e9))
    if (m.path.length > best.path.length) best = m
  }
  return best
}

// 手繪感：把同一條直線上的牆合併成長線，每個交點與線段中點都微微歪一點
type Stroke = { pts: { x: number; y: number }[]; bend: number[] }
function makeStrokes(g: Cell[][], rand: () => number): Stroke[] {
  const jit = Array.from({ length: COLS + 1 }, () => Array.from({ length: ROWS + 1 }, () => ({ x: (rand() - 0.5) * 0.07, y: (rand() - 0.5) * 0.07 })))
  const v = (c: number, r: number) => ({ x: c + jit[c]![r]!.x, y: r + jit[c]![r]!.y })
  const out: Stroke[] = []
  const push = (pts: { x: number; y: number }[]) => out.push({ pts, bend: pts.slice(1).map(() => (rand() - 0.5) * 0.12) })
  for (let r = 0; r <= ROWS; r++) {
    let run: { x: number; y: number }[] | null = null
    for (let c = 0; c < COLS; c++) {
      const has = r === 0 ? g[0]![c]!.n && c !== START.c : r === ROWS ? g[ROWS - 1]![c]!.s && c !== EXIT.c : g[r]![c]!.n
      if (has) { if (!run) run = [v(c, r)]; run.push(v(c + 1, r)) } else if (run) { push(run); run = null }
    }
    if (run) push(run)
  }
  for (let c = 0; c <= COLS; c++) {
    let run: { x: number; y: number }[] | null = null
    for (let r = 0; r < ROWS; r++) {
      const has = c === COLS ? g[r]![COLS - 1]!.e : g[r]![c]!.w
      if (has) { if (!run) run = [v(c, r)]; run.push(v(c, r + 1)) } else if (run) { push(run); run = null }
    }
    if (run) push(run)
  }
  return out
}

// ── 遊戲狀態 ──
// intro 開場 → play 走迷宮 → got 撿到起司（播動畫）→ ask 回答 → … → win 找到大起司（慶祝）→ done 摘要
type Phase = 'intro' | 'play' | 'got' | 'ask' | 'win' | 'done'
const phase = ref<Phase>('intro')
const got = ref<boolean[]>(questions.map(() => false)) // 已回答
const taken = questions.map(() => false) // 已從迷宮撿走（畫面用）
const asking = ref(0)
const askErr = ref('')
const collected = computed(() => got.value.filter(Boolean).length)
const live = ref('')

let grid: Cell[][] = []
let strokes: Stroke[] = []
let checkpoints: { c: number; r: number; q: number }[] = []
const visited = new Set<string>()

const stage = ref<HTMLElement>()
const cv = ref<HTMLCanvasElement>()
const askCard = ref<HTMLElement>()
const doneCard = ref<HTMLElement>()
const confetti = ref<{ fire: (x?: number, y?: number, n?: number) => void }>()

// 動畫用（不需要 reactive）
let pos = { c: START.c, r: START.r }
let draw = { x: START.c, y: START.r }
let facing: Dir = 's'
let queued: Dir | null = null // 移動途中按下的下一步（只記一步）
let moving = false
let light = 1.25
let reveal = 0
let hopT = -9 // 上次撿到起司的時間（秒）
let walkT = 0
let clock = 0
let raf = 0
let W = 0
let dpr = 1
let fog: HTMLCanvasElement | null = null
let reduce = false
let timer: ReturnType<typeof setTimeout> | undefined
type Crumb = { x: number; y: number; vx: number; vy: number; life: number; r: number; vr: number; s: number }
let crumbs: Crumb[] = []
let rings: { x: number; y: number; t: number }[] = []
let floats: { x: number; y: number; t: number; text: string }[] = []

function reset() {
  const m = newMaze()
  grid = m.g
  strokes = makeStrokes(m.g, m.rand)
  const L = m.path.length
  checkpoints = questions.map((_, i) => {
    const p = m.path[Math.round((L - 1) * (i + 1) / (questions.length + 1))]!
    return { c: p.c, r: p.r, q: i }
  })
  got.value = questions.map(() => false)
  taken.fill(false)
  pos = { ...START }
  draw = { x: START.c, y: START.r }
  facing = 's'
  lastH = maze.faces === 'right' ? 1 : -1
  queued = null
  moving = false
  light = 1.25
  reveal = 0
  hopT = -9
  crumbs = []; rings = []; floats = []
  visited.clear()
  visited.add(`${START.c},${START.r}`)
}

function start() {
  phase.value = 'play'
  live.value = '遊戲開始。用方向鍵移動，找到 5 塊起司碎片，最後抵達終點。'
  nextTick(() => stage.value?.focus({ preventScroll: true }))
}

function replay() {
  clearTimeout(timer)
  reset()
  start()
}

const vibrate = (p: number | number[]) => { try { navigator.vibrate?.(p) } catch {} }

// ── 移動 ──

function tryStep(d: Dir) {
  if (phase.value !== 'play' || moving) return false
  facing = d
  if (d === 'e') lastH = 1
  else if (d === 'w') lastH = -1
  if (grid[pos.r]![pos.c]![d]) return false
  pos = { c: pos.c + DIRS[d].dc, r: pos.r + DIRS[d].dr }
  moving = true
  if (reduce) { draw = { x: pos.c, y: pos.r }; arrive() }
  return true
}

function arrive() {
  moving = false
  visited.add(`${pos.c},${pos.r}`)
  const cp = checkpoints.find((p) => p.c === pos.c && p.r === pos.r && !taken[p.q])
  if (cp) { pickUp(cp); return }
  if (pos.c === EXIT.c && pos.r === EXIT.r && collected.value === questions.length) { win(); return }
  // 每次只走一格：移動途中有按下一步才接著走那一步
  if (queued) { const d = queued; queued = null; tryStep(d) }
}

// 撿到起司碎片：老鼠跳一下、碎屑噴出、光圈擴散，然後才出現問題
function pickUp(cp: { c: number; r: number; q: number }) {
  queued = null
  taken[cp.q] = true
  phase.value = 'got'
  hopT = clock
  const x = cp.c + 0.5, y = cp.r + 0.5
  rings.push({ x, y, t: 0 })
  floats.push({ x, y, t: 0, text: yums[cp.q % yums.length]! })
  for (let i = 0; i < 14; i++) {
    const a = (i / 14) * Math.PI * 2 + Math.random() * 0.4
    const sp = 1.4 + Math.random() * 1.6
    crumbs.push({ x, y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp, life: 1, r: Math.random() * 6, vr: (Math.random() - 0.5) * 10, s: 0.07 + Math.random() * 0.06 })
  }
  vibrate(25)
  timer = setTimeout(() => openAsk(cp.q), reduce ? 0 : 700)
}

// 走一格（鍵盤、方向鈕、滑動都用這個）
function run(d: Dir) {
  if (phase.value !== 'play') return
  if (moving) { queued = d; return }
  tryStep(d)
}

// 手機方向鈕：按一下走一格
function padDown(d: Dir, e: PointerEvent) {
  e.preventDefault()
  run(d)
}

const KEYS: Record<string, Dir> = {
  ArrowUp: 'n', ArrowRight: 'e', ArrowDown: 's', ArrowLeft: 'w',
  w: 'n', d: 'e', s: 's', a: 'w', W: 'n', D: 'e', S: 's', A: 'w'
}
function onKey(e: KeyboardEvent) {
  if (e.target !== stage.value) return
  if (phase.value === 'intro' && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); start(); return }
  const d = KEYS[e.key]
  if (!d || phase.value !== 'play') return
  e.preventDefault()
  if (e.repeat) return // 按住不放不會連續走，每按一次走一格
  run(d)
}

let touch: { x: number; y: number } | null = null
function onTouchStart(e: TouchEvent) {
  const t = e.touches[0]
  if (t) touch = { x: t.clientX, y: t.clientY }
}
function onTouchEnd(e: TouchEvent) {
  const t = e.changedTouches[0]
  if (!touch || !t) return
  const dx = t.clientX - touch.x, dy = t.clientY - touch.y
  touch = null
  if (Math.max(Math.abs(dx), Math.abs(dy)) < 20) return
  run(Math.abs(dx) > Math.abs(dy) ? (dx > 0 ? 'e' : 'w') : (dy > 0 ? 's' : 'n'))
}

// ── 問題 ──
function openAsk(i: number) {
  asking.value = i
  askErr.value = ''
  phase.value = 'ask'
  live.value = `撿到第 ${i + 1} 塊起司：${questions[i]!.q}`
  // 手機上不自動跳出鍵盤，避免畫面被推走
  const touchDevice = window.matchMedia('(hover: none)').matches
  nextTick(() => askCard.value?.querySelector<HTMLElement>(touchDevice ? '.cm__chip, .cm__btn' : 'input, textarea, .cm__chip, .cm__btn')?.focus({ preventScroll: true }))
}

function answer() {
  const q = questions[asking.value]!
  if (q.key === 'message' && !form.value.message.trim()) {
    askErr.value = '最後這塊需要一點描述，才能幫你找到適合的起司。'
    askCard.value?.querySelector<HTMLElement>('textarea')?.focus()
    return
  }
  if (q.key === 'services' && !form.value.services.length) form.value.unsure = true
  got.value[asking.value] = true
  phase.value = 'play'
  ;(document.activeElement as HTMLElement | null)?.blur?.()
  live.value = `已收集 ${collected.value} 塊。${collected.value === questions.length ? '前往出口找起司吧！' : '繼續往前走。'}`
  nextTick(() => stage.value?.focus({ preventScroll: true }))
}

function pick(field: 'timeline' | 'budget', v: string) {
  form.value[field] = v
  answer()
}

function toggleService(t: string) {
  const s = form.value.services
  form.value.services = s.includes(t) ? s.filter((x) => x !== t) : [...s, t]
  form.value.unsure = false
}
function chooseUnsure() {
  form.value.services = []
  form.value.unsure = true
}

// 找到大起司：老鼠開心跳、迷宮亮起、彩帶
function win() {
  queued = null
  phase.value = 'win'
  hopT = clock
  live.value = '找到起司了！'
  vibrate([30, 60, 30, 60, 60])
  const rect = cv.value?.getBoundingClientRect()
  if (rect) {
    const pad = rect.width * 0.05, cell = (rect.width - pad * 2) / COLS
    confetti.value?.fire(rect.left + pad + (EXIT.c + 0.5) * cell, rect.top + pad + (EXIT.r + 0.5) * cell, 140)
  }
  for (let i = 0; i < 24; i++) {
    const a = Math.random() * Math.PI * 2, sp = 1.5 + Math.random() * 2.5
    crumbs.push({ x: EXIT.c + 0.5, y: EXIT.r + 0.5, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp, life: 1.3, r: 0, vr: (Math.random() - 0.5) * 10, s: 0.08 + Math.random() * 0.08 })
  }
  rings.push({ x: EXIT.c + 0.5, y: EXIT.r + 0.5, t: 0 })
  timer = setTimeout(finish, reduce ? 0 : 1500)
}

function finish() {
  phase.value = 'done'
  live.value = '你的答案已經填進表單。'
  nextTick(() => doneCard.value?.querySelector<HTMLElement>('.cm__btn')?.focus({ preventScroll: true }))
}

// ── 繪圖 ──
const C = { bg: '#0d0d0d', line: '#f3f0e8', cheese: '#f6c445', cheese2: '#ffd96b', hole: '#d79a1c', nose: '#ff4d00', ear: '#ff8a5c' }

// 手繪風起司：粗線外框＋孔洞
function cheese(ctx: CanvasRenderingContext2D, x: number, y: number, s: number, lw: number) {
  ctx.save()
  ctx.translate(x, y)
  ctx.lineJoin = 'round'; ctx.lineCap = 'round'
  ctx.lineWidth = lw; ctx.strokeStyle = C.bg
  ctx.beginPath()
  ctx.moveTo(-s, s * 0.55); ctx.lineTo(s, s * 0.55); ctx.lineTo(s, -s * 0.2); ctx.lineTo(-s, s * 0.1); ctx.closePath()
  ctx.fillStyle = C.cheese; ctx.fill(); ctx.stroke()
  ctx.beginPath()
  ctx.moveTo(-s, s * 0.1); ctx.lineTo(s, -s * 0.2); ctx.lineTo(s * 0.5, -s * 0.62); ctx.closePath()
  ctx.fillStyle = C.cheese2; ctx.fill(); ctx.stroke()
  ctx.fillStyle = C.hole
  for (const [hx, hy, hr] of [[-0.45, 0.32, 0.13], [0.25, 0.2, 0.16], [0.68, 0.36, 0.09]] as const) {
    ctx.beginPath(); ctx.arc(hx * s, hy * s, hr * s, 0, Math.PI * 2); ctx.fill()
  }
  ctx.restore()
}

// 老鼠圖片：路徑在 app/data/site.ts 的 maze.mouse，換圖不用改這裡
const mouseSrc = asset(maze.mouse)
let mouseImg: HTMLImageElement | null = null
let lastH: -1 | 1 = maze.faces === 'right' ? 1 : -1 // 最後一次左右移動的方向（-1 左、1 右）
function drawMouse(ctx: CanvasRenderingContext2D, x: number, y: number, size: number, d: Dir, bob: number) {
  ctx.save()
  ctx.translate(x, y)
  if (maze.faces === 'front') {
    ctx.rotate(DIRS[d].dc * 0.12 + bob * 0.05)
  } else {
    // 側面圖：往上走鼻子抬起、往下走鼻子朝下；左右走會轉向
    const tilt = d === 'n' ? -0.3 : d === 's' ? 0.3 : 0
    ctx.rotate(tilt * lastH + bob * 0.05)
    const imgDir = maze.faces === 'right' ? 1 : -1
    if (lastH !== imgDir) ctx.scale(-1, 1)
  }
  const img = mouseImg
  if (img && img.complete && img.naturalWidth) {
    const k = size / Math.max(img.naturalWidth, img.naturalHeight)
    const w = img.naturalWidth * k, h = img.naturalHeight * k
    ctx.drawImage(img, -w / 2, -h / 2, w, h)
  } else {
    // 圖片還沒載入或路徑錯誤時，先畫一個圓點
    ctx.fillStyle = '#ddd7cc'
    ctx.beginPath(); ctx.arc(0, 0, size * 0.35, 0, Math.PI * 2); ctx.fill()
  }
  ctx.restore()
}

function resize() {
  const el = cv.value
  if (!el) return
  W = el.clientWidth
  dpr = Math.min(window.devicePixelRatio || 1, 2)
  el.width = fog!.width = Math.round(W * dpr)
  el.height = fog!.height = Math.round(W * dpr)
}

let last = 0
function frame(t: number) {
  raf = requestAnimationFrame(frame)
  const el = cv.value
  if (!el || !W) return
  const dt = Math.min((t - last) / 1000, 0.05)
  last = t
  clock += dt

  if (moving) {
    walkT += dt
    const sp = 8.5 * dt
    const dx = pos.c - draw.x, dy = pos.r - draw.y
    const dist = Math.hypot(dx, dy)
    if (dist <= sp) { draw = { x: pos.c, y: pos.r }; arrive() } else { draw.x += (dx / dist) * sp; draw.y += (dy / dist) * sp }
  }
  const lightTarget = 1.25 + taken.filter(Boolean).length * 0.3
  light += (lightTarget - light) * Math.min(1, dt * 4)
  if (phase.value === 'win' || phase.value === 'done') reveal = Math.min(1, reveal + dt * (reduce ? 10 : 0.9))

  const ctx = el.getContext('2d')!
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
  const pad = W * 0.05
  const cell = (W - pad * 2) / COLS
  const lw = Math.max(3, cell * 0.11)
  const X = (c: number) => pad + c * cell
  const Y = (r: number) => pad + r * cell

  // 跳躍：撿到起司跳一次；找到大起司連跳
  const since = clock - hopT
  const celebrating = phase.value === 'win' || phase.value === 'done'
  let hop = 0
  if (!reduce) {
    if (celebrating) hop = Math.abs(Math.sin(since * 7)) * Math.max(0, 1 - since / 3)
    else if (since < 0.5) hop = Math.sin((since / 0.5) * Math.PI)
  }
  const cx = X(draw.x + 0.5), cy = Y(draw.y + 0.5) - hop * cell * 0.25

  ctx.fillStyle = C.bg
  ctx.fillRect(0, 0, W, W)

  // 牆：手繪粗線
  ctx.strokeStyle = C.line
  ctx.lineWidth = lw
  ctx.lineCap = 'round'
  ctx.lineJoin = 'round'
  ctx.beginPath()
  for (const s of strokes) {
    const p0 = s.pts[0]!
    ctx.moveTo(X(p0.x), Y(p0.y))
    for (let i = 1; i < s.pts.length; i++) {
      const a = s.pts[i - 1]!, b = s.pts[i]!
      const mx = (a.x + b.x) / 2, my = (a.y + b.y) / 2
      const nx = -(b.y - a.y), ny = b.x - a.x // 垂直方向
      const k = s.bend[i - 1]!
      ctx.quadraticCurveTo(X(mx + nx * k), Y(my + ny * k), X(b.x), Y(b.y))
    }
  }
  ctx.stroke()

  // 起司碎片、終點起司
  const pulse = reduce ? 0.6 : 0.5 + 0.5 * Math.sin(t / 380)
  for (const p of checkpoints) {
    if (taken[p.q]) continue
    const bob = reduce ? 0 : Math.sin(t / 420 + p.q) * cell * 0.04
    cheese(ctx, X(p.c + 0.5), Y(p.r + 0.5) + bob, cell * 0.22, lw * 0.5)
  }
  const allGot = collected.value === questions.length
  ctx.globalAlpha = allGot || celebrating ? 1 : 0.5
  cheese(ctx, X(EXIT.c + 0.5), Y(EXIT.r + 0.5) + (allGot && !reduce ? Math.sin(t / 300) * cell * 0.05 : 0), cell * 0.34, lw * 0.6)
  ctx.globalAlpha = 1

  // 影子＋老鼠頭
  if (hop > 0) {
    ctx.fillStyle = 'rgba(0,0,0,0.5)'
    ctx.beginPath(); ctx.ellipse(X(draw.x + 0.5), Y(draw.y + 0.5) + cell * 0.12, cell * 0.22 * (1 - hop * 0.3), cell * 0.07, 0, 0, Math.PI * 2); ctx.fill()
  }
  const bob = reduce ? 0 : Math.sin(moving ? walkT * 16 : clock * 2.5) * (moving ? 1 : 0.4)
  const squash = 1 + hop * 0.15
  ctx.save()
  ctx.translate(cx, cy); ctx.scale(squash, squash); ctx.translate(-cx, -cy)
  drawMouse(ctx, cx, cy, cell * 0.92, facing, bob)
  ctx.restore()

  // 撿起司特效：碎屑、光圈、浮字（以格為單位，視窗縮放也不會跑掉）
  for (const r of rings) r.t += dt
  rings = rings.filter((r) => r.t < 0.6)
  for (const r of rings) {
    const p = r.t / 0.6
    ctx.strokeStyle = `rgba(246,196,69,${1 - p})`
    ctx.lineWidth = lw * 0.6 * (1 - p) + 1
    ctx.beginPath(); ctx.arc(X(r.x), Y(r.y), cell * (0.2 + p * 0.9), 0, Math.PI * 2); ctx.stroke()
  }
  for (const k of crumbs) {
    k.life -= dt * 1.4
    k.x += k.vx * dt; k.y += k.vy * dt
    k.vx *= 1 - 3 * dt; k.vy *= 1 - 3 * dt
    k.r += k.vr * dt
  }
  crumbs = crumbs.filter((k) => k.life > 0)
  for (const k of crumbs) {
    ctx.save()
    ctx.globalAlpha = Math.min(1, k.life)
    ctx.translate(X(k.x), Y(k.y)); ctx.rotate(k.r)
    const s = k.s * cell
    ctx.fillStyle = C.cheese
    ctx.beginPath(); ctx.moveTo(-s, s * 0.5); ctx.lineTo(s, s * 0.5); ctx.lineTo(s * 0.5, -s * 0.6); ctx.closePath(); ctx.fill()
    ctx.restore()
  }

  // 黑暗：只留小老鼠身邊一圈，走過的路留下微光
  if (reveal < 1) {
    const f = fog!.getContext('2d')!
    f.setTransform(dpr, 0, 0, dpr, 0, 0)
    f.globalCompositeOperation = 'source-over'
    f.clearRect(0, 0, W, W)
    f.fillStyle = `rgba(4,4,4,${0.985 * (1 - reveal)})`
    f.fillRect(0, 0, W, W)
    f.globalCompositeOperation = 'destination-out'
    f.fillStyle = 'rgba(0,0,0,0.22)'
    for (const v of visited) {
      const [c, r] = v.split(',').map(Number)
      f.fillRect(X(c!), Y(r!), cell, cell)
    }
    const flash = since < 0.6 && !celebrating ? (1 - since / 0.6) * 0.8 : 0 // 撿到時視野閃亮一下
    const R = (light + flash) * cell * (1 + reveal * 6)
    const lx = X(draw.x + 0.5), ly = Y(draw.y + 0.5)
    const g = f.createRadialGradient(lx, ly, 0, lx, ly, R)
    g.addColorStop(0, 'rgba(0,0,0,1)')
    g.addColorStop(0.55, 'rgba(0,0,0,0.9)')
    g.addColorStop(1, 'rgba(0,0,0,0)')
    f.fillStyle = g
    f.beginPath(); f.arc(lx, ly, R, 0, Math.PI * 2); f.fill()
    ctx.drawImage(fog!, 0, 0, W, W)

    if (phase.value !== 'intro') {
      ctx.globalCompositeOperation = 'lighter'
      const glow = (x: number, y: number, r: number, a: number) => {
        const gg = ctx.createRadialGradient(x, y, 0, x, y, r)
        gg.addColorStop(0, `rgba(246,196,69,${a})`)
        gg.addColorStop(1, 'rgba(246,196,69,0)')
        ctx.fillStyle = gg
        ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill()
      }
      const nextCp = checkpoints.find((p) => !taken[p.q])
      if (nextCp) glow(X(nextCp.c + 0.5), Y(nextCp.r + 0.5), cell * (0.35 + pulse * 0.15), 0.35 + pulse * 0.25)
      glow(X(EXIT.c + 0.5), Y(EXIT.r + 0.5), cell * (0.45 + pulse * 0.2), allGot ? 0.5 + pulse * 0.3 : 0.18)
      ctx.globalCompositeOperation = 'source-over'
    }
  }

  // 浮字（畫在黑暗上面）
  for (const fl of floats) fl.t += dt
  floats = floats.filter((fl) => fl.t < 0.9)
  for (const fl of floats) {
    const p = fl.t / 0.9
    ctx.globalAlpha = p < 0.7 ? 1 : 1 - (p - 0.7) / 0.3
    ctx.font = `700 ${Math.round(cell * 0.32)}px 'Space Grotesk', system-ui, sans-serif`
    ctx.textAlign = 'center'
    ctx.lineWidth = 4; ctx.strokeStyle = C.bg; ctx.fillStyle = C.cheese
    const fy = Y(fl.y) - cell * (0.5 + p * 0.6)
    ctx.strokeText(fl.text, X(fl.x), fy); ctx.fillText(fl.text, X(fl.x), fy)
    ctx.globalAlpha = 1
  }
}

let ro: ResizeObserver | null = null
const clearHeld = () => { queued = null }
onMounted(() => {
  reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  fog = document.createElement('canvas')
  mouseImg = new Image()
  mouseImg.decoding = 'async'
  mouseImg.src = mouseSrc
  reset()
  resize()
  ro = new ResizeObserver(resize)
  ro.observe(cv.value!)
  window.addEventListener('blur', clearHeld)
  raf = requestAnimationFrame(frame)
  // 開發模式測試用（上線版本不會有）
  if (import.meta.dev) (window as any).__maze = { grid: () => grid, pos: () => pos, cps: () => checkpoints, exit: EXIT, jump: (c: number, r: number) => { pos = { c, r }; draw = { x: c, y: r }; arrive() } }
})
onBeforeUnmount(() => {
  cancelAnimationFrame(raf)
  clearTimeout(timer)
  ro?.disconnect()
  window.removeEventListener('blur', clearHeld)
})

const summary = computed(() => [
  ['需求', form.value.services.length ? form.value.services.join('、') : '還不確定'],
  ['稱呼', form.value.name || '—'],
  ['時程', form.value.timeline || '還不確定'],
  ['預算', form.value.budget || '還不確定']
])
const status = computed(() => {
  if (phase.value === 'win' || phase.value === 'done') return '找到起司了，答案都整理好了。'
  if (phase.value === 'got') return '撿到一塊！'
  if (phase.value === 'ask') return '恭喜你找到了它。'
  if (collected.value === questions.length) return '快到了go！'
  return '沿著光走，下一塊起司就在前面。'
})
</script>

<template>
  <section class="cm theme-dark" :class="`is-${phase}`" aria-label="找起司小遊戲">
    <!-- 上方資訊列：標題、進度條、直接填表 -->
    <header class="cm__hud">
      <p class="cm__brand"><span class="label cm__kick">Lost your cheese?</span><span class="display cm__mini">Let's find it<span class="cm__dot">.</span></span></p>
      <div class="cm__prog" :class="{ 'is-hidden': phase === 'intro' }">
        <div class="cm__bar" role="progressbar" aria-label="收集進度" aria-valuemin="0" :aria-valuemax="questions.length" :aria-valuenow="collected">
          <span v-for="(q, i) in questions" :key="q.n + (got[i] ? '-got' : '')" class="cm__seg" :class="{ 'is-got': got[i], 'is-now': (phase === 'ask' || phase === 'got') && asking === i }" />
        </div>
        <p class="zh cm__status" aria-hidden="true">{{ status }}</p>
      </div>
      <button v-if="phase !== 'intro' && phase !== 'done' && phase !== 'win'" type="button" class="cm__skip label" @click="emit('skip')">直接填寫表單 →</button>
      <span v-else class="cm__skip-ph" aria-hidden="true" />
    </header>

    <!-- 迷宮（滿版置中） -->
    <div
      ref="stage"
      class="cm__stage"
      tabindex="0"
      role="application"
      aria-label="黑暗迷宮。用方向鍵或 WASD 移動老鼠。"
      @keydown="onKey"
      @touchstart.passive="onTouchStart"
      @touchend="onTouchEnd"
    >
      <canvas ref="cv" class="cm__cv" aria-hidden="true" />
      <div v-if="phase === 'intro'" class="cm__start" aria-hidden="true">
        <span class="label">start here</span>
        <svg viewBox="0 0 24 32" width="22" height="30"><path d="M12 30 C12 30 3 18 3 11 a9 9 0 0 1 18 0 C21 18 12 30 12 30 Z" fill="#f6c445" stroke="#0d0d0d" stroke-width="2.5" stroke-linejoin="round" /><circle cx="12" cy="11" r="3.5" fill="#0d0d0d" /></svg>
      </div>
    </div>

    <!-- 手機方向鈕：按一下走一格 -->
    <div class="cm__pad" :class="{ 'is-off': phase !== 'play' }" aria-label="方向鈕">
      <button
        v-for="d in (['n', 'w', 's', 'e'] as const)" :key="d" type="button" class="cm__dir" :class="`cm__dir--${d}`"
        :aria-label="{ n: '往上', w: '往左', s: '往下', e: '往右' }[d]"
        @pointerdown="padDown(d, $event)"
        @keydown.enter.prevent="run(d)" @keydown.space.prevent="run(d)" @contextmenu.prevent
      >
        <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M12 19 V6 M6 11 L12 5 L18 11" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" /></svg>
      </button>
    </div>

    <!-- 彈跳視窗：開場／問題／完成，都蓋在迷宮正中間，視線不用離開遊戲 -->
    <Transition name="cm-modal">
      <div v-if="phase === 'intro' || phase === 'ask' || phase === 'done'" class="cm__modal" :class="`cm__modal--${phase}`">
        <!-- 開場 -->
        <div v-if="phase === 'intro'" class="cm__card cm__card--intro" role="dialog" aria-labelledby="cm-title">
          <div class="cm__face"><img :src="mouseSrc" alt="" width="400" height="400"></div>
          <p class="label cm__accent">Lost your cheese?</p>
          <h1 id="cm-title" class="display cm__title">Let's find it<span class="cm__dot">.</span></h1>
          <p class="zh cm__text">還沒想好沒關係，一起來找看看吧！</p>
          <div class="cm__choices">
            <button type="button" class="cm__btn cm__btn--ghost" @click="emit('skip')">直接填寫表單</button>
            <button type="button" class="cm__btn" @click="start">開始找起司 <span aria-hidden="true">→</span></button>
            
          </div>
          <p class="label cm__keys">約 1 分鐘 · 電腦用方向鍵 · 手機用滑動或方向鈕</p>
        </div>

        <!-- 問題 -->
        <div v-else-if="phase === 'ask'" :key="`q${asking}`" ref="askCard" class="cm__card" role="dialog" aria-modal="true" aria-labelledby="cm-q">
          <div class="cm__card-head">
            <svg class="cm__crumb" viewBox="0 0 40 28" aria-hidden="true"><path d="M3 24 L37 24 L37 10 L3 19 Z" fill="#f6c445" stroke="#0d0d0d" stroke-width="2.5" stroke-linejoin="round" /><path d="M3 19 L37 10 L28 3 Z" fill="#ffd96b" stroke="#0d0d0d" stroke-width="2.5" stroke-linejoin="round" /><circle cx="12" cy="20" r="2" fill="#d79a1c" /><circle cx="26" cy="18" r="2.6" fill="#d79a1c" /></svg>
            <div class="cm__bar cm__bar--sm" aria-hidden="true">
              <span v-for="(q, i) in questions" :key="q.n" class="cm__seg" :class="{ 'is-got': got[i], 'is-now': asking === i }" />
            </div>
            <span class="label cm__accent">{{ questions[asking]!.en }}</span>
          </div>
          <h2 id="cm-q" class="cm__q zh">{{ questions[asking]!.q }}</h2>
          <p class="cm__hint zh">{{ questions[asking]!.hint }}</p>

          <template v-if="questions[asking]!.key === 'services'">
            <div class="cm__chips">
              <button
                v-for="s in services" :key="s.n" type="button" class="cm__chip"
                :aria-pressed="form.services.includes(s.title)" @click="toggleService(s.title)"
              >{{ s.title }}</button>
              <button type="button" class="cm__chip" :aria-pressed="!form.services.length && form.unsure" @click="chooseUnsure">Not sure yet</button>
            </div>
            <div class="cm__actions"><button type="button" class="cm__btn cm__btn--wide" @click="answer">收下這塊 <span aria-hidden="true">→</span></button></div>
          </template>

          <template v-else-if="questions[asking]!.key === 'name'">
            <form class="cm__inline" @submit.prevent="answer">
              <input v-model="form.name" class="cm__input" type="text" autocomplete="name" enterkeyhint="done" placeholder="怎麼稱呼你？" aria-label="你的名字">
              <button type="submit" class="cm__btn">收下 <span aria-hidden="true">→</span></button>
            </form>
            <button type="button" class="cm__link label" @click="answer">先跳過</button>
          </template>

          <template v-else-if="questions[asking]!.key === 'timeline'">
            <div class="cm__chips cm__chips--list">
              <button v-for="o in timelines" :key="o" type="button" class="cm__chip" :aria-pressed="form.timeline === o" @click="pick('timeline', o)">{{ o }}</button>
            </div>
          </template>

          <template v-else-if="questions[asking]!.key === 'budget'">
            <div class="cm__chips cm__chips--list">
              <button v-for="o in budgets" :key="o" type="button" class="cm__chip" :aria-pressed="form.budget === o" @click="pick('budget', o)">{{ o }}</button>
            </div>
          </template>

          <template v-else>
            <textarea v-model="form.message" class="cm__input cm__ta" rows="4" placeholder="你在找什麼起司？" aria-label="專案描述" :aria-invalid="!!askErr" aria-describedby="cm-err" />
            <p id="cm-err" class="cm__err" role="alert">{{ askErr }}</p>
            <div class="cm__actions"><button type="button" class="cm__btn cm__btn--wide" @click="answer">收下最後一塊 <span aria-hidden="true">→</span></button></div>
          </template>
        </div>

        <!-- 完成 -->
        <div v-else ref="doneCard" class="cm__card cm__card--done" role="dialog" aria-modal="true" aria-labelledby="cm-done">
          <div class="cm__face cm__face--done"><img :src="mouseSrc" alt="" width="400" height="400"></div>
          <span class="label cm__accent">Cheese found ✓</span>
          <h2 id="cm-done" class="cm__q zh">找到起司了！</h2>
          <dl class="cm__sum">
            <template v-for="[k, v] in summary" :key="k"><dt class="label">{{ k }}</dt><dd>{{ v }}</dd></template>
          </dl>
          <p class="cm__hint zh">答案已經填進表單，檢查一下就可以寄出。</p>
          <div class="cm__actions">
            <button type="button" class="cm__btn cm__btn--wide" @click="emit('done')">檢查並寄出 <span aria-hidden="true">→</span></button>
            <button type="button" class="cm__link label" @click="replay">再玩一次</button>
          </div>
        </div>
      </div>
    </Transition>

    <CheeseConfetti ref="confetti" />
    <p class="sr-only" aria-live="polite">{{ live }}</p>
  </section>
</template>

<style scoped>
/* 滿版遊戲：上方資訊列＋正中間的大迷宮，彈跳視窗蓋在迷宮上 */
.cm {
  --cheese: #f6c445;
  --hud: 72px;
  --sz: min(calc(100svh - var(--nav-h) - var(--hud) - 40px), calc(100vw - 2 * var(--gutter)));
  position: relative;
  height: calc(100svh - var(--nav-h)); min-height: 520px;
  background: #0d0d0d; color: var(--c-fg);
  display: grid; grid-template-rows: var(--hud) 1fr; justify-items: center; align-items: center;
  padding: 0 var(--gutter) 20px;
  overflow: hidden;
}

.cm__hud { width: 100%; height: var(--hud); display: grid; grid-template-columns: 1fr auto 1fr; align-items: center; gap: 20px; }
.cm__brand { display: flex; align-items: baseline; gap: 14px; margin: 0; min-width: 0; }
.cm__kick { color: var(--c-muted); }
.cm__mini { font-size: 22px; white-space: nowrap; }
.cm__dot { color: var(--cheese); }
.cm__prog { width: min(40vw, 380px); display: grid; gap: 6px; justify-items: center; transition: opacity 0.3s; }
.cm__prog.is-hidden { opacity: 0; visibility: hidden; }
.cm__status { color: var(--c-muted); font-size: 13px; text-align: center; min-height: 1.4em; }
.cm.is-got .cm__status { color: var(--cheese); font-weight: 700; }
.cm__skip, .cm__skip-ph { justify-self: end; }
.cm__skip { background: none; border: 0; padding: 8px 0; color: var(--c-muted); text-decoration: underline; text-underline-offset: 3px; }
.cm__skip:hover { color: var(--c-fg); }

/* 進度條：5 段，回答一題亮一段 */
.cm__bar { width: 100%; display: grid; grid-template-columns: repeat(5, 1fr); gap: 6px; }
.cm__seg { position: relative; height: 10px; border-radius: 999px; background: rgba(243, 240, 232, 0.14); overflow: hidden; }
.cm__seg::after { content: ''; position: absolute; inset: 0; background: var(--cheese); transform: scaleX(0); transform-origin: left; }
.cm__seg.is-got { animation: cm-seg 0.5s var(--ease) 0.1s; }
.cm__seg.is-got::after { transform: scaleX(1); animation: cm-fill 0.5s var(--ease); }
.cm__seg.is-now { box-shadow: inset 0 0 0 2px var(--cheese); animation: cm-now 1.2s ease-in-out infinite; }
@keyframes cm-fill { from { transform: scaleX(0); } }
@keyframes cm-seg { 40% { transform: scaleY(1.8); } }
@keyframes cm-now { 50% { opacity: 0.45; } }
.cm__bar--sm { width: 90px; gap: 4px; }
.cm__bar--sm .cm__seg { height: 6px; }

.cm__stage { width: var(--sz); position: relative; border-radius: 24px; overflow: hidden; outline: none; touch-action: none; -webkit-user-select: none; user-select: none; -webkit-tap-highlight-color: transparent; }
.cm__stage:focus, .cm__stage:focus-visible { outline: none; box-shadow: none; }
.cm__cv { display: block; width: 100%; aspect-ratio: 1; }
.cm__start { position: absolute; left: 50%; top: 4px; transform: translateX(-50%); display: grid; justify-items: center; gap: 2px; color: var(--cheese); pointer-events: none; }
.cm__start .label { font-size: 11px; font-weight: 700; background: #0d0d0d; padding: 2px 8px; border-radius: 999px; }

/* 彈跳視窗 */
.cm__modal { position: absolute; inset: 0; z-index: 20; display: grid; place-items: center; padding: 20px; background: rgba(0, 0, 0, 0.35); }
.cm__modal--intro { background: rgba(0, 0, 0, 0.55); }
.cm__card {
  position: relative; width: min(100%, 480px); max-height: calc(100% - 16px); overflow: auto; overscroll-behavior: contain; scrollbar-width: none;
  display: grid; gap: 12px; padding: 24px; border-radius: 26px;
  background: #1a1a1a; border: 2.5px solid var(--cheese); box-shadow: 0 30px 80px rgba(0, 0, 0, 0.6), 6px 6px 0 var(--cheese);
}
.cm__card--intro, .cm__card--done { justify-items: center; text-align: center; padding-top: 18px; }
.cm__face { width: 120px; }
.cm__face img { display: block; width: 100%; height: auto; object-fit: contain; }
.cm__face--done { animation: cm-dance 0.9s var(--ease) 2; }
@keyframes cm-dance { 30% { transform: translateY(-10px) rotate(-4deg); } 60% { transform: translateY(0) rotate(3deg); } }
.cm__accent { color: var(--cheese); }
.cm__title { font-size: clamp(36px, 5vw, 56px); line-height: 0.95; }
.cm__text { color: var(--c-muted); font-size: 15px; line-height: 1.7; }
.cm__choices { display: flex; flex-wrap: wrap; justify-content: center; gap: 10px; width: 100%; margin-top: 4px; }
.cm__choices .cm__btn { flex: 1 1 160px; }
.cm__keys { color: var(--c-muted); font-size: 11px; }

.cm__card-head { display: flex; align-items: center; gap: 10px; flex-wrap: wrap; }
.cm__crumb { width: 34px; height: 24px; animation: cm-wiggle 0.6s var(--ease); }
@keyframes cm-wiggle { 30% { transform: rotate(-14deg) scale(1.2); } 60% { transform: rotate(8deg); } }
.cm__q { font-size: clamp(20px, 2vw, 26px); font-weight: 700; }
.cm__hint { color: var(--c-muted); font-size: 14px; margin-top: -4px; }

.cm__btn { display: inline-flex; align-items: center; justify-content: center; gap: 8px; min-height: 48px; border-radius: 999px; padding: 12px 22px; font-weight: 700; font-size: 15px; background: var(--cheese); color: #171717; border: 2.5px solid var(--cheese); transition: background 0.2s, color 0.2s, border-color 0.2s, transform 0.1s; }
.cm__btn:hover { background: #fff; border-color: #fff; }
.cm__btn:active { transform: translateY(1px) scale(0.98); }
.cm__btn--ghost { background: transparent; color: var(--c-fg); border-color: rgba(243, 240, 232, 0.5); }
.cm__btn--ghost:hover { background: var(--c-fg); color: #171717; border-color: var(--c-fg); }
.cm__btn--wide { width: 100%; }
.cm__btn:focus-visible, .cm__chip:focus-visible, .cm__skip:focus-visible, .cm__link:focus-visible, .cm__dir:focus-visible { outline: 2px solid var(--c-focus); outline-offset: 2px; }
.cm__chips { display: flex; flex-wrap: wrap; gap: 8px; }
.cm__chips--list { display: grid; grid-template-columns: 1fr 1fr; }
.cm__chip { min-height: 44px; border-radius: 999px; padding: 9px 15px; font-size: 14px; font-weight: 600; background: transparent; color: var(--c-fg); border: 2px solid rgba(243, 240, 232, 0.3); transition: background 0.2s, border-color 0.2s, color 0.2s, transform 0.1s; }
.cm__chip:hover { border-color: var(--cheese); }
.cm__chip:active { transform: scale(0.97); }
.cm__chip[aria-pressed='true'] { background: var(--cheese); border-color: var(--cheese); color: #171717; }
.cm__chip[aria-pressed='true']::before { content: '✓ '; }
.cm__inline { display: flex; gap: 8px; }
.cm__input { flex: 1; min-width: 0; width: 100%; min-height: 48px; border-radius: 14px; padding: 12px 14px; font-size: 16px; background: #0d0d0d; color: var(--c-fg); border: 2px solid rgba(243, 240, 232, 0.3); }
.cm__input:focus-visible { outline: none; border-color: var(--cheese); box-shadow: 0 0 0 3px rgba(246, 196, 69, 0.2); }
.cm__ta { resize: vertical; line-height: 1.6; }
.cm__err { color: var(--cheese); font-size: 13px; font-weight: 600; }
.cm__err:empty { display: none; }
.cm__actions { display: grid; justify-items: center; gap: 8px; width: 100%; }
.cm__link { justify-self: center; background: none; border: 0; padding: 6px 0; color: var(--c-muted); text-decoration: underline; text-underline-offset: 3px; }
.cm__link:hover { color: var(--c-fg); }
.cm__sum { display: grid; grid-template-columns: auto 1fr; gap: 6px 14px; margin: 0; font-size: 15px; text-align: left; width: 100%; padding: 12px 14px; border-radius: 14px; background: #0d0d0d; }
.cm__sum dt { color: var(--c-muted); padding-top: 2px; }
.cm__sum dd { margin: 0; }

.cm__card::-webkit-scrollbar { display: none; }

/* 彈跳進出場 */
.cm-modal-enter-active, .cm-modal-leave-active { transition: opacity 0.25s var(--ease); }
.cm-modal-enter-active .cm__card { transition: transform 0.45s cubic-bezier(0.34, 1.56, 0.64, 1); }
.cm-modal-leave-active .cm__card { transition: transform 0.2s var(--ease); }
.cm-modal-enter-from, .cm-modal-leave-to { opacity: 0; }
.cm-modal-enter-from .cm__card { transform: scale(0.8) translateY(16px); }
.cm-modal-leave-to .cm__card { transform: scale(0.95); }

/* 手機方向鈕 */
.cm__pad { display: none; grid-template-columns: repeat(3, 64px); grid-template-rows: repeat(2, 56px); gap: 8px; justify-content: center; transition: opacity 0.2s; touch-action: none; }
.cm__pad.is-off { opacity: 0.3; pointer-events: none; }
.cm__dir { display: grid; place-items: center; border-radius: 16px; border: 2.5px solid rgba(243, 240, 232, 0.35); background: #1a1a1a; color: var(--c-fg); -webkit-tap-highlight-color: transparent; -webkit-user-select: none; user-select: none; -webkit-touch-callout: none; transition: background 0.1s, transform 0.1s; }
.cm__dir:active { background: var(--cheese); color: #171717; border-color: var(--cheese); transform: scale(0.95); }
.cm__dir--n { grid-column: 2; grid-row: 1; }
.cm__dir--w { grid-column: 1; grid-row: 2; }
.cm__dir--w svg { transform: rotate(-90deg); }
.cm__dir--s { grid-column: 2; grid-row: 2; }
.cm__dir--s svg { transform: rotate(180deg); }
.cm__dir--e { grid-column: 3; grid-row: 2; }
.cm__dir--e svg { transform: rotate(90deg); }

/* 觸控大螢幕（平板）也顯示方向鈕 */
@media (hover: none) and (min-width: 901px) {
  .cm { --sz: min(calc(100svh - var(--nav-h) - var(--hud) - 180px), calc(100vw - 2 * var(--gutter))); grid-template-rows: var(--hud) 1fr auto; }
  .cm__pad { display: grid; }
}

/* 手機：上方資訊列兩行，迷宮撐滿寬度，下方方向鈕 */
@media (max-width: 900px) {
  .cm {
    --hud: 64px;
    --sz: max(240px, min(calc(100vw - 2 * var(--gutter)), calc(100svh - var(--nav-h) - var(--hud) - 170px)));
    grid-template-rows: var(--hud) auto auto; align-content: start; row-gap: 14px;
    height: auto; min-height: calc(100svh - var(--nav-h));
    padding-bottom: calc(16px + env(safe-area-inset-bottom));
  }
  .cm__hud { grid-template-columns: 1fr auto; grid-template-rows: auto auto; gap: 6px 12px; align-content: center; }
  .cm__brand { grid-column: 1; }
  .cm__kick { display: none; }
  .cm__mini { font-size: 18px; }
  .cm__skip, .cm__skip-ph { grid-column: 2; grid-row: 1; font-size: 11px; padding: 0; }
  .cm__prog { grid-column: 1 / -1; width: 100%; }
  .cm__status { display: none; }
  .cm__stage { border-radius: 20px; }
  .cm__pad { display: grid; }
  .cm.is-intro .cm__pad { visibility: hidden; }
  .cm__modal { position: fixed; top: var(--nav-h); z-index: 80; padding: 14px; }
  .cm__card { padding: 20px 18px; border-radius: 22px; max-height: calc(100svh - var(--nav-h) - 28px); box-shadow: 0 30px 80px rgba(0, 0, 0, 0.6), 4px 4px 0 var(--cheese); }
  .cm__face { width: 96px; }
  .cm__q { font-size: 20px; }
}

@media (prefers-reduced-motion: reduce) {
  .cm-modal-enter-active .cm__card, .cm-modal-leave-active .cm__card { transition: none; }
  .cm__seg.is-now, .cm__seg.is-got, .cm__seg.is-got::after, .cm__crumb, .cm__face--done { animation: none; }
}
</style>
