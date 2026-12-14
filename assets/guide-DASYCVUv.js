var e=`<h3>1. 安裝與開啟</h3>
<p>Mac、iPhone 和 iPad 可透過 <a href="https://apps.apple.com/app/id6825691856">App Store</a> 取得商店版 <strong>0.3.2</strong>。截至 2026-11-04，美國及香港商店可查詢到該版本，中國大陸商店查詢未返回；可用地區以商店為準。</p>
<p>Mac 也可從 <a href="https://github.com/ailifelab/InkEngine/releases/tag/v0.3.3">GitHub Releases</a> 下載 <strong>0.3.3（build 12）</strong> DMG 與 SHA-256 檔案。核對後開啟 DMG，將應用拖入 Applications。更新前退出舊版，保留重要文稿備份。</p>
<p>該 Release 另附 <strong>iOS 0.3.3（build 9）未簽署 IPA</strong>，不能直接安裝；須使用自己的有效 Apple 簽署身分及相符描述檔，對應用及內嵌程式碼完整重新簽署。具體要求見<a href="https://github.com/ailifelab/InkEngine/blob/main/Docs/Installation.md">官方安裝說明</a>，作者簽署資料不隨原始碼提供。</p>
<h3>2. 開啟、編輯與儲存</h3>
<p>Mac 使用“開啟”（⌘O）或“新建”（⌘N），在編輯模式修改，使用儲存（⌘S）或另存為選擇位置。手機和平板從本機文稿、歷史或匯入入口進入。GitHub 0.3.3 的 Mac / iPad 可使用多標籤、左右分割檢視、複製檢視和多視窗；正文與復原記錄共享，選取範圍、捲動及閱讀位置各自保留。Mac / iPad 手動儲存並自動暫存復原草稿，iPhone 使用單文稿介面與自動儲存；這些工作區說明以 GitHub 0.3.3 為準。處理原檔案前建議備份，不把歷史記錄當作獨立備份。</p>
<h3>3. 開始聽讀</h3>
<p>切換“閱讀”，點選底部播放，再次點選暫停；點選正文中的一行可以從該處開始。用上下段和語速控制檢查長文。播放與跳段前核對當前文稿，識別或合成結果仍需自己確認。</p>
<h3>4. 模型、音色與糾音</h3>
<p>在“更多”→“字號與朗讀設定”先選擇模型，再選該模型的音色。ZipVoice 提供 Serena 女聲與 Dylan 男聲；系統語音使用裝置已安裝音色。用“常用多音字與自定義片語”修正人名、地名。</p>
<p>GitHub Mac 0.3.3（build 12）已移除 Qwen 模型與選擇入口，保留 ZipVoice 和系統語音；舊 Qwen 選擇會遷移至 ZipVoice，模型缺少時使用系統語音。此變更針對該 Mac 安裝包，不代表 App Store 0.3.2 或 iOS build 9 同步更新。</p>
<h3>5. 語言、書籤與裝置同步</h3>
<p>在“更多”的“語言”，或“字號與朗讀設定”選擇跟隨系統、簡體中文、繁體中文或 English；Mac 也有語言選單。切換保留文稿、閱讀位置和音色。透過閱讀書籤管理回看位置。</p>
<p>需要傳文稿時主動開啟附近裝置同步，允許本地網路，在兩端核對配對碼並確認，再選擇同步專案。只與可信裝置配對；撤銷信任不會刪除已傳出的文稿。也可用系統分享與匯入。</p>
<h3>6. 清理與版本邊界</h3>
<p>刪除歷史入口不一定刪除原檔案。Mac 清理快取還可能永久刪除所選範圍內未儲存到外部且不再被目錄引用的私有未儲存文稿；當前開啟文稿保留。清理前確認需要保留的內容已另存。</p>
<p>本頁區分 App Store 0.3.2、GitHub Mac 0.3.3（build 12）和 GitHub iOS 0.3.3（build 9，未簽署）；工作區說明以 GitHub 0.3.3 為準。編輯與閱讀截圖來自 Mac 0.3.3（build 9），聲音設定截圖來自 Mac 0.3.3（build 12），均使用公開示例內容。<a href="https://github.com/ailifelab/InkEngine">完整專案說明</a>。</p>`;export{e as default};