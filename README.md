# YOUR NAME — Portfolio（THE EXPERIMENTAL DESIGNER）

Nuxt 4 + Vue 3。只用到 Nuxt 本身，沒有額外的動畫或 UI 套件。

## 第一次執行

```bash
npm install
npm run dev
```

打開 http://localhost:3000

## 要改的地方

| 檔案 | 內容 |
| --- | --- |
| `app/data/site.ts` | 品牌名稱、Email、Instagram、上線網址、服務項目、技能標籤 |
| `app/data/works.ts` | 作品資料（目前 4 筆都是範本，文字是「該寫什麼」的提示） |
| `public/works/<slug>/` | 作品圖片（目前是示意圖，換成同名檔案即可） |
| `public/portrait.svg` | 個人照片（換成 .jpg 後，搜尋 `portrait.svg` 改路徑） |
| `public/og.png` | 分享到社群時的預覽圖（1200×630） |
| `app/pages/about.vue` | 關於我完整頁的文字 |
| `app/assets/css/main.css` | 顏色、字型等 Design Tokens |

作品資料裡的 `placeholder: true` 改成 `false`，頁面上的 PLACEHOLDER 標記就會消失。

## 色彩與質感系統

色碼與質感素材只寫在 `app/assets/css/main.css` 的 `:root`。元件只用語意化變數（`--c-bg`、`--c-fg`、`--c-muted`、`--c-rule`、`--c-accent` 等）。

區塊加上 `theme-dark`、`theme-light` 或 `theme-orange`，就會整組切換背景、文字、邊框與互動色。首頁節奏：

Hero 深 → Introduction 淺 → Services 深 → Works 深 →（淺色跑馬燈）→ Process 深 → About 淺 → Contact 橘 → Footer 深

質感 class（只用在指定元件，不要全站套用）：

| class | 用途 |
| --- | --- |
| `tex-noise` | 深色背景的雜訊 |
| `tex-grain-img` | 作品封面與照片的底片顆粒 |
| `tex-halftone` | 橘色區塊的網點圖形 |
| `tex-print` | 巨大裝飾字的印刷磨損（不要用在內文） |

## Logo 與小蛋糕

- 導覽列 logo：`public/logo.svg`（目前是起司蛋糕＋雲朵的示意圖），換成你的 logo 檔即可
- Contact 區塊的一片小蛋糕：`public/cake.svg`，換成你的照片或插畫（正方形），檔名不同時改 `app/components/ContactFooter.vue`
- 首頁主視覺的起司格子牆：6 格對應 6 個方案。起司圖片放 `public/hero-grid/`，在 `app/data/site.ts` 的 `services` 改 `tile`（圖片路徑，建議去背 PNG / WebP）和 `tone`（底色）；換位速度改 `app/components/HeroGrid.vue` 的 `SWAP_EVERY`
- 右下角懸浮的旋轉起司：`public/cheese-badge.svg`，換成你的起司圖片（正方形，例如 800×800，會自動裁成圓形並旋轉）。出現在哪些頁面、滑多少才出現，改 `app/components/FloatingBadge.vue` 最上面的 `SHOW_ON`、`SHOW_AFTER`
- 分享預覽圖：`public/og.png`（1200×630）

## 起司概念（服務方案）

服務方案 01–03 各對應一種起司：Emmental（UX Strategy）、Camembert（Digital Design）、Cheddar（Product Experience）。

- 照片：放到 `public/services/`，在 `app/data/site.ts` 的 `services` 裡改 `img` 路徑（建議直式 4:5）
- 起司名稱與比喻：同一處的 `cheese`、`cheeseZh`、`metaphor`

## 起司概念（合作流程）

首頁的合作流程 01–04 各對應一種起司，從新鮮到熟成：Ricotta → Brie → Gouda → Parmigiano。

- 照片：放到 `public/process/`，在 `app/components/ProcessTimeline.vue` 的 `steps` 裡改 `img` 路徑（建議直式 4:5，例如 1200×1500）
- 起司名稱與比喻文字：同一個 `steps` 裡的 `cheese`、`cheeseZh`、`metaphor`

## 頁面

- `/` 首頁（Hero、Introduction、Services、Selected Works、Process、About、Contact、Footer）
- `/works` 作品總覽（可依類型篩選）
- `/works/<slug>` 作品內頁
- `/about` 關於我
- `/contact` 聯絡與接案詢問（表單會打開使用者的郵件 App，不需要後端）

## 可以刪除的舊檔案

以下是上一版網站留下的檔案，新版已不再使用（內容已清空），可以直接刪除：

- `app/components/GridOverlay.vue`
- `app/components/RoomCurtain.vue`
- `app/components/ServiceMarquee.vue`
- `app/components/WorkArt.vue`
- `app/utils/art.ts`
- `app/utils/fx.ts`
- `app/plugins/motion.client.ts`
- `app/router.options.ts`

## 上線

```bash
npm run generate
```

把 `.output/public` 上傳到 Vercel、Netlify 或 Cloudflare Pages。上線前記得把 `site.ts` 的 `url` 改成正式網址。
