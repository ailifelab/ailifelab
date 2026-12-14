var e=`<h3>1. 安装</h3>
<p><a href="https://github.com/ailifelab/WiFiSentinel/releases/download/v0.1-build5.6/WiFiSentinel-0.1-build5.6-macos-arm64.dmg">下载 DMG</a> 与 <a href="https://github.com/ailifelab/WiFiSentinel/releases/download/v0.1-build5.6/WiFiSentinel-0.1-build5.6-macos-arm64.dmg.sha256">SHA-256 校验文件</a>，核对后将应用拖入 Applications。正式包已经 Developer ID 签名及 Apple 公证，按系统首次打开提示核对来源即可。</p>
<h3>2. 保持监测，先观察</h3>
<p>从菜单栏双眼 Wi-Fi 图标打开“状态与操作”，查看结论及局域网、外网响应。关闭窗口仍可从菜单栏重新打开。保持自动恢复关闭时也能检测并查看异常。</p>
<h3>3. 调整检测设置</h3>
<p>在“检测设置”修改间隔或填写自定义业务地址，点击保存。默认访问 Apple 与 Cloudflare 检测目标；设置其他地址前确认可以接受向该地址周期请求。已保存网络名称与网关端口为可选项，普通使用可先留空。</p>
<p>读取当前网络名称可能需要 macOS 定位授权；应用不读取位置坐标或 Wi-Fi 密码。拒绝授权后按应用提示使用，部分网络核对与重联功能会受限。</p>
<h3>4. 选择恢复方式</h3>
<p>需要时勾选“允许本次启动自动恢复”并阅读确认；重新启动仍需再次确认。默认保守策略在局域网正常时，不会仅凭外网异常就自动关开 Wi-Fi。“上网异常循环恢复”可能在局域网正常而两个外网目标持续超时后触发，请先了解影响。</p>
<p>两种策略都至少需要三轮、持续 120 秒的符合条件故障；连续两次自动恢复验证失败后，冷却 30 分钟清醒时间。“检测并按策略处理”在自动恢复开启时也可能触发恢复；只观察时请关闭总开关。</p>
<p>手动“一键重联 Wi-Fi…”也会先确认。自动或手动恢复可能短暂关开 Wi-Fi，中断会议、下载、SSH 和 VPN。不能接受中断时只用监测。</p>
<h3>5. 异常、更新与卸载</h3>
<p>查看“异常日志”和“执行与权限”；分享导出诊断前删除 SSID、地址、用户名和私人路径。真实断网自动恢复、指定网络重联及 <code>-3900</code> 情况仍未充分验证，签名公证不代表网络恢复能力已通过。</p>
<p>更新或回滚前正常退出并保留旧应用；如重新开启 Wi-Fi 未确认，先到系统菜单处理。卸载前确认没有未完成恢复事务；本地设置与日志在 <code>~/Library/Application Support/WiFiSentinel/</code>，需要时在正常退出后自行备份或删除。</p>
<p><a href="https://github.com/ailifelab/WiFiSentinel#%E6%80%8E%E4%B9%88%E7%94%A8">完整使用说明</a> · <a href="https://github.com/ailifelab/WiFiSentinel/blob/main/docs/INSTALL.md">安装与回滚</a> · <a href="https://github.com/ailifelab/WiFiSentinel/blob/main/docs/VALIDATION.md">验证范围</a>。项目采用 MIT 许可。截图来自 build 5.3 旧版真实运行；截图中自动恢复开启，新启动仍默认关闭。</p>`;export{e as default};