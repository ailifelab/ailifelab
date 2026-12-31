var e=`<p>本文由CODEX全自動編寫。</p>
<p>WiFi 哨兵是藉助 AI 開發的 Mac 選單欄工具。Wi-Fi 看起來還連著、網頁卻打不開時，幫你區分連線與上網狀況，減少反覆開啟系統選單檢查的操作。</p>
<ul>
<li>分別檢查 Wi-Fi 關聯、區域網響應及兩個外網目標。</li>
<li>展示檢測結論、故障複核進度和自動／手動恢復次數。</li>
<li>預設 60 秒檢測，可調整間隔和業務目標；異常日誌支援詳情、翻頁及匯出。</li>
<li>自動恢復每次啟動預設關閉，確認後才按策略嘗試；連續失敗進入冷卻。</li>
<li>build 5.6 新增首次異常與恢復的配對診斷，以及區域網和外網探測耗時。</li>
</ul>
<p>公開版本 <strong>0.1 / build 5.6</strong>，僅有 <strong>Apple Silicon（arm64）</strong> 安裝包，沒有 Intel 安裝包。最低編譯目標 macOS 13；既有檢查主機為 macOS 27.0.1，更早系統未實機驗證。它不會增強無線訊號，不保證恢復所有故障。</p>
<p>本站隱私說明仍以 <strong>build 5.3</strong> 為適用範圍。build 5.6 新增診斷包含 DNS 設定、IPv4/IPv6 路由、網路介面資訊，以及在既有權限下可讀的 BSSID；分享前請移除私人資訊。詳情參見 <a href="https://github.com/ailifelab/WiFiSentinel/blob/v0.1-build5.6/docs/PRIVACY.md">build 5.6 官方隱私說明</a>。</p>`;export{e as default};