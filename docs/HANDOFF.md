# it-rientro-cervelli 專案交接

## 專案定位與地區標記
- **產品名稱**：IT Impatriati Tax Regime（義大利海歸人才稅務減免）
- **Slug / Repo**：`it-rientro-cervelli` / `peterkuo/it-rientro-cervelli`（待建倉）
- **地區分類**：**(A) 類硬法規／硬格式地區限定 App**，ISO 3166-1 alpha-2 地區代碼：**`IT`**（公開清單 `webApps` 標記 `data-region="IT"`）。
- **語系政策**：Beta 版內文 UI 支援義大利文（`it`）與英文（`en`），其餘首選語系回退至 `en`；`tools/directory-names.json` 已填齊全 18 語系簡短名稱並註明適用義大利（Italy）。
- **目前版本**：`v001 · Beta`（`version.js` 為 `v001`，頁首低調顯示 `v001 · Beta by TaiOne`）。

## 預覽編號與離線單檔
- `node tools/icons.mjs` 產生 `icons/app-180.png`、`192.png`、`512.png`。
- `node tools/prepare-preview.mjs` 確認 `v001` 並建置零 CDN 單檔 `offline.html`。
- `offline.html` 僅保留 `#moreApps`（`https://peterkuo.github.io/webApps/`）與 `#feedback`（`https://peterkuo.github.io/webApps/feedback/`）兩條精確白名單外部連結，含完整 MIT License；`#moreApps` 僅置於「？」彈窗底部，主頁不放。

## 本機預覽、測試與驗收指令
```sh
node tools/icons.mjs
node tools/prepare-preview.mjs
node --test tools/verify.mjs
node tools/preview.mjs
```
共用庫品質閘門：
```sh
node C:\projects\webApp\webapp-kit\tools\stability-lint.mjs it-rientro-cervelli --strict
node C:\projects\webApp\webapp-kit\tools\stability-smoke.mjs it-rientro-cervelli
```

## GitHub 儲存庫、Pages 與公開目錄狀態
- **本機狀態**：獨立 Git 倉（`main` 分支）已完成首次 commit；已登記 Local 測試清單（`catalog.mjs --add it-rientro-cervelli "IT Impatriati Tax Regime"`）。
- **GH 發布待辦**：**待 GH 發布員統一建倉、推送、啟用 Pages（`main` `/` 根目錄）與投遞 `directory-queue`（`data-region="IT"`、`Beta` 標籤）**。
- **預計正式網址**：`https://peterkuo.github.io/it-rientro-cervelli/`

## 已測項目與結果
- `node tools/icons.mjs`：PASS（產出 `icons/app-180.png`、`192.png`、`512.png`）
- `node tools/prepare-preview.mjs`：PASS（`Preview v001`，同步建置零 CDN `offline.html`）
- `node --test tools/verify.mjs`：19/19 PASS（含 `calc.js` 50%/60% 子女免稅、€600k 上限平台效應、3/6/7 年境外居住條件、INPS €120,607 上限與地區附加稅驗證；`(A)` 類 `it`+`en` 語系與回退；18 語系 `directory-names.json`；`#moreApps` 僅置 `<dialog>` 及 `#feedback` 白名單；SW 與離線快取一致性）
- `node C:\projects\webApp\webapp-kit\tools\stability-lint.mjs it-rientro-cervelli --strict`：PASS（0 error(s), 0 warn(s)）
- `node C:\projects\webApp\webapp-kit\tools\stability-smoke.mjs it-rientro-cervelli`（於 `concurrency-gate` 槽位保護下）：PASS（5/5 gates）
- 無頭 Edge 深度互動與 Hit-Test（`1280x800` 與 `390x844`、`en`/`it`、`file://offline.html`、€650k 上限狀態切換、Reset+Undo、`?` 彈窗 `#moreApps` 連結）：ALL PASS（0 溢位、0 遮擋、手機按鈕全數 ≥ 44×44px）

## 免責與法規常數依據
- 主畫面結果區與「？」說明頁均明示「僅供本機試算參考，非正式法律／稅務／財務意見」。
- 模型依據：2024+ Nuovo Regime Impatriati（D.Lgs. 209/2023 Art. 5）：50% 免稅（含至少一位未成年子女 60%）、年所得 €600,000 上限（超出部分 100% 課稅）、前 3 年境外稅務居民（同集團 6 年／曾駐義大利同集團 7 年）及 4 年留義義務；2025–2026 IRPEF 三級距（23% / 35% / 43%）、Art. 13 TUIR 減免、地區／市鎮附加稅（Lombardy ~2.5% / Lazio ~4.2% / Avg ~2.2%）、INPS 全額提撥（Dipendente 9.19%/10.19% 或 Gestione Separata 26.07%，post-1995 年上限 €120,607）。

## 已知限制與下一步
- 前 1996 年加入 INPS 者無提撥上限、2024 年入境且於 2023/12/31 前購屋者之 +3 年過渡延長未另設專項開關，已於「？」說明補充提示。
- 待 GH 發布員完成遠端建倉、推送、Pages 啟用與公開清單收錄；日後轉正（移除 `Beta`）前須補齊全 18 語系 UI 與 5 角色黑盒假人驗貨（Persona QA）。

## GitHub 發布紀錄（GH 發布員）
- **發布時間**：2026-12-26T23:54:55.615Z
- **GitHub 儲存庫**：https://github.com/peterkuo/it-rientro-cervelli（Public，分支 `main`）
- **Pages 來源**：`main` 根目錄（`/`）
- **正式網址**：https://peterkuo.github.io/it-rientro-cervelli/
- **發布版號**：v001
- **公關佇列**：已透過 `publish-app.mjs it-rientro-cervelli --sync --queue` 投遞至 `webApps` 待合批收錄。

- 2026-12-27 (v002): 依 R105/R154 補齊 `[hidden] { display: none !important; }` / `#toast:not(:popover-open):not(.show)` 防護，`stability-lint` 0 錯誤與 `stability-smoke` 8/8 通過。
