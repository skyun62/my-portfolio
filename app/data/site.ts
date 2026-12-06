// ─────────────────────────────────────────────
// 全站個人資訊：改這裡就會更新整個網站
// ─────────────────────────────────────────────
export const site = {
  brand: 'Cloudstudio', // 個人品牌名稱（導覽列、頁尾）
  nameZh: 'SKY',
  role: 'Independent UI/UX Designer',
  tagline: 'Let’s find the new cheese together.',
  location: 'Taiwan',
  email: 'skyhuschi@gmail.com',
  instagram: 'cloudstudio.tw',
  url: 'https://yourname.com', // 上線後的網址，用於 SEO
  year: 2026
}

export const igUrl = `https://www.instagram.com/${site.instagram}/`
export const mailto = (subject = 'Hello', body = '') =>
  `mailto:${site.email}?subject=${encodeURIComponent(subject)}${body ? `&body=${encodeURIComponent(body)}` : ''}`

// 每個方案對應一種起司（cheese / cheeseZh / metaphor 可自由改）
// img  = Services 區塊裡的照片：放到 public/services/（建議直式 4:5，例如 1200×1500）
// tile = 首頁主視覺格子牆上的起司：放到 public/hero-grid/（白底 JPG 或去背 PNG / WebP）
// tone = 格子牆上這塊起司的底色（白底照片建議用淺色，深色會讓起司變暗）
// 首頁主視覺會依照這裡的順序產生格子，點格子會跳到對應的方案
export const services = [
  {
    n: '01',
    title: '01 Website Audit｜網站健檢與評估',
    items: ['現況分析與問題診斷', '使用者體驗與介面檢視', '改善方案與優化建議'],
    note: '',
    cheese: '盤點現有網站架構、使用體驗與視覺呈現，找出目前存在的問題與改善機會',
    img: '/hero-grid/cheese1.jpg',
    tile: '/hero-grid/cheese1.jpg', tone: '#EADBC4'
  },
  {
    n: '02',
    title: '02 Discovery & Strategy｜需求探索與策略規劃',
    items: ['需求訪談與資料蒐集', '品牌風格與視覺概念發想', '色彩、字體與設計主題定調', 'Moodboard 與視覺參考建立'],
    note: '',
    cheese: '透過需求訪談與前期調查，釐清品牌定位、目標客群與專案方向，建立清晰的設計策略。',
    img: '/hero-grid/cheese2.jpg',
    tile: '/hero-grid/cheese2.jpg', tone: '#D7C2A6'
  },
  {
    n: '03',
    title: '03 Design & Prototyping｜介面設計與原型製作',
    items: ['資訊架構與 Wireframe', 'UI 介面與視覺設計', '互動流程與 Prototype', '設計提案與確認'],
    note: '',
    cheese: '將策略轉化為具體的視覺介面，從資訊架構到互動原型，逐步建立完整的網站體驗。',
    img: '/hero-grid/cheese3.jpg',
    tile: '/hero-grid/cheese3.jpg', tone: '#E2C3A6'
  },
  {
    n: '04',
    title: '04 Development｜網站開發與建置',
    items: ['前端介面開發', '響應式網站建置（RWD）', '互動功能與模組整合', '必要的第三方服務串接'],
    note: '',
    cheese: '將設計稿轉化為實際可運作的網站，確保視覺呈現、互動功能與跨裝置體驗的一致性。',
    img: '/hero-grid/cheese4.jpg',
    tile: '/hero-grid/cheese4.jpg', tone: '#CDB79A'
  },
  {
    n: '05',
    title: '05 QA & Deployment｜品質測試與部署',
    items: ['功能與模組測試', '跨瀏覽器與裝置相容性測試', '問題修正與效能檢查', '網域、主機設定與正式部署'],
    note: '',
    cheese: '進行網站功能與跨裝置測試，確認系統運作正常，完成正式環境部署與上線準備。',
    img: '/hero-grid/cheese5.jpg',
    tile: '/hero-grid/cheese5.jpg', tone: '#E8D6C6'
  },
  {
    n: '06',
    title: 'Maintenance & Growth｜網站維運與優化',
    items: ['網站定期維護與更新', '內容與功能調整', '使用數據觀察與持續優化'],
    note: '',
    cheese: '網站上線並非服務的終點，持續關注網站運作狀況，依照實際需求進行維護與優化。',
    img: '/hero-grid/cheese6.jpg',
    tile: '/hero-grid/cheese6.jpg', tone: '#D2BFA4'
  }
]

// Contact 頁迷宮遊戲的老鼠圖片
// 換圖：把圖片放到 public/maze/，再改下面的檔名
// mouse        = 深色背景用（迷宮裡、開場與完成視窗）→ 淺色老鼠
// mouseOnLight = 淺色背景用（送出後的慶祝視窗）→ 深色老鼠
// 建議：去背 PNG / WebP / SVG、正方形、老鼠置中
// faces：圖片裡老鼠面向哪邊（'left' / 'right' / 'front'），遊戲會讓牠面向移動的方向
export const maze = {
  mouse: '/maze/mouse-light.png',
  mouseOnLight: '/maze/mouse-dark.png',
  faces: 'left' as 'left' | 'right' | 'front'
}

// Contact 表單與迷宮遊戲共用的選項（改這裡，兩邊會一起變）
export const timelines = ['盡快開始', '1 個月內', '1–3 個月內', '還在規劃']
export const budgets = ['NT$10,000 以下', 'NT$10,000–50,000', 'NT$50,000 以上', '還不確定']

export const skills = [
  'UX Research', 'UI Design', 'Figma', 'Information Architecture',
  'Prototyping', 'Web Design', 'HTML', 'CSS', 'JavaScript'
]
