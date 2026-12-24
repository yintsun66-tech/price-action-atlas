# Price Action Atlas 維護規則

- 回覆與教材使用繁體中文；研究包含英文原始來源。未授權的公開文章只提供適量摘要與必要短句，不完整翻譯或重刊全文。已核對開放授權的選段保留原文、譯文、署名與授權。
- Brooks 引用依官方公開課綱核對 Main／Forex、單元編號、中文主題與連結；原始出處與相關補讀分列，不能聲稱看過未取得的付費課。
- 主要儲存庫為 https://github.com/yintsun66-tech/price-action-atlas ，Git remote 名稱 github。主要網站為 https://yintsun66-tech.github.io/price-action-atlas/ 。使用者於 2026-11-02 明確同意 GitHub 與 Pages 公開。舊 Sites 網站及 .openai/hosting.json 僅作歷史保留；不要把日後更新發到舊 Sites，也不要刪除舊站。
- 每次實質更新都要升版並在回覆附版本號。依 docs/versioning.md 更新 VERSION、package.json、release.json、CHANGELOG.md 與 dist/version.json；新教材或功能升 minor，修正升 patch，不相容變更升 major。
- 股價例子用台積電（2330）真實股價，取自 dist/reading/tsmc-2330-daily.json。只收政府資料開放平臺或證交所 OpenAPI 的公開資料、保存其原始檔的公開存檔（要核對雜湊，見 docs/content-batch127.md），或使用者自行下載後提供的檔案；不放禁止公開顯示的報價（Twelve Data、Yahoo 等）；不要用程式抓證交所網站的歷史查詢頁。委託、張數、盤中時間與成交回報沒有公開資料時，寫明是假設。
- 改寫不能丟失原文的意思（使用者 2026-12-24 要求）：句子可以改短、改白話，但事實、數字、日期、條件、反例、限制與來源說法都要留著，也不能說得比原文肯定或範圍更大。改完跑 `node scripts/check-rewrite.cjs`，再逐段對照原文；刻意刪除的內容與理由寫進該批 docs/content-batchN.md。
- 保留既有文章 ID、來源查核日期、授權範圍、筆記鍵及備份格式。使用者筆記不可放到 GitHub；換網域的 localStorage 不能宣稱已自動搬移。
- 先讀 docs/daily-content-workflow.md，去重並實讀來源，記錄採用、略過、失敗及範圍。摘要不當成全文完成，投票不當獲利證明，原創練習不冒充作者參數。
- 最新教材生成器由 release.json 的 contentBuild 指定。完成內容生成後執行 npm run build、npm test，檢查重建穩定、預覽與子路徑資產。不要重跑會回退內容的歷史生成器。
- 發布使用 main 與不可覆寫的 vX.Y.Z 標籤。GitHub Pages 僅部署與檔內版本相符且高於所有先前版本的標籤；成功部署後建立 GitHub Release。確認 Actions 與線上版本成功才稱已上線。
- 不另建排程、不執行交易。每日既有工作沿用相同發布版本規則。
