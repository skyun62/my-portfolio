// ─────────────────────────────────────────────
// 作品資料（Design Cases）：共 6 筆，每一筆都有自己完整的內容
//
// 怎麼填：
// - 只改引號 ' ' 裡面的字，引號、逗號、括號不要刪
// - 每一筆的 slug 是網址（/works/case-01），只能用小寫英文、數字和「-」，6 筆不能重複
//   改 slug 時，public/works/ 裡同名的資料夾也要一起改
// - 圖片放在 public/works/<slug>/，換成 .jpg / .png 時，把該筆 img(...) 裡的 .svg 改掉
//   img(slug, '檔名', 寬, 高, '圖片說明', '圖片下方的小字（可省略）')
// - tags 只能用 'Website'、'App'、'UX Research'、'Redesign'
// - 內容寫好後把 placeholder 改成 false，頁面上的「PLACEHOLDER」標記就會消失
// - 這裡的順序就是網站上顯示的順序
// - 文字要換行時，在想換行的地方打 \n（例如 '第一行\n第二行'），空一行就打 \n\n
//   summary、overview、background、challenges、process 的 text、final 的 text 都可以這樣換行
// - link 是 Year／Type／Duration 旁邊的按鈕：url 填完整網址（https:// 開頭），label 是按鈕上的字
//   url 留空 '' 或整行刪掉，按鈕就不會出現
// - detail（介面細節）可以放影片：把檔名換成 .mp4 或 .webm（例如 'detail.mp4'），會自動播放、靜音、循環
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
  link?: { label: string; url: string }
  tags: Tag[]
  summary: string
  cover: Img
  detail: Img // 顯示在 Overview 前面
  overview: string
  background: string
  challenges: string[]
  responsibilities?: string[] // 已不在頁面上顯示（My Role 區塊已移除）
  process: { step: string; title: string; text: string; image: Img }[]
  final: { wire: Img; ui: Img; text: string }
}

export const tags: Tag[] = ['Website', 'App', 'UX Research', 'Redesign']

const img = (slug: string, file: string, w: number, h: number, alt: string, caption?: string): Img => ({
  src: `/works/${slug}/${file}`, w, h, alt, caption
})

export const works: Work[] = [
  // ══ 第 1 筆 ══════════════════════════════════
  {
    // 基本資料
    slug: 'web-app-dashboard',
    placeholder: true,
    title: '文資導覽系統',
    type: 'Web Application',
    year: '2026',
    duration: '2.5個月',
    link: { label: '查看網站', url: 'https://skyun62.github.io/heritage-guide/' },
    tags: ['App'],
    role: ['Information Architecture', 'UI Design', 'Design System'],
    summary: '放一個後台、儀表板或 SaaS 介面案例。',
    cover: img('case-03', 'heritage-guide-cover-no-text.jpg', 1600, 1000, '文資導覽系統封面：網站首頁與 App 手機畫面'),

    // 介面細節（顯示在 Overview 前面，可放圖片或 .mp4 影片）
    detail: img('case-03', 'heritage-guide-web-demo.mp4', 1600, 1000, '介面細節', '【圖片下方的說明】'),

    // 01 專案概覽
    overview: '【專案概覽】用 2–3 句話說明：這是什麼產品或服務、給誰使用、這次專案要達成什麼。',

    // 02 背景
    background: '【背景】原本的狀況是什麼？為什麼現在需要做這個專案？',

    // 03 挑戰（可以增加或刪掉幾條）
    challenges: [
      '【挑戰 1】使用者遇到的主要問題，盡量具體描述情境。',
      '【挑戰 2】商業或技術上的限制，例如時程、預算、既有系統。',
      '【挑戰 3】專案中最難做決定的地方。'
    ],

    // 05 過程（每一步一段文字＋一張圖，可以增加或刪掉步驟）
    process: [
      {
        step: 'Discover',
        title: '【研究】你怎麼了解問題',
        text: '【說明】用了什麼方法（訪談、問卷、數據、競品分析），以及最重要的一個發現。',
        image: img('web-app-dashboard', 'research.svg', 1600, 1000, '研究整理', '【圖片下方的說明】')
      },
      {
        step: 'Define',
        title: '【架構】你怎麼整理資訊',
        text: '【說明】Sitemap 或使用流程的關鍵決定：什麼放前面、什麼拿掉，以及為什麼。',
        image: img('web-app-dashboard', 'architecture.svg', 1600, 1000, '資訊架構', '【圖片下方的說明】')
      },
      {
        step: 'Design',
        title: '設計思路',
        text: '【說明】線框階段測試了什麼、根據回饋改了什麼。',
        image: img('web-app-dashboard', 'app-section.mp4', 1600, 1200, 'App 操作示範影片：從附近地圖點選大稻埕霞海城隍廟，打開介紹並播放語音導覽', '照片：舟集 Boattoad（CC BY-SA 4.0）、Supanut Arunoprayote（CC BY 4.0），來源 Wikimedia Commons')
      }
    ],

    // 06 最終介面（wire＝線框、ui＝完稿，會做成左右對照）
    final: {
      wire: img('case-03', 'historyold.png', 1600, 1200, '線框'),
      ui: img('web-app-dashboard', 'final.svg', 1600, 1200, '完稿介面'),
      text: '【最終介面】挑 1–2 個最能代表成果的畫面，說明它解決了前面哪一個挑戰。'
    }
  },

  // ══ 第 2 筆 ══════════════════════════════════
  {
    // 基本資料
    slug: 'case-02',
    placeholder: true,
    title: 'Pandora in the cloud工藝筆記',
    type: 'Website Design',
    year: '2026',
    duration: '4個月',
    link: { label: '查看網站', url: 'https://skyun62.github.io/CloudBOX/' },
    tags: ['Website', 'UX Research'],
    role: ['User Flow', 'UI Design', 'Prototype'],
    summary: '源自於對玻璃藝術的喜愛，設計一個以玻璃藝術為主題的個人線上策展網站。',
    cover: img('case-02', 'cloudboxnew.png', 1905, 1112, '潘朵拉的雲端盒子'),

    // 介面細節（顯示在 Overview 前面，可放圖片或 .mp4 影片）
    detail: img('case-02', 'cloudbox.mp4', 1600, 1000, '介面細節', '創作的終極心法就是 大膽創作！'),

    // 01 專案概覽
    overview: '',

    // 02 背景
    background: '藉由這個專案，探索藝術與數位展示之間的可能性，作為未來承接藝術家及創作者網站設計專案的實際案例。 ',

    // 03 挑戰（可以增加或刪掉幾條）
    challenges: [
      '網紅的時代逐漸走向降匠人精神，藝術家及創作者的作品希望能被更多人看見',
      '分散的藝術作品與創作者資訊需要被整合',
  
    ],

    // 05 過程（每一步一段文字＋一張圖，可以增加或刪掉步驟）
    process: [
      {
        step: 'Define',
        title: '以藝術品視覺為中心，透過故事創造藝術氛圍的線上展示體驗',
        text: '透過作品影像與文字敘述，呈現藝術家的創作特色與故事。',
        image: img('case-02', 'cloudbox1.png', 1600, 1000, '資訊架構', '此為一個德國藝術家，我非常喜歡他的創作！')
      },
      {
        step: 'Design',
        title: '設計思路',
        text: '雲霧中總有驚喜發現！Logo與概念名為潘朵拉的雲端盒子，以古老神話傳說與雲朵意象結合，傳達「驚喜」！\n使用宙黑體（Zev Hei TC)作為主要字體，搭配簡單的線條與留白，呈現藝術品的精緻感。',
        image: img('case-02', 'cloudbox2.png', 1600, 1000, '線框', '當我們在思考時常以💭雲朵的意象來表達，這次的設計也以雲朵作為主視覺，並將雲朵與括號結合，呈現出雲霧中的總有驚喜發現。')
      }
    ],

    // 06 最終介面（wire＝線框、ui＝完稿，會做成左右對照）
    final: {
      wire: img('case-02', 'cloudold1.png', 1600, 1000, 'v1'),
      ui: img('case-02', 'cloudboxnew.png', 1600, 1000, 'v3'),
      text: '網站經歷過三次改良，原先只是單純的概念作品展示，後來重新思考了logo與意象，從字體與主視覺進行更新改版。'
    }
  },

  // ══ 第 3 筆 ══════════════════════════════════
  {
    // 基本資料
    slug: 'case-01',
    placeholder: true,
    title: 'Momento郵寄遊記',
    type: 'Website Design',
    year: '2026',
    duration: '3個月',
    link: { label: '查看網站', url: 'https://www.figma.com/proto/B6lDwWeRMmmC4qgdjlGxK2/%E9%83%B5%E5%AF%84?node-id=381-1109&t=BKfOetZHQs2dQV7P-1' },
    tags: ['Website', 'Redesign'],
    role: ['UX Research', 'Information Architecture', 'UI Design'],
    summary: '一款讓外國旅客在台灣旅途中記錄旅程、生成專屬明信片並寄回家鄉的個人化旅行記憶服務。',
    cover: img('case-01', 'momento.png', 1600, 1000, '台灣好行 封面'),

    // 介面細節（顯示在 Overview 前面，可放圖片或 .mp4 影片）
    detail: img('case-01', 'moto.mp4', 1600, 1000, '介面細節', '故事最後 外國賓客還是買了佳德鳳梨酥🍍看來美食還是外國人的台灣最愛！'),

    // 01 專案概覽
    overview: '',

    // 02 背景
    background: '在維運台灣好行網站的過程中，發現使用者在意遊程安排自由度、交通便利性、回憶獨特性。因此，我重新設計並改版，精準對應個人化旅行記憶服務。',

    // 03 挑戰（可以增加或刪掉幾條）
    challenges: [
      '現有網站定位模糊，觀光性質與固定公車路線資訊混在一起',
      '根據GA報告顯示，真實使用者為長者，最常使用的模組是公車時刻表，不過使用網頁查找公車實屬不易',
      '網站功能包含多語系，維運過程中仰賴人力維護，外國旅客時常看見缺漏資訊'
    ],

    // 04 負責內容（可以增加或刪掉幾條）
    responsibilities: [
      '實際去到台灣好行展覽地點，觀察使用者在現場的行為，並進行訪談與問卷調查',
      '將使用者的需求與痛點整理成資訊架構，並設計使用者流程與線框',
    
    ],

    // 05 過程（每一步一段文字＋一張圖，可以增加或刪掉步驟）
    process: [
      {
        step: 'Define',
        title: '捨棄客群兼融性，打造精準個人化旅程',
        text: '設計重點原則為補足現有的客群需求，將TA重新定調為初次來訪的外國旅客，捨棄「客群兼容性」，將核心功能提取出來並放大優勢。\n將公車站點等功能與安排行程分開，設計思路分為桌機版本與手機版本。',
        image: img('case-01', 'define.png', 1600, 1000, '資訊架構', '依照客群標籤 分層設計資訊架構')
      },
      {
        step: 'Design',
        title: '設計思路',
        text: '導覽層：包含單個景點、遊記，並設計篩選功能\n畫布層：將已儲存的物件排列組合成自己的行程\n輸出回饋層：以分享作為目的，輸出檔案並分享',
        image: img('case-01', 'thinkroad.png', 1600, 1000, '線框', '【圖片下方的說明】')
      }
    ],

    // 06 最終介面（wire＝線框、ui＝完稿，會做成左右對照）
    final: {
      wire: img('case-01', 'before.png', 1600, 1000, '線框'),
      ui: img('case-01', 'final.png', 1600, 1000, '完稿介面'),
      text: '左側為原先的網站設計，右側為重新設計後的網站介面，以使用者的真實文字敘述作為核心依據，讓編排遊程變成一件期待又不怕踩雷的事。'
    }
  },

  // ══ 第 4 筆 ══════════════════════════════════
  {
    // 基本資料
    slug: 'ux-audit',
    placeholder: true,
    title: '燈飾家具行',
    type: 'Product Optimization',
    year: '2026',
    duration: '4個月',
    link: { label: '查看網站', url: 'https://skyun62.github.io/CloudBOX/' },
    tags: ['UX Research', 'Redesign'],
    role: ['Heuristic Review', 'Usability Testing', 'UX Improvement'],
    summary: '放一個既有產品優化或體驗健檢案例。',
    cover: img('ux-audit', 'cover.svg', 1200, 1200, 'UX Audit 封面'),

    // 介面細節（顯示在 Overview 前面，可放圖片或 .mp4 影片）
    detail: img('ux-audit', 'detail.svg', 1600, 1000, '介面細節', '【圖片下方的說明】'),

    // 01 專案概覽
    overview: '【專案概覽】用 2–3 句話說明：這是什麼產品或服務、給誰使用、這次專案要達成什麼。',

    // 02 背景
    background: '【背景】原本的狀況是什麼？為什麼現在需要做這個專案？',

    // 03 挑戰（可以增加或刪掉幾條）
    challenges: [
      '【挑戰 1】使用者遇到的主要問題，盡量具體描述情境。',
      '【挑戰 2】商業或技術上的限制，例如時程、預算、既有系統。',
      '【挑戰 3】專案中最難做決定的地方。'
    ],

    // 05 過程（每一步一段文字＋一張圖，可以增加或刪掉步驟）
    process: [
      {
        step: 'Discover',
        title: '【研究】你怎麼了解問題',
        text: '【說明】用了什麼方法（訪談、問卷、數據、競品分析），以及最重要的一個發現。',
        image: img('ux-audit', 'research.svg', 1600, 1000, '研究整理', '【圖片下方的說明】')
      },
      {
        step: 'Define',
        title: '【架構】你怎麼整理資訊',
        text: '【說明】Sitemap 或使用流程的關鍵決定：什麼放前面、什麼拿掉，以及為什麼。',
        image: img('ux-audit', 'architecture.svg', 1600, 1000, '資訊架構', '【圖片下方的說明】')
      },
      {
        step: 'Design',
        title: '【線框】你怎麼驗證方向',
        text: '【說明】線框階段測試了什麼、根據回饋改了什麼。',
        image: img('ux-audit', 'wireframe.svg', 1600, 1000, '線框', '【圖片下方的說明】')
      }
    ],

    // 06 最終介面（wire＝線框、ui＝完稿，會做成左右對照）
    final: {
      wire: img('ux-audit', 'wireframe.svg', 1600, 1000, '線框'),
      ui: img('ux-audit', 'final.svg', 1600, 1000, '完稿介面'),
      text: '【最終介面】挑 1–2 個最能代表成果的畫面，說明它解決了前面哪一個挑戰。'
    }
  },

  // ══ 第 5 筆 ══════════════════════════════════
  {
    // 基本資料
    slug: 'case-05',
    placeholder: true,
    title: '衛福部採購稽核系統',
    type: 'System Design',
    year: '2025',
    duration: '8個月',
    link: { label: '此專案涉及專案機敏資料 恕不公開展示', url: 'https://skyun62.github.io/my-portfolio/' },
    tags: ['Website'],
    role: ['PM', 'UIUX'],
    summary: '參與深度需求挖掘與系統架構定義，針對不同行政層級設計「權限分流機制」，確保流程嚴謹且操作直覺。',
    cover: img('case-05', 'weifuboo1.jpg', 1600, 1000, '【案例 05 名稱】 封面'),

    // 介面細節（顯示在 Overview 前面，可放圖片或 .mp4 影片）
    detail: img('case-05', 'detail.svg', 1600, 1000, '介面細節', '示意圖僅供參考'),

    // 01 專案概覽
    overview: '',

    // 02 背景
    background: '因應環保節能減碳，與政府部門推動無紙化公文流程，將原本高度依賴紙本公文傳遞的採購稽核流程數位化。',

    // 03 挑戰（可以增加或刪掉幾條）
    challenges: [
      '案件類型繁多且資料量龐大，不同角色間的權限與操作需求差異高',
      '現有流程高度依賴紙本公文傳遞，導致案件處理時間長且追蹤困難',
      '系統涉及大量圖片、表格與案件狀態資訊，原有流程缺乏明確層級與順序，造成操作複雜度提高'
    ],

    // 05 過程（每一步一段文字＋一張圖，可以增加或刪掉步驟）
    process: [
      {
        step: 'Discover',
        title: '將業務專有名詞與流程再次定義 釐清使用者需求',
        text: '1. 需求討論過程中，非主要使用者角色參與決策，容易影響原定設計方向，透過流程圖釐清真正使用需求\n2. 業務專有名詞與流程定義未完全一致，造成跨角色溝通與理解落差\n3. 公文流程與外部 API 串接需配合既有行政程序，導致部分開發時程受限\n4. 案件狀態過度依賴人工確認，造成流程停滯與資訊同步困難',
        image: img('case-05', 'research.svg', 1600, 1000, '研究整理', '示意圖')
      },
      {
        step: 'Define',
        title: '多層級權限設計與資訊架構重整',
        text: '1.使用者皆為公務體系人員，需符合高度專業化的業務流程與術語使用情境\n2.涉及多角色、多層級權限設計（包含受稽核單位、稽核單位、稽查人員、考核委員、主副辦人員等）\n3.以無紙化為目標，將原有公文往返流程數位化並建立標準化作業流程',
        image: img('case-05', 'architecture.svg', 1600, 1000, '資訊架構', '示意圖')
      },
      {
        step: 'Design',
        title: '設計思路',
        text: '1. 參考既有採購稽核系統架構，分析共通流程並依據實際業務需求進行客製化調整，以有效收斂需求\n2. 建立表單與稽核流程頁面的元件規範，提升介面一致性，降低後續維護成本\n3. 重新梳理資訊架構、角色權限與案件流程，確保不同使用者皆能依照職責完成操作\n4. 將超過150個 UI 介面依照案件類型、功能模組與操作複雜程度分類，逐步完成狀態定義、畫面規劃與流程串接',
        image: img('case-05', 'weifuboo_road.jpg', 1600, 1000, '線框', '示意圖')
      }
    ],

    // 06 最終介面（wire＝線框、ui＝完稿，會做成左右對照）
    final: {
      wire: img('case-05', 'wireframe.svg', 1600, 1000, '線框'),
      ui: img('case-05', 'final.svg', 1600, 1000, '完稿介面'),
      text: '所有畫面皆使用Axure RP進行設計與雛形製作\n使用xmind進行思維導圖與資訊架構規劃\n使用Microsoft Visio進行流程規劃與邏輯推導\n下圖為示意圖，實際畫面因涉及專案機敏資料，恕不公開展示'
    }
  },

  // ══ 第 6 筆 ══════════════════════════════════
  {
    // 基本資料
    slug: 'case-06',
    placeholder: true,
    title: '【案例 06 名稱】',
    type: '【類型，例如 Mobile Application】',
    year: '2026',
    duration: '4個月',
    tags: ['App'],
    role: ['【負責範圍 1】', '【負責範圍 2】'],
    summary: '【用一句話說明這個案例】',
    cover: img('case-06', 'cover.svg', 1200, 1500, '【案例 06 名稱】 封面'),

    // 介面細節（顯示在 Overview 前面，可放圖片或 .mp4 影片）
    detail: img('case-06', 'detail.svg', 1600, 1000, '介面細節', '【圖片下方的說明】'),

    // 01 專案概覽
    overview: '【專案概覽】用 2–3 句話說明：這是什麼產品或服務、給誰使用、這次專案要達成什麼。',

    // 02 背景
    background: '【背景】原本的狀況是什麼？為什麼現在需要做這個專案？',

    // 03 挑戰（可以增加或刪掉幾條）
    challenges: [
      '【挑戰 1】使用者遇到的主要問題，盡量具體描述情境。',
      '【挑戰 2】商業或技術上的限制，例如時程、預算、既有系統。',
      '【挑戰 3】專案中最難做決定的地方。'
    ],

    // 05 過程（每一步一段文字＋一張圖，可以增加或刪掉步驟）
    process: [
      {
        step: 'Discover',
        title: '【研究】你怎麼了解問題',
        text: '【說明】用了什麼方法（訪談、問卷、數據、競品分析），以及最重要的一個發現。',
        image: img('case-06', 'research.svg', 1600, 1000, '研究整理', '【圖片下方的說明】')
      },
      {
        step: 'Define',
        title: '【架構】你怎麼整理資訊',
        text: '【說明】Sitemap 或使用流程的關鍵決定：什麼放前面、什麼拿掉，以及為什麼。',
        image: img('case-06', 'architecture.svg', 1600, 1000, '資訊架構', '【圖片下方的說明】')
      },
      {
        step: 'Design',
        title: '【線框】你怎麼驗證方向',
        text: '【說明】線框階段測試了什麼、根據回饋改了什麼。',
        image: img('case-06', 'wireframe.svg', 1600, 1000, '線框', '【圖片下方的說明】')
      }
    ],

    // 06 最終介面（wire＝線框、ui＝完稿，會做成左右對照）
    final: {
      wire: img('case-06', 'wireframe.svg', 1600, 1000, '線框'),
      ui: img('case-06', 'final.svg', 1600, 1000, '完稿介面'),
      text: '【最終介面】挑 1–2 個最能代表成果的畫面，說明它解決了前面哪一個挑戰。'
    }
  }
]

export const getWork = (slug: string) => works.find((w) => w.slug === slug)
