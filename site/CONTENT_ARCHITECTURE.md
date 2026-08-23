# Watt 文件站內容架構

此記錄實作 Issue #47 的內容權威邊界；它不是公開使用指南，也不是技術契約。

| 位置 | 唯一用途 | 權威範圍 |
| --- | --- | --- |
| `README.md` | 專案入口與短版概覽 | 導向 Releases、文件與技術規格；不作完整手冊 |
| `docs/spec.md` | Watt 的功能、資料模型、Result、exit code 與 process 契約 | 唯一技術契約權威 |
| `site/index.html` | 說明 Watt 的定位、使用者價值與文件入口 | 可白話摘要保證邊界，不得作為契約來源或複製完整 schema／exit code 表 |
| `site/docs/*.html` | 面向一般使用者的安裝、操作、撰寫與排錯指南 | 非契約；使用指南頁面必須標示此身分並連回 `docs/spec.md` |
| `site/docs/build-from-source.html` | 面向開發者與開源貢獻者的原始碼取得與建置操作 | 只說明 Go 版本、`go install`、靜態 `go build` 等操作；深層架構與設計決策不在網站重複維護，連回 `REPO_MAP.md` 與 `docs/spec.md` |
| `skills/watt/` | Watt Agent Skill 的內容 | Agent Skill 的唯一 source of truth；`watt-agent-skill.zip` 必須由此 source 產生，不得獨立維護 |
| 首頁 Agent Skill 區塊 | 說明 Agent Skill 的用途、與 Watt 主程式的差異，以及導向下載／source | 不複製完整 Skill 內容，避免與 `skills/watt/` 漂移 |

網站範例只能示範「怎麼使用」，不得讓範例值看起來像 Watt 的固定要求。`watt-agent-skill.zip` 是 Release 產物，不是另一份可獨立維護的 Skill 內容來源。資料模型、schema、exit code 或任何凍結契約若需要變更，必須先修改 `docs/spec.md` 並走 spec revision；網站只可隨後更新為容易理解的摘要。

## 開發與貢獻

「開發與貢獻」是和「開始使用」、「使用指南」平行的文件分類，服務想 fork、修改或自行建置 Watt 的開源貢獻者。其網站頁面只處理操作層級的資訊：Go 工具鏈需求、如何取得原始碼、`go install`、以及 Windows amd64 靜態建置指令。

這個分類不是內部架構或設計決策的第二份權威來源。`internal/*` 的 package 職責與 repository 導覽以 `REPO_MAP.md` 為準；功能、資料模型、執行語意與其他技術契約以 `docs/spec.md` 為準。網站頁面只提供外連，不複製這些文件的深層內容。
