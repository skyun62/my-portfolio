// ─────────────────────────────────────────────
// 作品資料
// 目前 4 筆都是「範本」：標題、文字與圖片都是佔位內容，請換成你的真實專案。
// 圖片放在 public/works/<slug>/，換成同檔名的 .jpg / .png / .webp 後，改下面的副檔名即可。
// 把 placeholder 改成 false，頁面上的「PLACEHOLDER」標記就會消失。
// ─────────────────────────────────────────────
export type Tag = 'Website' | 'App' | 'UX Research' | 'Redesign'

export interface Img { src: string; w: number; h: number; alt: string; caption?: string }

export interface Work {
  slug: string
  placeholder: boolean
  title: string
  type: string
  year: string
  role: string[]
  duration: string
  tags: Tag[]
  summary: string
  cover: Img
  overview: string
  background: string
  challenges: string[]
  responsibilities: string[]
  process: { step: string; title: string; text: string; image: Img }[]
  final: { wire: Img; ui: Img; detail: Img; text: string }
  reflection: string
  outcome: string
}

export const tags: Tag[] = ['Website', 'App', 'UX Research', 'Redesign']

const img = (slug: string, file: string, w: number, h: number, alt: string, caption?: string): Img => ({
  src: `/works/${slug}/${file}`, w, h, alt, caption
})

/** 範本專案：每個欄位的文字都是「該寫什麼」的提示 */
function template(slug: string, base: {
  title: string; type: string; tags: Tag[]; role: string[]; cover: [number, number]; hint: string
}): Work {
  return {
    slug,
    placeholder: true,
    title: base.title,
    type: base.type,
    year: '2026',
    role: base.role,
    duration: '[專案時程，例如 6 週]',
    tags: base.tags,
    summary: `【一句話】${base.hint}`,
    cover: img(slug, 'cover.svg', base.cover[0], base.cover[1], `${base.title} 封面示意圖`),
    overview: '【專案概覽】用 2–3 句話說明：這是什麼產品或服務、給誰使用、這次專案要達成什麼。',
    background: '【背景】客戶或產品原本的狀況是什麼？為什麼現在需要做這個專案？',
    challenges: [
      '【挑戰 1】使用者遇到的主要問題，盡量具體描述情境。',
      '【挑戰 2】商業或技術上的限制，例如時程、預算、既有系統。',
      '【挑戰 3】專案中最難做決定的地方。'
    ],
    responsibilities: [
      '【負責項目】例如：使用者訪談與研究整理',
      '【負責項目】例如：資訊架構與使用者流程',
      '【負責項目】例如：線框、UI 設計與原型',
      '【合作對象】例如：與 1 位 PM、2 位工程師協作'
    ],
    process: [
      { step: 'Discover', title: '【研究】你怎麼了解問題', text: '寫下你用了什麼方法（訪談、問卷、數據、競品分析），以及最重要的一個發現。', image: img(slug, 'research.svg', 1600, 1000, '研究整理示意圖', '替換成：訪談筆記、親和圖或研究摘要') },
      { step: 'Define', title: '【架構】你怎麼整理資訊', text: '說明 Sitemap 或使用者流程的關鍵決定：什麼被放前面、什麼被拿掉，以及為什麼。', image: img(slug, 'architecture.svg', 1600, 1000, '資訊架構示意圖', '替換成：Sitemap 或 User Flow') },
      { step: 'Design', title: '【線框】你怎麼驗證方向', text: '說明線框階段測試了什麼、根據回饋改了什麼。', image: img(slug, 'wireframe.svg', 1600, 1000, '線框示意圖', '替換成：低保真線框') }
    ],
    final: {
      wire: img(slug, 'wireframe.svg', 1600, 1000, '線框'),
      ui: img(slug, 'final.svg', 1600, 1000, '完稿介面'),
      detail: img(slug, 'detail.svg', 1600, 1000, '介面細節示意圖', '替換成：關鍵畫面或元件細節'),
      text: '【最終介面】挑 1–2 個最能代表成果的畫面，說明它解決了前面哪一個挑戰。'
    },
    reflection: '【反思】如果重來一次，你會做什麼不同的決定？這個專案讓你學到什麼？',
    outcome: '【成果】寫下真實發生的結果：上線狀態、客戶回饋或可驗證的數據。沒有數據也沒關係，誠實描述即可。'
  }
}

export const works: Work[] = [
  template('website-redesign', {
    title: 'Website Redesign',
    type: 'Website Design',
    tags: ['Website', 'Redesign'],
    role: ['UX Research', 'Information Architecture', 'UI Design'],
    cover: [1600, 1000],
    hint: '放一個網站設計或改版案例，說明它讓誰更容易完成什麼事。'
  }),
  template('mobile-app', {
    title: 'Mobile App',
    type: 'Mobile Application',
    tags: ['App', 'UX Research'],
    role: ['User Flow', 'UI Design', 'Prototype'],
    cover: [1200, 1500],
    hint: '放一個 App 設計案例，說明使用者靠它完成了什麼任務。'
  }),
  template('web-app-dashboard', {
    title: 'Web App Dashboard',
    type: 'Web Application',
    tags: ['App'],
    role: ['Information Architecture', 'UI Design', 'Design System'],
    cover: [1500, 1000],
    hint: '放一個後台、儀表板或 SaaS 介面案例。'
  }),
  template('ux-audit', {
    title: 'UX Audit',
    type: 'Product Optimization',
    tags: ['UX Research', 'Redesign'],
    role: ['Heuristic Review', 'Usability Testing', 'UX Improvement'],
    cover: [1200, 1200],
    hint: '放一個既有產品優化或體驗健檢案例。'
  })
]

export const getWork = (slug: string) => works.find((w) => w.slug === slug)
