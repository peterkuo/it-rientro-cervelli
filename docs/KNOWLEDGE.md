# it-rientro-cervelli 專案知識庫

> 最後壓縮日期：2026-12-27
> 本檔為 `it-rientro-cervelli` 專案專屬知識（純標準 Markdown、隨專案 Git 保存，換任何 AI 皆可無痛接手；壓縮後建議 ≤ 150 行）。完整規則見 `../webapp-kit/docs/KNOWLEDGE.md`。

## ⚠️ 待裁決衝突／待確認是否過時

（目前無）

## 🎯 第一層：願景、憲法與真人原話（神聖不可動區）

### 專案願景與「為什麼要做」
- 讓考慮移居或返義工作的海歸／外派人才，1 秒看懂義大利 2024+ Nuovo Regime Impatriati（50%／60% 免稅、€600k 上限、3/6/7 年境外居住條件）下的實領年淨收入與五年累積節稅額。

### 🏛️ 不可動憲法原則
- **(A) 類硬地區限定 (`IT`)**：僅針對義大利（IT）稅制與 D.Lgs. 209/2023 法規設計，公開清單標記 `data-region="IT"`。
- **語系規則**：Beta 期產品內文 UI 維護 `it`（目標國母語）＋ `en`（英文），其餘語言依規範回退 `en`；公開清單 `tools/directory-names.json` 維持全 18 語系並註明義大利。
- **雙導流與 100% 本機底線**：`#moreApps` 只放「？」彈窗底部；分享按鈕放主頁高動機結果區（R053）；所有輸入只存本機 `localStorage`，零上傳、零外部 CDN，並附清晰免責聲明與 2025–2026 常數來源。

### 🗣️ 真人關鍵原話摘錄
- `2026-12-27`：「2024+ Nuovo Regime Impatriati (50% tax-exempt or 60% with minor child, €600k cap, 3-year prior foreign residency rule) net income estimator」

## 💡 第二層：給人看的技術真相與決策依據（消滅 AI 黑盒）

- `2026-12-27`｜INPS 社保不適用 Impatriati 50%/60% 減免｜義大利強制社保 INPS（受僱 ~9.19%/10.19%，Gestione Separata ~26.07%，post-1995 年上限 €120,607）一律按 **100% 總薪資（RAL）** 計算並先扣除，剩餘應稅所得才適用 50%/60% IRPEF 免稅與 €600k 上限；因此「節稅額」主要來自 IRPEF 與地區／市鎮附加稅（Addizionali），過了 €600k 上限後節稅金額即不再隨年薪等比例擴大。
- `2026-12-27`｜離線封存與 `#moreApps` 雙白名單｜`tools/history.mjs` 的 `fixedHTML` 與 `tools/verify.mjs` 均僅放行 `#moreApps`（`https://peterkuo.github.io/webApps/`）與 `#feedback`（`https://peterkuo.github.io/webApps/feedback/`），且強制驗證 `#moreApps` 不得出現於 `<dialog>` 之外；SVG 圖表採內聯 DOM 生成，不依賴外部圖片或 `<use href>`。

## ⭐ 第三層：核心決策與踩坑解法

### 關鍵決策
- `2026-12-27`｜主畫面保留「3/6/7 年同集團規則」快選與「分享結果」按鈕｜海歸人才最常踩的坑是「回原母公司／同集團須滿 6–7 年境外資歷，而非 3 年」；直接作為主頁四選一資格切換，搭配主頁高動機區的「Share result」按鈕（`navigator.share` ＋剪貼簿降級＋Toast 回饋），讓試算對比一目了然。

### 🚫 故意不做／已否決方案
- 不內建全義 7,900+ 市鎮個別 Addizionali Comunale 稅率表（體積龐大且年年微調，改以米蘭／倫巴第 ~2.5%、羅馬／拉齊奧 ~4.2%、全國均值 ~2.2% 三檔代表值並於「？」註明）。

## 📥 第四層：近期討論收件區（待壓縮）

（目前無）
