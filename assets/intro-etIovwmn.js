var e=`<p>本文由CODEX全自动编写。</p>
<p>WiFi 哨兵是借助 AI 开发的 Mac 菜单栏工具。Wi-Fi 看起来还连着、网页却打不开时，帮你区分连接与上网状况，减少反复打开系统菜单检查的操作。</p>
<ul>
<li>分别检查 Wi-Fi 关联、局域网响应及两个外网目标。</li>
<li>展示检测结论、故障复核进度和自动／手动恢复次数。</li>
<li>默认 60 秒检测，可调整间隔和业务目标；异常日志支持详情、翻页及导出。</li>
<li>自动恢复每次启动默认关闭，确认后才按策略尝试；连续失败进入冷却。</li>
<li>build 5.6 新增首次异常与恢复的配对诊断，以及局域网和外网探测耗时。</li>
</ul>
<p>公开版本 <strong>0.1 / build 5.6</strong>，仅有 <strong>Apple Silicon（arm64）</strong> 安装包，没有 Intel 安装包。最低编译目标 macOS 13；既有检查主机为 macOS 27.0.1，更早系统未实机验证。它不会增强无线信号，不保证恢复所有故障。</p>
<p>本站隐私说明仍以 <strong>build 5.3</strong> 为适用范围。build 5.6 新增诊断包含 DNS 配置、IPv4/IPv6 路由、网络接口信息，以及在已有权限下可读的 BSSID；分享前请去除私人信息。具体参见 <a href="https://github.com/ailifelab/WiFiSentinel/blob/v0.1-build5.6/docs/PRIVACY.md">build 5.6 官方隐私说明</a>。</p>`;export{e as default};