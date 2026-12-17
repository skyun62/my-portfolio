# Cloudstudio — SKY 天雲的 UI/UX 作品集

> **Find your cheese.** 找到熱愛的、追求的，每一個想法，都有機會成為獨一無二的作品。

🔗 **網站：https://skyun62.github.io/my-portfolio/**

---

## 關於我

我是天雲（SKY），一位在台灣的獨立 UI/UX 設計師，也是一個長期主義者。我相信好的設計不該停在「完成與交付」，而是像複利一樣，在每一次累積裡延續影響力。

在政府標案公司做了近三年的系統建置與功能擴充，看過很多功能順利交付，卻沒有真正回應使用者需求的專案。很多時候，客戶和真正的使用者並不是同一群人。這也是我從 PM 走向 UX 的原因：先弄清楚「誰在用、為什麼用」，再決定畫面長什麼樣子。

## 我能做什麼

| 層級 | 內容 |
| --- | --- |
| **核心服務**（我主導） | 網站健檢、需求探索與策略規劃、資訊架構、Wireframe、UI 設計與 Prototype |
| **延伸服務**（我也能接著做） | 前端開發（Vue / Nuxt）、RWD、測試與部署上線、上線後維運優化 |
| **協作服務**（和夥伴一起） | 後端系統、資料庫、複雜 API：由我規劃需求與流程，工程交給合作的後端夥伴 |

## 得獎經歷

2022 年和團隊 **HERMON**（中草藥新興品牌）參加多場創新創業競賽。我擔任產品主企劃（PM），負責產品概念發想與設計、廠商接洽、評審答辯與資金處理。

- 中國醫大創意創新創生競賽｜永續智慧創新組 **冠軍**
- HSH 花蓮縣創新創業競賽｜指定題組 **銀獎**
- 全國 SDGs 創新創意競賽｜創新產品組 **季軍**
- 第二屆台灣尤努斯創新獎｜社會組 **佳作**
- 第十七屆戰國策全國創新創業競賽｜創新服務組 **佳作**
- 雲科大 START UP IDF 創新創業輔導徵選計畫｜實踐組 **入選**
- NTUE 校園創業競賽｜**潛力獎**

## 聯絡我

- Email：skyhuschi@gmail.com
- Instagram：[@cloud62studio](https://www.instagram.com/cloud62studio/)
- 或到網站的 [Contact](https://skyun62.github.io/my-portfolio/contact) 頁，玩一場「黑暗迷宮找起司」，順便把需求告訴我 🐭🧀

---

## 關於這個網站

整個網站以《誰搬走了我的乳酪？》為概念：起司會移動，設計要跟著使用者的需求一起改變。從配色、文案到互動（起司格子牆、合作流程的四種起司、聯絡頁的迷宮遊戲），都圍繞著「找到你的起司」。

| 頁面 | 內容 |
| --- | --- |
| `/` 首頁 | Design cases、About me、主視覺、起司格子牆、合作流程、Contact |
| `/works` | 作品總覽與案例內頁 |
| `/services` | 服務方案（核心／延伸／協作三層） |
| `/about` | 關於我、得獎與報導（In the news）、設計理念、Toolkit |
| `/contact` | 迷宮遊戲＋接案詢問表單 |

### 技術

- **Nuxt 4 + Vue 3**，靜態輸出，沒有額外的 UI 或動畫套件
- **GitHub Pages** 部署（GitHub Actions 自動建置）
- 支援 RWD、鍵盤操作與「減少動態」設定

### 在本機執行

```bash
npm install
npm run dev
```

打開 http://localhost:3000

### 部署

推到 `main` 分支後，GitHub Actions（`.github/workflows/deploy.yml`）會自動建置並發佈到 GitHub Pages。

```bash
git add -A
git commit -m "更新內容"
git push origin main
```

### 內容要改哪裡

| 檔案 | 內容 |
| --- | --- |
| `app/data/site.ts` | 品牌名稱、聯絡方式、網址、服務方案與分層、得獎經歷、In the news 卡片 |
| `app/data/works.ts` | 作品案例 |
| `app/pages/about.vue` | 關於我頁的文字與版面 |
| `app/components/AboutBlock.vue` | 首頁 About me 區塊 |
| `app/components/ProcessTimeline.vue` | 合作流程的四種起司 |
| `app/assets/css/main.css` | 顏色、字型等 Design Tokens |
| `public/` | 照片與圖片（`me.jpg`、`me-2.jpg`、作品圖、起司圖等） |

---

© 2026 Cloudstudio · Baked in Taiwan
