<script setup lang="ts">
// 手繪線條風的老鼠頭（正面），用在 Contact 頁的開場、完成與慶祝畫面
// 顏色跟著 currentColor；--mouse-fill 是臉的底色；cheese = 旁邊放一塊起司
withDefaults(defineProps<{ cheese?: boolean }>(), { cheese: false })
</script>

<template>
  <svg class="ma" :viewBox="cheese ? '0 0 250 170' : '0 0 200 170'" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="6" stroke-linecap="round" stroke-linejoin="round">
    <g class="ma__ear ma__ear--l">
      <circle cx="52" cy="54" r="38" class="ma__fill" />
      <circle cx="52" cy="54" r="19" class="ma__inner" stroke="none" />
    </g>
    <g class="ma__ear ma__ear--r">
      <circle cx="148" cy="54" r="38" class="ma__fill" />
      <circle cx="148" cy="54" r="19" class="ma__inner" stroke="none" />
    </g>
    <ellipse cx="100" cy="104" rx="70" ry="60" class="ma__fill" />
    <circle cx="60" cy="122" r="10" class="ma__cheek" stroke="none" />
    <circle cx="140" cy="122" r="10" class="ma__cheek" stroke="none" />
    <g class="ma__eyes">
      <circle cx="76" cy="98" r="7" fill="currentColor" stroke="none" />
      <circle cx="124" cy="98" r="7" fill="currentColor" stroke="none" />
    </g>
    <ellipse cx="100" cy="122" rx="11" ry="8.5" class="ma__nose" stroke="none" />
    <path d="M90 138 Q100 146 110 138" stroke-width="4.5" />
    <g v-if="cheese" class="ma__cheese">
      <path d="M176 160 L244 160 L244 122 L176 146 Z" fill="#f6c445" stroke-width="5" />
      <path d="M176 146 L244 122 L222 104 Z" fill="#ffd96b" stroke-width="5" />
      <circle cx="196" cy="150" r="5" fill="#d79a1c" stroke="none" />
      <circle cx="224" cy="142" r="6" fill="#d79a1c" stroke="none" />
    </g>
  </svg>
</template>

<style scoped>
.ma { display: block; width: 100%; height: auto; overflow: visible; }
.ma__fill { fill: var(--mouse-fill, #0d0d0d); }
.ma__inner { fill: #ff8a5c; }
.ma__cheek { fill: #ff8a5c; opacity: 0.55; }
.ma__nose { fill: #ff4d00; }
.ma__ear--l { transform-origin: 70px 80px; animation: ma-ear-l 2.4s ease-in-out infinite; }
.ma__ear--r { transform-origin: 130px 80px; animation: ma-ear-r 2.4s ease-in-out infinite; }
.ma__eyes { transform-origin: 100px 98px; animation: ma-blink 4s infinite; }
@keyframes ma-ear-l { 0%, 70%, 100% { transform: rotate(0); } 80% { transform: rotate(-8deg); } 90% { transform: rotate(3deg); } }
@keyframes ma-ear-r { 0%, 70%, 100% { transform: rotate(0); } 80% { transform: rotate(8deg); } 90% { transform: rotate(-3deg); } }
@keyframes ma-blink { 0%, 92%, 100% { transform: scaleY(1); } 95% { transform: scaleY(0.1); } }
@media (prefers-reduced-motion: reduce) { .ma__ear--l, .ma__ear--r, .ma__eyes { animation: none; } }
</style>
