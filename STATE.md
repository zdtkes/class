# STATE.md — 廣達護河行動 × 國際教育 互動課堂網頁

- **project**: 廣達護河行動 × 國際教育（一節課 40 分鐘互動簡報／學習單／教師作品收集平台）
- **school_context**: 彰化縣竹塘鄉土庫國民小學（彈性學習課程／資訊科技 × 國際教育 IE 2.0）
- **mode**: onestack-team (single-agent role-switched execution)
- **scope_lock**:
  - 單一檔案零依賴互動網頁 `index.html`（支援離線雙擊開啟與 GitHub Pages / Google Sites 部署）
  - 整合三大模式：課堂簡報（40 分鐘計時）、學生互動學習單（問題解決思維 + Scratch 積木填空 + 迷你護河模擬器 + 雙語河流大使小卡）、教師收集後台（作品牆 + 統計 + 多元收集方式 + CSV 匯出）
  - Google Apps Script 雲端即時收集腳本 `gas_backend.gs`
  - 確定性驗證腳本（Node.js 語法檢查與關鍵介面驗證）

## 工作軌道與狀態

| ID | 角色 | 交付物 | 狀態 | 備註 |
|---|---|---|---|---|
| T1 | 產品與需求總監 (`onestack-think`) | 盤點現有土庫國小簡報與學習單、收斂一節課流程 | `done_verified` | 已擷取 `課堂簡報_護河接寶特瓶大作戰1.pptx` 與 `學生學習單_護河接寶特瓶大作戰1.docx` |
| T2 | 架構與計畫總監 (`onestack-plan`) | `STATE.md` 與 `gas_backend.gs` 後端契約 | `done_verified` | 採本機 JSON/代碼 + GAS 試算表雙軌收集 |
| T3 | 核心實作工程師 (`onestack-build`) | `index.html`（簡報、學習單、模擬器、教師後台） | `done_verified` | 零外部依賴單檔 82.9 KB，含 8 頁簡報、5 步學習單、Canvas 模擬器、教師後台 |
| T4 | QA 驗證總監 (`onestack-qa`) | PowerShell DOM/結構/關鍵功能驗證腳本 | `done_verified` | 85/85 DOM ID 引用全數通過、GAS 函式齊全 |
| T5 | 發佈與覆盤官 (`onestack-retro`) | `LESSONS.md` 與交付回報 | `done_verified` | 已沉澱課堂部署與收集經驗 |

## 關鍵決策紀錄

1. **雙軌作品收集架構**：教室網路與帳號環境不一，採用「本機檔案匯入 (.json) + 作品代碼貼上」作為零設定保底方案，並內建「Google Apps Script + Google 試算表」一鍵部署腳本作為多裝置即時雲端收集方案。
2. **v2 明確三關鷹架架構（一節課 40 分鐘）**：將原本開放式空白輸入框全面改為「點選卡片 + 句型填空 + 遊戲配方點選 + 積木小提示 + 勾選模擬發現」，讓國小 4–6 年級生看題目就知道怎麼答、一節課一定寫得完。
   - **第 1 關｜發現問題（10 分）**：點選竹塘在地問題 × 國際借鏡案例 → 下拉句型填空完成「護河一句話」
   - **第 2 關｜解題配方（15 分）**：點選 3 項遊戲配方 → 4 題 Scratch 積木填空（附「看小提示」）→ 20 秒模擬器並勾選發現
   - **第 3 關｜承諾與送出（10 分）**：一鍵套用中英文承諾 → 產生徽章 → 送出給老師
3. **驗證證據**：PowerShell 靜態驗證 `84/84` JS DOM ID 引用全數存在、`gas_backend.gs` 函式與 v2 鷹架欄位全數通過。
