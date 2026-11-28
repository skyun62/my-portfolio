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
    title: 'UX Strategy',
    items: ['使用者體驗研究UX Research', '資訊結構Information Architecture', '使用者流程User Flow', '線稿Wireframe'],
    note: '',
    cheese: 'Emmental', cheeseZh: '艾曼塔', metaphor: '布滿孔洞的起司。先找出體驗裡的「洞」，再決定怎麼補。',
    img: '/hero-grid/cheese1.jpg',
    tile: '/hero-grid/cheese1.jpg', tone: '#EADBC4'
  },
  {
    n: '02',
    title: 'Digital Design',
    items: ['UI/UX Design', 'Website Design', 'Responsive Design', 'Interactive Prototype'],
    note: '',
    cheese: 'Camembert', cheeseZh: '卡門貝爾', metaphor: '外皮細緻、內裡柔軟。好看的外表，也要有好用的內在。',
    img: '/hero-grid/cheese2.jpg',
    tile: '/hero-grid/cheese2.jpg', tone: '#D7C2A6'
  },
  {
    n: '03',
    title: 'Product Experience',
    items: ['Web Application', 'Mobile Application', 'Existing Product Optimization', 'UX Improvement'],
    note: '從零打造新的 App，或讓已經上線的產品變得更好用。',
    cheese: 'Cheddar', cheeseZh: '切達', metaphor: '百搭又耐放，越陳越香。打造能長期使用、持續變好的產品。',
    img: '/hero-grid/cheese3.jpg',
    tile: '/hero-grid/cheese3.jpg', tone: '#E2C3A6'
  },
  {
    n: '04',
    title: 'UX Audit',
    items: ['Heuristic Review', 'Usability Testing', 'User Journey Review', 'Improvement Report'],
    note: '產品已經上線，但使用者卡關、轉換不如預期？先做一次體驗健檢，找出最該先改的地方。',
    cheese: 'Gorgonzola', cheeseZh: '古岡左拉', metaphor: '藍紋是熟成留下的痕跡。順著紋路，找出使用者卡住的地方。',
    img: '/hero-grid/cheese4.jpg',
    tile: '/hero-grid/cheese4.jpg', tone: '#CDB79A'
  },
  {
    n: '05',
    title: 'Design System',
    items: ['UI Kit', 'Component Library', 'Design Tokens', 'Usage Guidelines'],
    note: '把零散的畫面整理成一套規則，讓團隊之後做新功能更快、更一致。',
    cheese: 'Comté', cheeseZh: '康堤', metaphor: '熟成越久，結構越紮實。好的規範，讓產品越長越穩。',
    img: '/hero-grid/cheese5.jpg',
    tile: '/hero-grid/cheese5.jpg', tone: '#E8D6C6'
  },
  {
    n: '06',
    title: 'Product Planning',
    items: ['Requirement Analysis', 'Feature Prioritization', 'Product Spec', 'Design Handoff'],
    note: '想法還很模糊？用 PM 的方式把需求拆清楚、排好優先順序，再開始設計。',
    cheese: 'Valençay', cheeseZh: '瓦倫賽', metaphor: '灰色外皮包著潔白內裡。把模糊的想法，整理成清楚可執行的規格。',
    img: '/hero-grid/cheese6.jpg',
    tile: '/hero-grid/cheese6.jpg', tone: '#D2BFA4'
  }
]

export const skills = [
  'UX Research', 'UI Design', 'Figma', 'Information Architecture',
  'Prototyping', 'Web Design', 'HTML', 'CSS', 'JavaScript'
]
