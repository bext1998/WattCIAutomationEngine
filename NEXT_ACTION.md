# Watt — 下一步行動

> 僅保留當前有效前線；明確 closeout 時整體重建，不追加歷史。

## 目前狀態

`completed`（CLI 安裝精靈＋Agent Skill 發布這條線）。Issue #54、#56 皆已關閉。[PR #58](https://github.com/bext1998/WattCIAutomationEngine/pull/58)（installer）、[PR #59](https://github.com/bext1998/WattCIAutomationEngine/pull/59)（Agent Skill 打包）皆已 squash merge 進 main（`5433e75`）；PR #59 的 squash commit 當時已一併包含先前對抗式審查發現的 P1 修正（`package-agent-skill.ps1` 拒絕多出的來源檔案），另一個分支上同一修正因 commit SHA 不同看似未合併而多開的 [PR #61](https://github.com/bext1998/WattCIAutomationEngine/pull/61)，查證內容與 main 完全相同後已留言說明並關閉（不合併）。已發布 `v0.0.3-snapshot`（tag 於 `5433e75`），Release workflow 成功，四個 asset（`watt.exe`／`watt.exe.sha256`／`watt-agent-skill.zip`／`watt-agent-skill.zip.sha256`）齊全，checksum 逐一核對相符，Skill zip 結構正確；並在真實 Windows 環境用官網一行安裝指令實際安裝驗證（成功安裝、User PATH 正確更新、`watt --version` 回報正確版本、重跑驗證冪等）。主要 checkout（`D:\AgentCoding\WattCIAutomationEngine`）的 `main` 先前落後 origin 兩個提交（未即時 pull 到 PR #58／#59），已 fast-forward 同步至 `5433e75`。

## 下一個 Session 目標

從剩餘待辦裡挑一個前線推進：Issue #60（官網／文件文案第二輪講人話）或 Issue #37（P2／security，pipeline.Validate() 攔 case-variant env key），由使用者選擇。

## 行動（最多 3 項）

1. 跟使用者確認：先做 #60 還是 #37。
2. 若選 #60：讀 Issue #60 全文，比對 `site/index.html`、`site/docs/getting-started.html`、`site/docs/cli-reference.html`、`site/docs/troubleshooting.html` 目前文案與 Issue 列出的問題（AI 腔／直譯／過度免責聲明），確認哪些已隨先前的文案修正處理過、哪些仍需修。
3. 若選 #37：讀 Issue #37、`internal/pipeline/pipeline.go`（`Validate()`）與 `internal/env`（Issue #31／PR #36 對同層大小寫重複 key 的既有處理方式），補驗證規則與回歸測試。

## 阻塞與待決策

- 待決策：#60 vs #37 由使用者選擇下一個工作前線。
- 已知測試缺口（延續自 PR #26／#27／#28，尚未補測，近期無 PR 觸及）：`watt check --env` 未覆蓋「PATH 有 `powershell.exe`（5.1）但無 `pwsh.exe`（7）」情境；`runner.shellArgs()` 對非 `pwsh`/`cmd` 值目前僅靠 `pipeline.Validate()` 擋住，`runner` 本身無防禦。
- Issue #50／PR #51 已知未驗證項目：ASCII 降級分支（真正 console＋raster／點陣字型）未在真實舊版點陣字型 console 環境測過（Windows 無可靠字型能力偵測 API，設計階段已承認此限制）。

## 權威連結

- `docs\spec.md`（v1.6，Review）
- [Parent Issue #1](https://github.com/bext1998/WattCIAutomationEngine/issues/1)（追蹤全部 Sub-issue 進度，以 GitHub 為工作狀態權威）
- [Issue #54](https://github.com/bext1998/WattCIAutomationEngine/issues/54)／[Issue #56](https://github.com/bext1998/WattCIAutomationEngine/issues/56)（installer＋Agent Skill 發布，皆已完成並關閉）
- [Issue #60](https://github.com/bext1998/WattCIAutomationEngine/issues/60)（候選前線，P2，官網／文件文案講人話第二輪）／[Issue #37](https://github.com/bext1998/WattCIAutomationEngine/issues/37)（候選前線，P2／security，無阻塞）
- `v0.0.3-snapshot`：https://github.com/bext1998/WattCIAutomationEngine/releases/tag/v0.0.3-snapshot
- 官方網站：https://bext1998.github.io/WattCIAutomationEngine/
