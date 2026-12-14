var e=`<p>This text was written entirely by CODEX.</p>
<p>WiFiSentinel is an AI-assisted Mac menu-bar utility. When Wi-Fi appears connected but websites will not load, it helps distinguish connection problems from internet reachability.</p>
<ul>
<li>Check Wi-Fi association, the local network and two external targets separately.</li>
<li>See conclusions, fault rechecks and automatic/manual recovery counts.</li>
<li>Check every 60 seconds by default, adjust the interval and targets, and inspect or export bounded anomaly logs.</li>
<li>Automatic recovery starts disabled on every launch. It requires your confirmation and enters cooldown after repeated failures.</li>
<li>Build 5.6 adds paired initial-fault and recovery diagnostics, plus local and external probe timings.</li>
</ul>
<p>Public version <strong>0.1 / build 5.6</strong> provides an <strong>Apple silicon (arm64)</strong> installer only, with no Intel package. Its minimum build target is macOS 13; existing checks used macOS 27.0.1 and earlier systems have not been verified on hardware. It cannot boost wireless signal or guarantee recovery from every fault.</p>
<p>The privacy notice on this site still applies to <strong>build 5.3</strong>. New build 5.6 diagnostics include DNS configuration, IPv4/IPv6 routes, network interface information, and BSSID when readable under existing permissions. Remove private information before sharing. See the <a href="https://github.com/ailifelab/WiFiSentinel/blob/v0.1-build5.6/docs/PRIVACY.md">official build 5.6 privacy documentation</a> for details.</p>`;export{e as default};