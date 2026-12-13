export interface NavChild {
  label: string;
  href: string;
  desc?: string;
}

export interface NavItem {
  label: string;
  href: string;
  children?: NavChild[];
}

export const PRIMARY_NAV: NavItem[] = [
  {
    label: '首页',
    href: '/',
  },
  {
    label: '机场推荐',
    href: '/recommendations/',
    children: [
      { label: '2026机场推荐', href: '/articles/2026-jichang-tuijian-guide/', desc: '2026年度机场选购与观察总览' },
      { label: '2026梯子推荐', href: '/articles/2026-tizi-tuijian-guide/', desc: '梯子选购标准、场景分类与避坑方法' },
      { label: '机场排行榜', href: '/ranking/', desc: '按套餐、线路与兼容性整理的编辑观察榜' },
      { label: '机场对比', href: '/compare/', desc: '多品牌横向参数与套餐资料对比工具' },
      { label: '机场选购指南', href: '/articles/how-to-choose-jichang/', desc: '从线路、协议到计费的完整决策框架' },
    ],
  },
  {
    label: '品牌观察',
    href: '/brands/',
    children: [
      { label: '机场品牌库', href: '/brands/', desc: '可扩展的机场品牌资料与核验档案' },
      { label: '机场品牌评测', href: '/articles/jichang-brand-directory/', desc: '品牌维度拆解与独立观察方法' },
      { label: '品牌横向对比', href: '/articles/jichang-brand-comparison-guide/', desc: '跨品牌套餐、协议与适用人群对照' },
      { label: '套餐价格观察', href: '/plans/', desc: '月付、年付、一次性流量套餐结构观察' },
      { label: '品牌资料更新', href: '/changelog/', desc: '资料核验、价格变动与内容修订日志' },
    ],
  },
  {
    label: '线路图鉴',
    href: '/lines/',
    children: [
      { label: '中转机场', href: '/articles/transit-jichang-guide/', desc: '国内入口转发至落地节点的主流方案' },
      { label: 'BGP机场', href: '/articles/bgp-jichang-guide/', desc: '多线BGP融合入口与动态路由选路解析' },
      { label: '直连机场', href: '/articles/direct-jichang-guide/', desc: '无国内中转的直连架构与适用边界' },
      { label: 'IPLC线路', href: '/articles/iplc-vs-iepl-guide/', desc: '国际私用出租电路与专线技术特征' },
      { label: 'IEPL线路', href: '/articles/iplc-vs-iepl-guide/#iepl', desc: '国际以太网专线与IPLC的工程差异' },
      { label: '线路类型对比', href: '/articles/transit-vs-direct-jichang/', desc: '中转、BGP、直连与专线的选择逻辑' },
    ],
  },
  {
    label: '客户端中心',
    href: '/clients/',
    children: [
      { label: 'Windows客户端', href: '/articles/windows-jichang-clients/', desc: 'Clash Verge、Clash Meta、V2RayN 等选型' },
      { label: 'Mac客户端', href: '/articles/mac-jichang-clients/', desc: 'macOS 主流代理工具与权限配置' },
      { label: 'Android客户端', href: '/articles/android-jichang-clients/', desc: 'v2rayNG、Clash Meta for Android 指南' },
      { label: 'iOS客户端', href: '/articles/ios-jichang-clients/', desc: 'Shadowrocket、Quantumult X、Stash 对比' },
      { label: 'Linux客户端', href: '/articles/linux-jichang-clients/', desc: 'sing-box、mihomo 命令行与系统代理配置' },
    ],
  },
  {
    label: '协议百科',
    href: '/protocols/',
    children: [
      { label: 'SS协议', href: '/articles/shadowsocks-protocol-guide/', desc: 'Shadowsocks 加密模型与生态演变' },
      { label: 'SSR协议', href: '/articles/ssr-protocol-guide/', desc: 'ShadowsocksR 混淆参数与历史兼容' },
      { label: 'V2Ray', href: '/articles/v2ray-protocol-guide/', desc: 'VMess 架构、传输层与多路复用详解' },
      { label: 'Trojan', href: '/articles/trojan-protocol-guide/', desc: '基于 TLS 伪装的轻量级代理协议' },
      { label: 'VLESS', href: '/articles/vless-protocol-guide/', desc: '无冗余加密的现代传输协议与 Reality' },
      { label: 'sing-box', href: '/articles/sing-box-protocol-guide/', desc: '新一代通用代理核心与多协议配置体系' },
    ],
  },
  {
    label: '使用教程',
    href: '/tutorials/',
    children: [
      { label: 'Clash教程', href: '/articles/clash-verge-tutorial/', desc: 'Clash Verge Rev 订阅导入与分流规则' },
      { label: 'Shadowrocket教程', href: '/articles/shadowrocket-tutorial/', desc: 'iOS 小火箭订阅添加与节点测速设置' },
      { label: 'V2RayN教程', href: '/articles/v2rayn-tutorial/', desc: 'Windows 端 V2RayN 核心配置与路由' },
      { label: 'v2rayNG教程', href: '/articles/v2rayng-tutorial/', desc: 'Android 端 v2rayNG 订阅与分应用代理' },
      { label: 'Quantumult X教程', href: '/articles/quantumult-x-tutorial/', desc: '圈X 策略组、分流规则与重写基础' },
      { label: 'Stash教程', href: '/articles/stash-tutorial/', desc: 'iOS 端兼容 Clash 配置的优雅方案' },
    ],
  },
  {
    label: '故障排查',
    href: '/troubleshooting/',
    children: [
      { label: '连接失败', href: '/articles/node-connection-failure-troubleshooting/', desc: '节点超时、DNS 污染与系统时间排查' },
      { label: '订阅失效', href: '/articles/subscription-failure-troubleshooting/', desc: '订阅拉取失败、域名变更与格式转换' },
      { label: '客户端无法启动', href: '/articles/node-connection-failure-troubleshooting/#client-launch', desc: '内核权限、端口占用与系统代理冲突' },
      { label: '配置错误', href: '/articles/subscription-import-tutorial/', desc: 'YAML 语法、内核不匹配与规则集异常' },
      { label: '节点异常', href: '/articles/node-connection-failure-troubleshooting/#node-anomaly', desc: '单节点波动、落地 IP 变化与出口切换' },
    ],
  },
];

export const FOOTER_CORE_LINKS: NavChild[] = [
  { label: '2026机场推荐', href: '/articles/2026-jichang-tuijian-guide/' },
  { label: '2026梯子推荐', href: '/articles/2026-tizi-tuijian-guide/' },
  { label: '机场排行榜', href: '/ranking/' },
  { label: '机场品牌库', href: '/brands/' },
  { label: '品牌横向对比', href: '/compare/' },
  { label: '套餐价格观察', href: '/plans/' },
];

export const FOOTER_KNOWLEDGE_LINKS: NavChild[] = [
  { label: '线路观察室', href: '/lines/' },
  { label: 'IP类型指南', href: '/ip-types/' },
  { label: '代理协议百科', href: '/protocols/' },
  { label: '全平台客户端中心', href: '/clients/' },
  { label: '使用教程合集', href: '/tutorials/' },
  { label: '故障观察室', href: '/troubleshooting/' },
];

export const FOOTER_LEGAL_LINKS: NavChild[] = [
  { label: '关于我们', href: '/about/' },
  { label: '隐私政策', href: '/privacy/' },
  { label: '服务条款', href: '/terms/' },
  { label: '免责声明', href: '/disclaimer/' },
  { label: '内容纠错', href: '/corrections/' },
  { label: '更新记录', href: '/changelog/' },
  { label: 'Sitemap', href: '/sitemap-index.xml' },
];
