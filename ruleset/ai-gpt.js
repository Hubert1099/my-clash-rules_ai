// Clash Meta / Mihomo 全局扩展脚本 - 仅 GPT 模式
// 逻辑：仅 ChatGPT / OpenAI / Codex 相关流量走台湾节点，其余全部直连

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
  // 桌面端 / CLI 进程
  "PROCESS-NAME,ChatGPT.exe,🤖 AI-台湾",
  "PROCESS-NAME,codex.exe,🤖 AI-台湾",

  // OpenAI / ChatGPT / Sora 核心域名
  "DOMAIN-SUFFIX,openai.com,🤖 AI-台湾",
  "DOMAIN-SUFFIX,chatgpt.com,🤖 AI-台湾",
  "DOMAIN-SUFFIX,oaistatic.com,🤖 AI-台湾",
  "DOMAIN-SUFFIX,oaiusercontent.com,🤖 AI-台湾",
  "DOMAIN-SUFFIX,sora.com,🤖 AI-台湾",
  "DOMAIN-SUFFIX,ai.com,🤖 AI-台湾",
  "DOMAIN-KEYWORD,openai,🤖 AI-台湾",

  // OpenAI 关联 CDN 与验证/遥测域名
  "DOMAIN,chat.openai.com.cdn.cloudflare.net,🤖 AI-台湾",
  "DOMAIN,openaiapi-site.azureedge.net,🤖 AI-台湾",
  "DOMAIN,openaicom-api-bdcpf8c6d2e9atf6.z01.azurefd.net,🤖 AI-台湾",
  "DOMAIN,openaicomproductionae4b.blob.core.windows.net,🤖 AI-台湾",
  "DOMAIN,production-openaicom-storage.azureedge.net,🤖 AI-台湾",
  "DOMAIN,o33249.ingest.sentry.io,🤖 AI-台湾",

  // 其余所有流量直连
  "MATCH,DIRECT",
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
