// 3. Scroll Reveal：元素加上 v-reveal，進入視窗時才淡入。
// 一開始就在畫面內的元素不做動畫；開啟「減少動態」時完全不做動畫。
export default defineNuxtPlugin((nuxtApp) => {
  let io: IntersectionObserver | null = null
  const getIO = () => {
    if (!io) {
      io = new IntersectionObserver(
        (entries) => {
          entries.forEach((e) => {
            if (e.isIntersecting) {
              e.target.classList.add('is-in')
              io!.unobserve(e.target)
            }
          })
        },
        { rootMargin: '0px 0px -10% 0px' }
      )
    }
    return io
  }

  nuxtApp.vueApp.directive<HTMLElement, number | undefined>('reveal', {
    getSSRProps: () => ({}),
    mounted(el, binding) {
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
      if (el.getBoundingClientRect().top < window.innerHeight * 0.9) return
      el.classList.add('reveal')
      if (binding.value) el.style.transitionDelay = `${binding.value}ms`
      getIO().observe(el)
    },
    beforeUnmount(el) {
      io?.unobserve(el)
    }
  })
})
