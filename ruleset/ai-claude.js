// Clash Meta / Mihomo 全局扩展脚本 - Claude 模式
// 逻辑：Microsoft / 远程工具 / Antigravity 等直连，其余流量全部走台湾节点

const dnsConfig = {
  enable: true,
  ipv6: false,
  "prefer-h3": false,
  "use-hosts": true,
  "use-system-hosts": true,
  "enhanced-mode": "redir-host",
  nameserver: [
    "https://1.1.1.1/dns-query",
    "https://8.8.8.8/dns-query",
    "https://9.9.9.9/dns-query",
  ],
  fallback: [
    "https://1.0.0.1/dns-query",
    "https://8.8.4.4/dns-query",
    "https://dns.google/dns-query",
  ],
};

const groupBaseOption = {
  interval: 300,
  timeout: 3000,
  url: "https://www.gstatic.com/generate_204",
  lazy: false,
  "max-failed-times": 3,
  tolerance: 80,
  hidden: false,
};

const rules = [
  // Google Antigravity（Windows）
  "PROCESS-NAME,Antigravity.exe,DIRECT",
  "PROCESS-NAME,Antigravity IDE.exe,DIRECT",
  String.raw`PROCESS-PATH-REGEX,(?i)[\\/]Antigravity(?: IDE)?[\\/].*[\\/]language_server(?:_windows_x64)?\.exe$,DIRECT`,
  "DOMAIN-SUFFIX,antigravity.google,DIRECT",
  "DOMAIN,cloudcode-pa.googleapis.com,DIRECT",
  "DOMAIN,daily-cloudcode-pa.googleapis.com,DIRECT",

  // UU 远程
  "PROCESS-NAME,GameViewer.exe,DIRECT",
  "PROCESS-NAME,GameViewerService.exe,DIRECT",
  "PROCESS-NAME,GameViewerServer.exe,DIRECT",
  "PROCESS-NAME,GameViewerLauncher.exe,DIRECT",
  "DOMAIN-SUFFIX,163.com,DIRECT",
  "DOMAIN-SUFFIX,netease.com,DIRECT",
  "DOMAIN-SUFFIX,mole.61player.com,DIRECT",

  // Outlook 桌面端
  "PROCESS-NAME,OUTLOOK.EXE,DIRECT",
  "PROCESS-NAME,olk.exe,DIRECT",

  // Microsoft 登录、Office、OneDrive、Teams、Windows 和 Azure
  "DOMAIN-SUFFIX,microsoft.com,DIRECT",
  "DOMAIN-SUFFIX,cloud.microsoft,DIRECT",
  "DOMAIN-SUFFIX,static.microsoft,DIRECT",
  "DOMAIN-SUFFIX,usercontent.microsoft,DIRECT",
  "DOMAIN-SUFFIX,microsoftonline.com,DIRECT",
  "DOMAIN-SUFFIX,microsoftonline-p.com,DIRECT",
  "DOMAIN-SUFFIX,msauth.net,DIRECT",
  "DOMAIN-SUFFIX,msauthimages.net,DIRECT",
  "DOMAIN-SUFFIX,msftauth.net,DIRECT",
  "DOMAIN-SUFFIX,msftauthimages.net,DIRECT",
  "DOMAIN-SUFFIX,live.com,DIRECT",
  "DOMAIN-SUFFIX,live.net,DIRECT",
  "DOMAIN-SUFFIX,outlook.com,DIRECT",
  "DOMAIN-SUFFIX,office.com,DIRECT",
  "DOMAIN-SUFFIX,office.net,DIRECT",
  "DOMAIN-SUFFIX,office365.com,DIRECT",
  "DOMAIN-SUFFIX,sharepoint.com,DIRECT",
  "DOMAIN-SUFFIX,sharepointonline.com,DIRECT",
  "DOMAIN-SUFFIX,onedrive.com,DIRECT",
  "DOMAIN-SUFFIX,svc.ms,DIRECT",
  "DOMAIN,oneclient.sfx.ms,DIRECT",
  "DOMAIN,spoprod-a.akamaihd.net,DIRECT",
  "DOMAIN,aka.ms,DIRECT",
  "DOMAIN-SUFFIX,lync.com,DIRECT",
  "DOMAIN-SUFFIX,skype.com,DIRECT",
  "DOMAIN-SUFFIX,windows.com,DIRECT",
  "DOMAIN-SUFFIX,windows.net,DIRECT",
  "DOMAIN-SUFFIX,windowsupdate.com,DIRECT",
  "DOMAIN-SUFFIX,msftconnecttest.com,DIRECT",
  "DOMAIN-SUFFIX,msftncsi.com,DIRECT",
  "DOMAIN-SUFFIX,azure.com,DIRECT",
  "DOMAIN-SUFFIX,azure.net,DIRECT",
  "DOMAIN-SUFFIX,azureedge.net,DIRECT",
  "DOMAIN-SUFFIX,visualstudio.com,DIRECT",
  "DOMAIN-SUFFIX,vsassets.io,DIRECT",

  // Teams 通话和会议媒体连接
  "IP-CIDR,52.112.0.0/14,DIRECT,no-resolve",
  "IP-CIDR,52.122.0.0/15,DIRECT,no-resolve",
  "IP-CIDR6,2603:1063::/38,DIRECT,no-resolve",

  // Queqiao 鹊桥远程
  "PROCESS-NAME,queqiao-agent.exe,DIRECT",
  "PROCESS-NAME,queqiao-service.exe,DIRECT",
  "DST-PORT,47100,DIRECT",
  "DST-PORT,3478,DIRECT",

  // 其余连接走台湾节点
  "MATCH,🤖 AI-台湾",
];

function main(config) {
  const proxyCount = config?.proxies?.length ?? 0;
  const proxyProviderCount =
    typeof config?.["proxy-providers"] === "object"
      ? Object.keys(config["proxy-providers"]).length
      : 0;

  if (proxyCount === 0 && proxyProviderCount === 0) {
    throw new Error("配置文件中未找到任何代理");
  }

  config["mode"] = "rule";
  config["dns"] = dnsConfig;
  delete config["rule-providers"];

  config["proxy-groups"] = [
    {
      ...groupBaseOption,
      name: "🇹🇼 台湾-自动",
      type: "url-test",
      proxies: [],
      "include-all": true,
      filter:
        "(台湾|台灣|TW|Taiwan|Tai Wan|TaiWan|🇹🇼|台北|新北|桃园|桃園|高雄|彰化|台中)",
    },
    {
      ...groupBaseOption,
      name: "🇹🇼 台湾-手动",
      type: "select",
      proxies: [],
      "include-all": true,
      filter:
        "(台湾|台灣|TW|Taiwan|Tai Wan|TaiWan|🇹🇼|台北|新北|桃园|桃園|高雄|彰化|台中)",
    },
    {
      ...groupBaseOption,
      name: "🤖 AI-台湾",
      type: "select",
      proxies: ["🇹🇼 台湾-自动", "🇹🇼 台湾-手动", "DIRECT"],
    },
  ];

  config["rules"] = rules;

  return config;
}
