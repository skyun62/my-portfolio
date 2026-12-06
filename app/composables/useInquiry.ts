// Contact 頁共用狀態：迷宮遊戲收集到的答案會寫進這裡，表單直接讀同一份資料
export function useInquiry() {
  const form = useState('inquiry-form', () => ({
    name: '',
    services: [] as string[], // 可複選
    unsure: false, // 選了 Not sure yet
    timeline: '',
    budget: '',
    message: ''
  }))
  // 玩完迷宮（或按「跳過遊戲」）之後才解鎖表單
  const unlocked = useState('inquiry-unlocked', () => false)
  return { form, unlocked }
}
