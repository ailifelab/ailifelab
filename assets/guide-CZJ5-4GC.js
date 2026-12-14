var e=`<h3>1. 安装与打开</h3>
<p>Mac、iPhone 和 iPad 可通过 <a href="https://apps.apple.com/app/id6825691856">App Store</a> 获取商店版 <strong>0.3.2</strong>。截至 2026-11-04，美国及香港商店可查询到该版本，中国大陆商店查询未返回；可用地区以商店为准。</p>
<p>Mac 也可从 <a href="https://github.com/ailifelab/InkEngine/releases/tag/v0.3.3">GitHub Releases</a> 下载 <strong>0.3.3（build 12）</strong> DMG 与 SHA-256 文件。核对后打开 DMG，将应用拖入 Applications。更新前退出旧版，保留重要文稿备份。</p>
<p>该 Release 另附 <strong>iOS 0.3.3（build 9）未签名 IPA</strong>，不能直接安装；须使用自己的有效 Apple 签名及匹配描述文件，对应用和内嵌代码完整重签。具体要求见<a href="https://github.com/ailifelab/InkEngine/blob/main/Docs/Installation.md">官方安装说明</a>，作者签名材料不随源码提供。</p>
<h3>2. 打开、编辑与保存</h3>
<p>Mac 使用“打开”（⌘O）或“新建”（⌘N），在编辑模式修改，使用保存（⌘S）或另存为选择位置。手机和平板从本机文稿、历史或导入入口进入。GitHub 0.3.3 的 Mac / iPad 可使用多标签、左右分屏、克隆视图和多窗口；正文与撤销记录共享，选区、滚动及阅读位置各自保留。Mac / iPad 手动保存并自动暂存恢复草稿，iPhone 使用单文稿界面与自动保存；这些工作区说明以 GitHub 0.3.3 为准。处理原文件前建议备份，不把历史记录当作独立备份。</p>
<h3>3. 开始听读</h3>
<p>切换“阅读”，点击底部播放，再次点击暂停；点击正文中的一行可以从该处开始。用上下段和语速控制检查长文。播放与跳段前核对当前文稿，识别或合成结果仍需自己确认。</p>
<h3>4. 模型、音色与纠音</h3>
<p>在“更多”→“字号与朗读设置”先选择模型，再选该模型的音色。ZipVoice 提供 Serena 女声与 Dylan 男声；系统语音使用设备已安装音色。用“常用多音字与自定义词组”修正人名、地名。</p>
<p>GitHub Mac 0.3.3（build 12）已移除 Qwen 模型与选择入口，保留 ZipVoice 和系统语音；旧 Qwen 选择会迁移至 ZipVoice，模型缺失时使用系统语音。此变更针对该 Mac 安装包，不代表 App Store 0.3.2 或 iOS build 9 同步更新。</p>
<h3>5. 语言、书签与设备同步</h3>
<p>在“更多”的“语言”，或“字号与朗读设置”选择跟随系统、简体中文、繁體中文或 English；Mac 也有语言菜单。切换保留文稿、阅读位置和音色。通过阅读书签管理回看位置。</p>
<p>需要传文稿时主动打开附近设备同步，允许本地网络，在两端核对配对码并确认，再选择同步项目。只与可信设备配对；撤销信任不会删除已传出的文稿。也可用系统分享与导入。</p>
<h3>6. 清理与版本边界</h3>
<p>删除历史入口不一定删除原文件。Mac 清理缓存还可能永久删除所选范围内未保存到外部且不再被目录引用的私有未保存文稿；当前打开文稿保留。清理前确认需要保留的内容已另存。</p>
<p>本页区分 App Store 0.3.2、GitHub Mac 0.3.3（build 12）和 GitHub iOS 0.3.3（build 9，未签名）；工作区说明以 GitHub 0.3.3 为准。编辑与阅读截图来自 Mac 0.3.3（build 9），声音设置截图来自 Mac 0.3.3（build 12），均使用公开演示内容。<a href="https://github.com/ailifelab/InkEngine">完整项目说明</a>。</p>`;export{e as default};