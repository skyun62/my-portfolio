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
  instagram: 'cloud62studio',
  url: 'https://skyun62.github.io/my-portfolio', // 上線後的網址，用於 SEO（結尾不要加 /；之後換自己的網域就改這裡）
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
    title: 'Website Audit｜網站健檢與評估',
    items: ['現況分析與問題診斷', '使用者體驗與介面檢視', '改善方案與優化建議'],
    note: '',
    cheese: '盤點現有網站架構、使用體驗與視覺呈現，找出目前存在的問題與改善機會',
    img: '/hero-grid/cheese1.jpg',
    tile: '/hero-grid/cheese1.jpg', tone: '#EADBC4'
  },
  {
    n: '02',
    title: 'Discovery & Strategy｜需求探索與策略規劃',
    items: ['需求訪談與資料蒐集', '品牌風格與視覺概念發想', '色彩、字體與設計主題定調', 'Moodboard 與視覺參考建立'],
    note: '',
    cheese: '透過需求訪談與前期調查，釐清品牌定位、目標客群與專案方向，建立清晰的設計策略。',
    img: '/hero-grid/cheese2.jpg',
    tile: '/hero-grid/cheese2.jpg', tone: '#D7C2A6'
  },
  {
    n: '03',
    title: 'Design & Prototyping｜介面設計與原型製作',
    items: ['資訊架構與 Wireframe', 'UI 介面與視覺設計', '互動流程與 Prototype', '設計提案與確認'],
    note: '',
    cheese: '將策略轉化為具體的視覺介面，從資訊架構到互動原型，逐步建立完整的網站體驗。',
    img: '/hero-grid/cheese3.jpg',
    tile: '/hero-grid/cheese3.jpg', tone: '#E2C3A6'
  },
  {
    n: '04',
    title: 'Development｜網站開發與建置',
    items: ['前端介面開發', '響應式網站建置（RWD）', '互動功能與模組整合'],
    note: '',
    cheese: '將設計稿轉化為實際可運作的網站，確保視覺呈現、互動功能與跨裝置體驗的一致性。',
    img: '/hero-grid/cheese4.jpg',
    tile: '/hero-grid/cheese4.jpg', tone: '#CDB79A'
  },
  {
    n: '05',
    title: 'QA & Deployment｜品質測試與部署',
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

// 服務分層：把上面六個方案分成三層，Services 區塊會依這裡分組顯示
// services = 這一層包含哪些方案（填上面的 n）；留空 [] 就不顯示卡片，改顯示 items 清單
// 不會影響首頁主視覺的起司格子（格子仍依照上面 services 的順序產生）
export const serviceTiers = [
  {
    key: 'core',
    no: '01',
    en: 'Core',
    zh: '核心服務',
    lead: '',
    desc: 'UX、UI 與網站設計：從健檢、需求釐清，一路做到可確認的設計稿。',
    services: ['01', '02', '03'],
    items: [] as string[]
  },
  {
    key: 'extend',
    no: '02',
    en: 'Extended',
    zh: '延伸服務',
    lead: '',
    desc: '前端開發、RWD 與部署上線：設計稿不用再轉手，做出來就是你看到的樣子。',
    services: ['04', '05', '06'],
    items: [] as string[]
  },
  {
    key: 'collab',
    no: '03',
    en: 'Collaboration',
    zh: '協作服務',
    lead: '',
    desc: '需要後端時，由我規劃需求、流程與介面，工程交給合作的後端夥伴，我負責兩邊的溝通。',
    services: [] as string[],
    items: ['後端系統', '資料庫', '複雜 API 串接']
  }
]

// ─────────────────────────────────────────────
// 得獎經歷：首頁 About 區塊的卡片、About 頁的時間軸都讀這裡（依日期排序）
// md    = 時間軸上的大字日期
// hot   = true 的獎項，名次會用橘色強調
// img   = 時間軸圓圈裡的照片，放到 public/about/awards/（建議正方形 600×600 以上）
//         目前的照片是從得獎海報裁下來的，解析度偏低，有原始照片可以直接換掉同名檔案
// link  = 報導或得獎公告網址（有的話時間軸會出現「看報導」）
// ─────────────────────────────────────────────
export const awards = [
  {
    date: '2022.05.28', md: '05.28',
    name: 'NTUE 校園創業競賽', group: '', rank: '潛力獎', hot: false,
    img: '/about/awards/ntue.jpg', alt: 'NTUE 校園創業競賽潛力獎獎狀', link: ''
  },
  {
    date: '2022.06.09', md: '06.09',
    name: '第十七屆戰國策全國創新創業競賽', group: '創新服務組', rank: '佳作', hot: false,
    img: '/about/awards/zgc.jpg', alt: '戰國策競賽頒獎現場合照', link: ''
  },
  {
    date: '2022.06.10', md: '06.10',
    name: '全國 SDGs 創新創意競賽', group: '創新產品組', rank: '季軍', hot: false,
    img: '/about/awards/sdgs.jpg', alt: 'SDGs 競賽市集擺攤，團隊與產品合照', link: ''
  },
  {
    date: '2022.06.16', md: '06.16',
    name: '中國醫大創意創新創生競賽', group: '永續智慧創新組', rank: '冠軍', hot: true,
    img: '/about/awards/cmu.jpg', alt: '中國醫藥大學競賽冠軍獎狀', link: ''
  },
  {
    date: '2022.06.27', md: '06.27',
    name: '雲科大 START UP 創新徵件計畫', group: '實踐組', rank: '入選・獲得資金', hot: false,
    img: '/about/awards/yuntech.jpg', alt: '雲科大 START UP 計畫入選團隊公告', link: ''
  },
  {
    date: '2022.08.27', md: '08.27',
    name: 'HSH 花蓮縣創新創業競賽', group: '指定題組', rank: '銀獎', hot: true,
    img: '/about/awards/hsh.jpg', alt: 'HERMON 參賽簡報封面「花中再現」',
    link: 'https://www.storm.mg/article/4494376'
  },
  {
    // 頒獎日期請確認：目前寫的是報導刊出日 2022/11/02
    date: '2022.11.02', md: '11.02',
    name: '第二屆台灣尤努斯創新獎', group: '社會組', rank: '佳作', hot: false,
    img: '', alt: '', link: 'https://www.centurynews.com.tw/news_content.php?id=18576'
  }
]

// About 頁「In the news」卡片（可以左右滑動，依這裡的順序排列）
// title   = 獎項名稱（卡片標題）
// date    = 日期；source = 來源（報導媒體或主辦單位）
// summary = 卡片上的簡介
// url     = 點卡片後開啟的連結；留空 '' 時卡片不會出現「Read more」
export const press = [
  {
    title: '第二屆台灣尤努斯創新獎｜社會組佳作',
    source: 'centurynews.com.tw',
    date: '2022.11.02',
    summary: '報導中國醫藥大學學生團隊的得獎成績，HERMON 以中草藥新興品牌拿下第二屆尤努斯創新獎社會組佳作。',
    url: 'https://www.centurynews.com.tw/news_content.php?id=18576'
  },
  {
    title: '全國 SDGs 創新創意競賽－創新產品組【季軍】',
    source: '官方得獎名單',
    date: '2022.06.10',
    summary: '德明財經科技大學主辦的全國 SDGs 競賽，HERMON 在創新產品組拿下季軍，也參加了市集擺攤。',
    url: 'https://academicntue.ntue.edu.tw/var/file/2/1002/img/19/209-3.pdf'
  },
  {
    title: '第十七屆戰國策全國創新創業競賽－創新服務組【佳作】',
    source: '中國醫藥大學',
    date: '2022.06.09',
    summary: '中國醫藥大學兩支學生團隊晉級決賽，在 33 個獎項中，HERMON 拿下創業構想類創新服務組佳作。',
    url: 'https://www.cmu.edu.tw/news_detail.php?id=5154'
  },
  {
    title: 'HSH 花蓮縣創新創業競賽－指定題組【銀獎】',
    source: '風傳媒',
    date: '2022.08.27',
    summary: '決賽與頒獎在花蓮美侖大飯店舉行，總獎金 60 萬元；HERMON 在這場拿下指定題組銀獎。',
    url: 'https://www.storm.mg/article/4494376'
  },
  {
    title: '雲科大 START UP IDF 創新創業輔導徵選計畫－實踐組【入選】',
    source: '雲科大 IDF',
    date: '2022.06.27',
    summary: '雲林科技大學 START UP IDF 計畫公布徵選結果，HERMON 入選實踐組，獲得創業輔導資金。',
    url: 'https://www.facebook.com/idfyuntech/posts/2022-start-upidf%E5%89%B5%E6%96%B0%E5%89%B5%E6%A5%AD%E8%BC%94%E5%B0%8E%E5%BE%B5%E9%81%B8%E8%A8%88%E7%95%AB-%E7%B5%90%E6%9E%9C%E5%87%BA%E7%88%90%E5%9B%89think-big-start-small-learn-fast%E5%AF%A6%E8%B8%90%E7%B5%84%E5%B3%B6%E9%AD%9A%E7%94%A2%E9%8A%B7%E7%8F%AD%E5%8D%B3%E6%99%82%E4%B8%80%E5%97%91herm/2304015929736939/'
  },
  {
    title: 'NTUE 校園創業競賽【潛力獎】',
    source: '國立臺北教育大學',
    date: '2022.05.28',
    summary: '國立臺北教育大學舉辦的校園創業競賽，HERMON 拿下潛力獎。',
    url: '' // 待補：你給的會議紀錄 PDF 列的是另一隊（微想宇宙）的潛力獎，沒有提到 HERMON
  },
  {
    title: '中國醫大創意創新創生競賽－永續智慧創新組【冠軍】',
    source: '中國醫大 I-Lab',
    date: '2022.06.16',
    summary: 'HERMON 以中草藥新興品牌提案，拿下中國醫藥大學創意創新創生競賽永續智慧創新組第一名。',
    url: 'https://ilab.cmu.edu.tw/news/124'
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
