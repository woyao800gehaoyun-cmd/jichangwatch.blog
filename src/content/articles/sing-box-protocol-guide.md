---
title: "sing-box 机场与通用代理核心指南：JSON 架构、全协议生态与主流机场协议区别总览"
seoTitle: "sing-box 机场与协议指南：核心架构、多协议支持与机场协议区别｜机场观察"
description: "厘清 sing-box 并非单一传输协议而是新一代通用代理平台的技术定位，深度拆解其 JSON 配置架构、SRS 二进制规则集、对 VLESS/Trojan/Hysteria2/TUIC/SS 的统一支持，并附上主流机场协议区别全景对照表。"
category: "protocols"
cluster: "protocols"
primaryKeyword: "sing-box机场"
secondaryKeywords:
  - "sing-box协议"
  - "机场协议区别"
directAnswer: "sing-box 并不是某一种具体的网络传输协议，而是由 SagerNet 团队开发的“新一代通用代理平台（Universal Proxy Platform）”与底层核心。它以高度规范化的 JSON 架构统一承载了 Shadowsocks（含 SS 2022）、VMess、VLESS（Vision/REALITY）、Trojan、Hysteria2、TUIC v5、WireGuard 等几乎全部主流现代协议，并通过原生二进制规则集（SRS）、高性能 TUN 接管与跨平台官方客户端（SFA/SFI/SFM）迅速成为机场与软路由生态的事实标准之一。"
publishedAt: "2026-12-13"
updatedAt: "2026-12-13"
isPillar: true
featured: true
order: 23
platform: "通用"
faq:
  - question: "sing-box 是一种新的代理协议吗？为什么很多机场都在推“sing-box 订阅”？"
    answer: "不是。sing-box 是类似于 V2Ray、Xray-core、Mihomo 的“代理核心引擎”，而不是像 Trojan 或 VLESS 那样的单一线缆协议。机场提供“sing-box 订阅”，是因为它下发的是一份完整的 sing-box JSON 配置文件，可以在同一份配置里原生混合承载 VLESS REALITY、Hysteria2、TUIC、SS 2022 等最新协议以及高效的 SRS 分流规则，无需再依赖复杂的第三方订阅转换。"
  - question: "sing-box 和 Mihomo（Clash.Meta）有什么区别？普通用户怎么选？"
    answer: "两者都是当前最活跃的现代代理核心，均支持 SS 2022、VLESS REALITY、Hysteria2、TUIC 等现代协议。区别在于：Mihomo 延续了 Clash 的 YAML 配置生态，拥有极其丰富的中文 GUI 客户端（如 Clash Verge Rev、Mihomo Party、CMFA），对习惯 Clash 规则组的用户最友好；sing-box 采用结构严谨的 JSON 配置与 SRS 二进制规则集，内存占用控制出色，且在移动端（iOS/Android/macOS 官方客户端 SFI/SFA/SFM）及 OpenWrt 软路由（HomeProxy）中表现极为稳健。"
  - question: "为什么 sing-box 机场经常同时搭配 Hysteria2 或 TUIC 节点？"
    answer: "传统 TCP 协议（如 SS、VMess、Trojan、VLESS）在跨国高丢包、晚高峰拥塞的公网直连链路上容易触发 TCP 拥塞回退而降速。Hysteria2 与 TUIC 基于 UDP/QUIC 传输并引入了激进或现代拥塞控制算法（如 Brutal / BBR），在弱网直连下能大幅提升吞吐表现。sing-box 原生且高效地实现了这些 QUIC 协议，因此成为混合部署 TCP + UDP 协议机场的理想承载核心。"
  - question: "机场协议区别这么大，2026 年普通用户应该如何快速选型？"
    answer: "可以按“线路形态优先，协议其次”的原则判断：若是国内中转或 IPLC/IEPL 专线机场，Shadowsocks AEAD/2022 或 Trojan 效率高且稳定；若是公网直连机场，优先看是否支持 VLESS（Vision + REALITY）、Trojan 或 Hysteria2/TUIC（需注意运营商对 UDP 的 QoS 策略）；无论选哪种协议，客户端内核尽量选择仍在维护的 sing-box 或 Mihomo 生态。"
  - question: "sing-box 支持旧版的 SSR（ShadowsocksR）协议吗？"
    answer: "不支持。sing-box 的设计目标是面向现代安全协议与简洁高效的内核代码库，因此刻意没有引入已于 2017 年停止维护的 SSR 协议。如果你仍有遗留 SSR 订阅，应先迁移至现代协议，或在过渡期使用保留历史兼容层的客户端。"
  - question: "为什么我把机场的 sing-box 订阅导进新版 SFI/SFA 客户端后，报语法废弃或直接启动失败？"
    answer: "因为 sing-box 的配置规范迭代节奏非常快（例如 1.8 版用 rule_set 取代旧版 geoip/geosite，1.11/1.12 版进一步重构了入站嗅探与路由动作 rule_action 字段）。如果机场后台的订阅模板长期没同步升级，就会与最新版客户端产生语法断代。解决方法是去机场工单反馈更新模板、改用兼容最新规范的转换规则，或在过渡期先切换至同一机场提供的 Mihomo 订阅。"
relatedSlugs:
  - "shadowsocks-protocol-guide"
  - "v2ray-protocol-guide"
  - "trojan-protocol-guide"
  - "vless-protocol-guide"
references:
  - title: "sing-box 官方技术文档"
    note: "涵盖 JSON 配置规范、Inbounds/Outbounds 协议矩阵、Route 路由与 SRS 规则集定义"
    url: "https://sing-box.sagernet.org/"
  - title: "SagerNet / sing-box GitHub 仓库"
    note: "sing-box 开源核心代码库与版本变更记录"
    url: "https://github.com/SagerNet/sing-box"
  - title: "Hysteria 2 官方协议文档"
    note: "基于 QUIC 与 HTTP/3 伪装的高吞吐 UDP 代理协议，为 sing-box 原生支持的重要出站协议"
    url: "https://v2.hysteria.network/"
  - title: "TUIC v5 协议规范参考"
    note: "基于 QUIC 多路复用与 0-RTT 握手的低延迟代理协议"
    url: "https://github.com/EAimTY/tuic"
---

走到[代理协议百科](/protocols/)这一站，前面五篇我们已经把 [Shadowsocks](/articles/shadowsocks-protocol-guide/)、[SSR](/articles/ssr-protocol-guide/)、[V2Ray / VMess](/articles/v2ray-protocol-guide/)、[Trojan](/articles/trojan-protocol-guide/) 和 [VLESS](/articles/vless-protocol-guide/) 逐一拆到了字节级别。但只要你打开 2026 年任何一家主流机场的后台订阅页，在“Clash 订阅”旁边几乎都会看到一个越来越显眼的按钮——**sing-box 订阅**。

很多人第一反应会犯嘀咕：“是不是又出了一个比 VLESS REALITY 还牛的新加密协议叫 sing-box？”

先把概念一次性摆正：**sing-box 根本不是某一种具体的线缆传输协议，它是一个大一统的“通用代理平台与底层核心引擎（Universal Proxy Platform）”**。打个通俗的比方：如果把 SS 2022、Trojan、VLESS REALITY、Hysteria2、TUIC 看成不同口径的弹药，那么 sing-box 就是一把能同时兼容所有现代口径、重量更轻、散热更好、还自带全套光学瞄准镜（SRS 规则集与 DNS 分流）的模块化步枪平台。

这篇文章不光会彻底讲透 sing-box 的 JSON 架构、SRS 二进制规则集、DNS 防泄漏、QUIC 协议双雄（Hysteria2/TUIC）和链式代理（`detour`），还会坦诚聊一聊它令人头疼的**版本破坏性更新痛点**，并在后半段奉上**全站主流机场协议区别全景总表**与四类用户的实战决策指南，帮你把整套代理协议认知彻底串成闭环。

## 一、重新认识 sing-box：终结“一协议一内核”的碎片化时代

在 sing-box 真正成熟之前，折腾多协议的体验其实相当分裂。那时候你的电脑和手机里往往得塞好几个软件：
- 想尝鲜 VLESS + XTLS-Vision + REALITY，得开基于 **Xray-core** 的 v2rayN/v2rayNG；
- 想在晚高峰丢包的廉价直连线路上跑 Hysteria2 或 TUIC，又得外挂独立的 QUIC 内核二进制文件，经常进程崩溃、端口打架；
- 想享受优雅的策略组自动测速和 YAML 分流，大家习惯用 Clash，结果原版 Clash 在 2023 年底突然删库归档，社区才紧急拉起 **Mihomo（Clash.Meta）** 接棒。

由 SagerNet 团队用 Go 语言从零重写打造的 **sing-box**，从诞生第一天就带着极强的架构洁癖：

1. **果断甩掉历史包袱，绝不向古董妥协**：它直接拒绝收录早在 2017 年停更的 SSR，也砍掉了大量 V2Ray 时代遗留的冗余配置语法，把全部工程精力集中在 SS AEAD/2022、VMess AEAD、VLESS（Vision/REALITY）、Trojan、Hysteria2、TUIC v5、WireGuard 这些现代主流标准上。
2. **把内存占用压到极致（iOS 与低配软路由的救星）**：懂点系统底层的老玩家都知道，苹果给 iOS 的 `Network Extension`（VPN 后台扩展进程）划了一条极其残酷的**内存死线（仅约 50MB）**。以前用老内核加载十几兆的 `geoip.dat` 和 `geosite.dat`，刚切换完网络或者更新完规则，内存一飙直接触发系统 OOM 强杀，表现为手机锁屏一会儿梯子就自己掉线。sing-box 用紧凑的二进制 **SRS 规则集（`.srs`）** 彻底取代了笨重的全量文本和旧数据库，启动内存瞬间砍半，在 iPhone、Apple TV 和 256MB 内存的小软路由上稳如磐石。
3. **服务端与客户端 100% 同构**：同一个 `sing-box` 二进制文件，装在你电脑/手机/路由器上是全能客户端，扔到海外 VPS 或机场落地机上直接就是高性能多协议服务端。少了一半跨项目协议解析打架的破事。
4. **官方亲自下场维护全套苹果与安卓原生客户端**：不同于很多只写命令行核心、把界面全丢给第三方社区的开源项目，sing-box 官方直接用 Swift 和 Kotlin 维护了 **SFI（iOS/tvOS）**、**SFM（macOS）** 和 **SFA（Android）**，还支持 iCloud 跨苹果设备无缝同步配置，且完全免费开源。

## 二、掀开引擎盖：sing-box 的六大 JSON 核心模块与底层黑科技

跟 Clash 生态偏爱缩进敏感的 YAML 不同，sing-box 采用结构极其严谨的 **JSON** 配置文件。只要看懂下面这六个顶级模块，你就能一眼读懂任何一份 sing-box 机场订阅的运行脉络：

```text
sing-box JSON 完整配置文件
├── log          —— 控制日志输出级别（排查报错时调成 debug/info）
├── dns          —— 多上游加密 DNS（DoH/DoT/DoQ）、FakeIP 虚拟池与防泄漏分流规则
├── inbounds     —— 本地接管大门（TUN 虚拟网卡、Mixed HTTP/SOCKS5、Linux TProxy 透明代理）
├── outbounds    —— 出口节点与策略组（SS/VMess/VLESS/Trojan/Hy2/TUIC + selector/urltest）
├── route        —— 路由调度大脑（结合 .srs 二进制规则集与动作规则决定直连、代理或拦截）
└── experimental —— 外部控制面板 API（兼容 Clash API / MetaCubeXD / Yacd）与本地状态缓存
```

### 1. 革命性的 `rule_set`（SRS 二进制规则集）

早年的代理分流非常笨重：你想把国内网站直连、广告域名拦截、流媒体走日本节点，客户端必须把几万条明文域名和 IP 段（或者几十兆的 `geosite.dat`）一股脑全塞进内存建树。

sing-box 推出的 **SRS（sing-box Rule-Set）** 把这事做得极其现代：
- 规则维护者在云端提前把庞大的文本规则编译成极度紧凑的二进制 `.srs` 文件（比如 `geosite-cn.srs`、`geoip-cn.srs`、`geosite-netflix.srs`）；
- 客户端只需在配置里声明远程 `rule_set` 链接，启动时按需拉取并缓存在本地 `cache_file`（SQLite 数据库 `cache.db`）里；
- 内存占用骤降、匹配速度飙升，且支持后台静默定时热更新，不用每次改几条域名规则就去下载几十兆的巨型数据库。后来连隔壁的 Mihomo 也迅速跟进推出了类似的二进制 MRS 规则格式，足见这一设计有多成功。

### 2. DNS 分流防泄漏与 FakeIP 极速响应

在代理工程界有一句名言：**“一半的网络慢和解锁失败，根源不在节点，全在 DNS。”** sing-box 把 DNS 模块做成了一套独立且精密的路由流水线：

- **境内外 DNS 彻底隔离**：你可以在 `dns` 里同时配一个境内加密 DNS（比如阿里 DoH `https://dns.alidns.com/dns-query`，指定走 `direct` 出口）和一个境外加密 DNS（比如 Cloudflare DoH，指定走代理出口），然后直接复用 `rule_set`。结果就是：访问淘宝、B 站时由国内 DNS 返回离你最近的本地 CDN 节点，网速满格不绕路；访问 Google、YouTube 时直接通过代理隧道在海外解析，彻底根治运营商本地 DNS 污染与跨区定位漂移。
- **FakeIP（`198.18.0.0/15`）消除 DNS 阻塞**：在 TUN 虚拟网卡或软路由透明代理模式下，传统 `Redir-Host` 模式必须先等远程 DNS 绕地球一圈把真实 IP 查回来，浏览器才敢发 TCP 连接，白白多等几十上百毫秒。开启 sing-box 的 **FakeIP** 后，只要本机应用查一个境外域名，sing-box 会在 1 毫秒内瞬间编造一个保留网段里的假 IP（如 `198.18.0.12`）塞给浏览器，同时在本地记好“假 IP ↔ 真实域名”的映射表；浏览器拿到假 IP 立刻发起 TCP 连接，sing-box 拦住后直接把**原始域名**扔给海外落地机去远程解析并建连！不仅网页首屏快得像开了挂，还彻底杜绝了本地 DNS 泄漏。*(小坑提醒：FakeIP 有时会跟部分依赖真实 IP 检测的局域网内网软件、企业 VPN 客户端或少数反作弊游戏冲突，此时在 DNS 规则里把相关域名排除出 FakeIP 即可。)*

### 3. 现代 TUN 虚拟网卡与进程级精准分流

传统的“系统 HTTP 代理”只能管住听话的浏览器，像 Windows 终端里的 `git`、`curl`、`pip`、Docker、WSL2、Steam 游戏联机以及很多自带网络栈的桌面软件根本不理会系统代理设置。

sing-box 在 `inbounds` 里原生集成了极其强悍的 **TUN 虚拟网卡**（支持 `system`、`gvisor` 和兼顾性能与兼容的 `mixed` 三种协议栈），直接在操作系统网络层接管全部 TCP 和 UDP 流量。再加上 `auto_detect_interface`（自动追踪当前正在联网的 Wi-Fi/网线网卡，避免流量回环死循环）以及基于 `process_name`（进程名）的路由规则——比如你可以精准写一条规则：“让 `qbittorrent.exe` 强制直连不烧机场流量，让 `claude.exe` 或 `cursor.exe` 强制走美国原生节点”，颗粒度细到发指。

### 4. 单核通吃全现代协议栈

在 `outbounds` 模块里，sing-box 用完全统一的接口收编了 2026 年几乎所有活跃的现代代理协议：

| 协议大类 | sing-box 原生支持协议 | 核心工程定位 |
| :--- | :--- | :--- |
| 轻量对称加密 | **Shadowsocks (AEAD / SS 2022)** | 0-RTT 极简转发，支持 SIP022 BLAKE3、EIH 多用户与 UoT，中转/专线首选 |
| V2Ray / Xray 家族 | **VMess / VLESS** | 完整支持 AEAD、WS/gRPC/HTTPUpgrade、**XTLS-Vision** 与 **REALITY** |
| 原生 TLS 伪装 | **Trojan** | 复用标准 TLS 1.3，零双重加密，支持 uTLS 浏览器指纹模拟 |
| 新一代 QUIC / UDP | **Hysteria2 / TUIC v5** | 基于 QUIC 彻底消除 TCP 队头阻塞，高丢包公网直连弱网提速神器 |
| 隧道与多跳补充 | **WireGuard / AnyTLS / SSH / ShadowTLS** | 极其方便拿来做链式代理落地（例如串接 Cloudflare WARP 或独享静态家宽） |

### 5. 实战解剖：一份现代 sing-box JSON 订阅是怎么把 DNS、嗅探和路由串成闭环的？

很多老玩家看 Clash YAML 顺风顺水，一打开 sing-box 的 JSON 文件就头大，其实它的执行流水线比 Clash 还要干净直白。下面用人话走一遍“你在浏览器输入 `www.google.com` 并按下回车”后，数据包在现代 sing-box（1.11+ 规范）内部经历的完整旅程：

```text
应用发起连接 (DNS 查询 + TCP/UDP 包)
   │
   ▼
[1. inbounds 入站]      ── TUN 虚拟网卡 / Mixed 混合端口拦截流量
   │
   ▼
[2. route 预处理动作]   ── protocol=dns 触发 hijack-dns；普通流量触发 sniff 嗅探真实域名
   │
   ▼
[3. dns 精细分流]       ── 命中 geosite-cn.srs 走国内 DoH；境外域名秒返 FakeIP 或走代理 DoH
   │
   ▼
[4. route 规则路由]     ── 私有 IP/国内名单直连；AI/流媒体进专属分组；其余走 final 默认组
   │
   ▼
[5. outbounds 协议出站] ── 封装成 SS 2022 / VLESS REALITY / Trojan / Hysteria2 发出
```

1. **进门（`inbounds`）**：浏览器发出的 DNS 查询和后续 TCP/UDP 包，首先被系统里的 `tun` 虚拟网卡（或 `mixed` 混合代理端口）一把截住，送进内核路由引擎。
2. **协议嗅探与 DNS 劫持（`route.rules` 的 `action` 动作）**：在 sing-box 1.11+ 的新规范里，流量进到 `route` 后第一件事不是急着选节点，而是先过两道高优先级动作规则：遇到 UDP 53 端口的 DNS 请求，直接触发 `"action": "hijack-dns"`，交给内置的 `dns` 模块接管，不让运营商本地 DNS 染指；遇到普通 TCP/UDP 流量，先触发 `"action": "sniff"` 嗅探出明文 HTTP Host 或 TLS SNI 里的真实域名，还原被 FakeIP 或 IP 直连掩盖的访问意图。
3. **DNS 分流（`dns.rules`）**：被劫持进来的 DNS 请求，会去撞 `rule_set` 里的 `.srs` 二进制名单——撞上 `geosite-cn.srs`（比如百度、淘宝、B 站），立刻走 `local` 国内加密 DNS 直连解析；没撞上国内名单的境外域名（比如 `www.google.com`），如果开了 FakeIP 就 1 毫秒瞬间吐出一个 `198.18.x.x` 虚拟 IP，没开 FakeIP 就通过代理节点去查 Cloudflare/Google DoH。
4. **精准路由出站（`route.rules` → `outbounds`）**：拿到真实域名后，路由引擎按顺序匹配：私有局域网 IP（`ip_is_private: true`）直接 `direct` 放行；命中 `geosite-cn` 或 `geoip-cn` 走 `direct` 直连；命中 `geosite-openai` 或 `geosite-netflix` 扔进专门的 AI/流媒体策略组；其余漏网海外流量统一落入 `route.final` 指定的默认代理组（`selector` 或 `urltest` 自动测速组）。

**排查神技（血泪教训）**：如果你自己手写 sing-box 配置开启了 TUN 模式，结果发现“连国内百度都打不开、日志里全是 DNS 超时”，99% 的原因就是你在 `route.rules` 最顶部漏写了 `"protocol": "dns", "action": "hijack-dns"`，或者把国内 DNS 服务器的出口误配成了代理节点导致死循环！把这条规则放在路由表第一行，问题瞬间消失。

### 6. 服务端同构运维红利：为什么越来越多机场和自建玩家把后端也换成了 sing-box？

除了客户端轻量好用，sing-box 在海外服务端同样掀起了静悄悄的革命。早年运维一台同时提供 SS 2022、VLESS REALITY 和 Hysteria2 的落地服务器，必须在 Linux 里同时装三个完全不同的后台守护进程（`shadowsocks-rust` + `xray` + `hysteria`），维护三套配置文件、三个 systemd 服务和三套证书续期脚本，光排查端口冲突和内存泄漏就够喝一壶的。

换成单二进制的 **sing-box 服务端**后，一份 JSON 配置里可以同时开出多个 `inbounds` 监听：TCP 443 跑 VLESS REALITY，UDP 443 跑 Hysteria2/TUIC，高位端口跑 SS 2022，还能直接调用内核原生内置的 **ACME 自动申请与续期 TLS 证书**功能，甚至连出站分流（比如把落地机上的流媒体域名通过 `detour` 自动转发给解锁机）都在同一个进程里零开销完成。这种极简统一的运维体验，正是 2026 年各大新锐机场和自建脚本全面倒向 sing-box 的深层推手。

## 三、sing-box 的两大杀手锏：QUIC 双雄与原生 `detour` 链式代理

除了省内存和全协议兼容，真正让无数进阶玩家和新型机场彻底倒向 sing-box 的，是下面这两项极具实战威力的能力。

### 1. Hysteria2 与 TUIC v5：当晚高峰 TCP 彻底拥堵时的 QUIC 破局者

前面我们聊过的 SS、VMess、Trojan、VLESS 骨子里都是 **TCP 协议**。标准 TCP 有一个极其“老实本分”的脾气（拥塞控制机制）：只要跨国公网直连线路在晚上九点出现 3%–5% 的丢包，TCP 就会以为整条海底光缆快堵死了，立刻把发送窗口砍半减速，结果本来 500M 的宽带瞬间掉到 2Mbps，看 1080p 都转圈。

sing-box 原生内置的两大基于 **UDP / QUIC（TLS 1.3）** 的现代协议，直接把这套剧本掀翻了：
- **Hysteria2（“暴力美学”弱网救星）**：外层完全伪装成标准的 HTTP/3（QUIC）流量，遇到非授权探测同样支持透明回落至伪装网站（Masquerade）；最狠的是它引入了可由用户声明目标带宽的 **Brutal 拥塞控制算法**——哪怕链路在丢包，只要还没到你设定的速率上限，它依然按照目标发包速率并辅以适度丢包重传强行顶着往前冲！在晚高峰丢包严重的廉价海外直连 VPS 上，Hysteria2 经常能把原本 5Mbps 的龟速硬生生拉回 200Mbps 以上。
- **TUIC v5（“优雅敏捷”低延迟先锋）**：同样基于 QUIC，但性格比 Hysteria2 温和得多。它默认采用现代 BBR 拥塞控制，主打 **0-RTT QUIC 建连**、独立流多路复用（彻底消除 HTTP/2 的 TCP 队头阻塞）和原生高效 UDP 转发，在网页密集交互、即时通讯和语音通话里干脆利落，且对公网带宽的侵略性更低。

**必须泼一盆现实的冷水**：UDP/QUIC 协议绝不是万灵药！国内部分省份的家用宽带运营商、以及绝大多数大学校园网和企业内网，会对持续高流量的 UDP 连接实施极其凶残的 **UDP QoS 限速甚至直接黑洞断流**（表现为前 30 秒跑出 300Mbps，第 31 秒突然掉成 0KB/s 彻底断网）。而且 Hysteria2 这种激进发包如果被机场大面积滥用，很容易把整个机房出口打爆。因此，最聪明的用法永远是在 sing-box 订阅里**同时备着 TCP 主力（SS 2022 / Trojan / VLESS REALITY）和 QUIC 突击队（Hysteria2 / TUIC）**——平时稳稳跑 TCP，遇到弱网丢包且当地不限 UDP 时一键切 QUIC 救场。

如果你正在用 Hysteria2 节点，还有两个极其容易把速度越调越慢的实战细节必须搞清楚：
- **千万别瞎填 `up_mbps` / `down_mbps` 带宽上限**：很多人以为把客户端配置里的下载带宽填成 `1000` Mbps 就能白嫖千兆网速，结果反而卡成 PPT！因为 Brutal 拥塞控制是严格按照你填的数值往外发包的——如果你家宽带实际只有 100M、或者晚高峰物理出口只剩 80M，强行填 500M 会让你的客户端拼命往狭窄的管子里塞垃圾包，瞬间引发严重缓冲膨胀和连环丢包，有效速率反而暴跌。正确的填法是按你本地宽带实际签约速率的 **80%–100%** 实事求是地填（比如 200M 宽带填 `150`–`200`，上行通常填 `20`–`50`），或者留空让 Hysteria2 自动退回温和的 BBR 模式。
- **端口跳跃（Port Hopping）的真实作用**：部分高阶 Hysteria2 机场会在服务端配合防火墙 `DNAT` 把几万个连续 UDP 端口（例如 `20000-50000`）映射到同一个服务端口，客户端每隔几十秒自动换一个目标 UDP 端口通信。这招能有效打散运营商针对“单一 UDP 五元组长时间大流量”的定向 QoS 限速，让原本 30 秒就断流的宽带重新稳住吞吐。不过在完全一刀切封死全端口 UDP 的严苛校园网里，端口跳跃依然无解，乖乖切回 443 TCP 的 Trojan 或 VLESS 才是正道。

### 2. 原生 `detour` 链式代理：五行 JSON 拼出“高速专线 + 纯净家宽”

在[原生 IP 和住宅 IP 区别全解](/articles/native-ip-vs-residential-ip/)里我们提过一个极其经典的真实痛点：很多人为了用某些严查机房段的 AI 平台或本地服务，花钱买了一个独享的海外双 ISP 静态住宅 IP（或自建干净原生落地机），结果发现这台落地机直连回国内延迟高达 300ms、晚高峰丢包到连登录页面都刷不出来。

在 sing-box 里，解决这个问题优雅到只需要在落地节点的 JSON 里加**一行字段**：`"detour": "机场香港专线节点"`。

```text
你的电脑/手机
   │
   ▼  (第 1 跳：借道机场高速低延迟中转/专线，轻松跨越跨境公网拥堵)
[前置节点：机场香港/日本专线]
   │
   ▼  (第 2 跳：从海外高带宽机房直接高速互联至你的专属干净落地机)
[落地节点：独享原生双 ISP 静态住宅 IP (SOCKS5 / WireGuard / VLESS)]
   │
   ▼
目标高风控网站（只看到你 100% 独享纯净的住宅 IP，且全程延迟极低！）
```

sing-box 对所有出站协议原生支持任意多跳 `detour` 嵌套，不需要额外开两个软件互相套端口，也不需要写复杂的本地转发脚本。这让它不仅适合普通机场用户，更成了开发者和跨境团队构建定制网络拓扑的首选底座。

## 四、sing-box vs Mihomo（Clash.Meta）：两大现代王者怎么选？

到了 2026 年，个人代理内核的江湖其实已经收束成了双雄争霸：**sing-box** 和 **Mihomo（Clash.Meta）**。两者都开源、都活跃、都完整支持 SS 2022 / VLESS REALITY / Trojan / Hysteria2 / TUIC。普通用户到底该站哪边？别听网上的粉丝互喷，直接看下面这张客观对比：

| 对比维度 | sing-box | Mihomo (Clash.Meta) |
| :--- | :--- | :--- |
| 配置语言风格 | 结构极其严谨的 **JSON** | 人类阅读和手改更顺手的 **YAML** |
| 桌面端 GUI 生态 | 第三方 GUI（Hiddify、Karing、v2rayN、GUI.for.SingBox）持续壮大，但风格略分散 | **极其成熟统一**（Clash Verge Rev、Mihomo Party 体验打磨到了极致） |
| 苹果 / 安卓官方端 | **降维优势**（官方免费原生 SFI / SFM / SFA，iCloud 同步，Apple TV 支持极佳） | 依赖第三方生态（安卓 CMFA/FlClash 极好；iOS 需付费买 Stash/小火箭） |
| 内存与软路由表现 | **极致轻量化**（iOS 50MB 内存红线与 OpenWrt HomeProxy 表现顶尖） | 优秀（引入 MRS 二进制规则后大幅改善，但极限低内存下仍略逊于 sing-box） |
| 配置向后兼容性 | **最大痛点**：大版本频繁引入破坏性变更（1.8→1.11→1.12），旧订阅易报错 | **极度温和**：高度兼容老 Clash YAML 习惯，机场订阅几年不改模板也能照常跑 |
| 一句话推荐人群 | 苹果全家桶（尤其想免费用官方 SFI/SFM）、OpenWrt HomeProxy 玩家、多跳链式代理极客 | 绝大多数 Windows/macOS 桌面日常用户、习惯 Clash 策略组与覆写脚本的老玩家 |

**最实在的大实话**：你完全不必二选一！因为绝大多数现代客户端和机场都同时兼容这两大生态——电脑上用 Clash Verge Rev（Mihomo）享受顺滑的中文界面和覆写脚本，iPhone 和 Apple TV 上装官方免费的 SFI（sing-box）享受极低内存和永不 OOM 掉线，两者和平共处才是 2026 年最舒服的跨端方案。

### 跨端协同的小窍门：怎么同时维护两套内核不累人？

很多多设备玩家担心：“电脑跑 Mihomo YAML、手机和软路由跑 sing-box JSON，那我每次加一条自己常用的分流规则，岂不是要改两遍？”其实根本没那么麻烦，老手通常只守两条原则：
1. **尽量用机场原生下发的双订阅，少去手动魔改几百行规则**：主流机场后台如今大都同时提供“Clash Meta 订阅”和“sing-box 订阅”两个独立链接，直接各导各的，省去所有转换模板语法翻车的风险。
2. **自定义分流规则全部收敛到开源社区维护的远程规则集**：比如你希望把某组特定工作域名固定走美国节点、把公司内网固定直连，不需要把域名一条条写死在本地 YAML 和 JSON 里。在 Mihomo 里引用远程 `rule-providers`（MRS），在 sing-box 里引用同源的远程 `rule_set`（SRS），两边共用同一套极简的规则逻辑，平时几乎零维护成本。如果家里已经架设了 OpenWrt 软路由跑 HomeProxy（sing-box），那连手机、电脑和电视在家时都不用各自开客户端，只有出门切 5G 流量时才需要顺手点开手机里的 SFI/SFA，这才是真正的无感跨端体验。

## 五、全站全景总览：七大主流机场协议区别一表打尽

为了让你把整个[代理协议百科](/protocols/)的知识彻底装进一张脑图里，下面把 2026 年能见到的七类协议放在同一把工程标尺下拉通对比：

| 协议名称 | 底层传输 | 加密与伪装核心 | 时间同步要求 | 抗公网直连探测 | 中转 / 专线效率 | 最突出的优势 | 必须接受的局限 |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Shadowsocks AEAD** | TCP / UDP | AES-GCM / ChaCha20-Poly1305，无伪装 | 无 | 弱 | **极高** | 0-RTT 极简头部、硬件加速拉满、全平台 100% 兼容 | 公网裸跑高熵流易受 DPI 干扰 |
| **Shadowsocks 2022** | TCP / UDP | BLAKE3 + AEAD + 时间戳 + 首包填充 | ±30 秒 | 弱–中 | **极高** | 根治重放探测、原生单端口多用户、显式 UDP 会话 | 需现代内核；老版 CFW 不支持 |
| **SSR（历史遗留）** | TCP / UDP | 旧流式加密 + 静态假 HTTP/TLS 混淆 | 视插件 | 弱 | 中（已过时） | 历史单端口多用户先驱 | **2017 年停更**，缺乏 AEAD，sing-box/Xray 不支持 |
| **VMess (V2Ray)** | TCP / WS / gRPC | UUID + AEAD 头，可自由组合 WS/gRPC + TLS | **±90 秒** | 强（配 TLS） | 中–高 | **CDN 套盾容灾极强**，老旧全平台兼容极稳 | 套 TLS 存在双重加密，强依赖系统时间 |
| **Trojan** | TCP (+TLS) / WS | 原生 TLS 1.3 + 56B SHA-224 哈希 + 真网站回落 | 无 | 强 | 高 | 单层加密开销低、443 端口穿内网极强、兼容广 | 需自备域名证书，原生不穿 CDN，弱网 UDP 易阻塞 |
| **VLESS (Vision+REALITY)** | TCP / WS / gRPC / XHTTP | 无内层加密，Vision 抗 TLS-in-TLS，REALITY 借站 | 无* | **顶尖** | 高 | **无需自备域名证书**、极简无状态、反指纹天花板 | 内核门槛高；REALITY 不可套 CDN |
| **Hysteria2 / TUIC** | UDP (QUIC) | TLS 1.3 (QUIC) + HTTP/3 伪装 / Brutal 或 BBR | 无 | 中–强 | 中（专线无需） | **高丢包公网直连提速神效**、消除 TCP 队头阻塞 | 极易受国内宽带/校园网 UDP QoS 限速或断流 |

*(\*注：VLESS 协议本身无时间窗限制，但若服务端对 REALITY 显式开启了 `maxTimeDiff` 防重放校验，本机时间仍需保持基本准确。)*

## 六、sing-box 生态全平台客户端兼容矩阵

sing-box 既有官方亲儿子系列，也有一大批体验极佳的第三方跨平台客户端。更多界面截图与深度上手教程请见[客户端中心](/clients/)和 [sing-box 客户端教程](/articles/sing-box-client-tutorial/)。

| 平台 | 推荐主力客户端 | 生态定位 | 原生 sing-box JSON | 实战特点与适用人群 |
| :--- | :--- | :--- | :--- | :--- |
| Windows | GUI.for.SingBox / Hiddify / Karing / v2rayN | 第三方桌面 GUI | 完整支持 | v2rayN 支持 Xray+sing-box 双核切换；Hiddify/Karing 对新手最友好 |
| macOS | **SFM (sing-box for macOS)** / Hiddify / Karing | 官方原生 / 第三方 | 完整支持 | SFM 原生适配 Apple Silicon，支持 iCloud 同步，免费开源极简 |
| Android | **SFA (sing-box for Android)** / NekoBox / Hiddify / Karing | 官方原生 / 第三方 | 完整支持 | SFA 极其轻巧省电，TUN 分应用代理稳如老狗 |
| iOS / tvOS | **SFI (sing-box for iOS)** / Shadowrocket / Stash / Karing | 官方原生 / 商业工具 | 完整支持 | **官方 SFI 免费且支持 Apple TV**，50MB 内存红线下稳居第一梯队 |
| Linux / 软路由 | **HomeProxy (OpenWrt)** / sing-box CLI / shellcrash | 软路由与服务器 | 完整支持 | HomeProxy 原生拥抱 nftables 与 SRS 规则集，界面清爽不臃肿 |

### 苹果官方 SFI 与 OpenWrt HomeProxy 的一线实操心得

在所有平台里，sing-box 口碑最炸裂的两个主场就是 **iOS/tvOS 官方客户端（SFI）** 和 **OpenWrt 软路由（HomeProxy）**，但用好它们各自有一两个老手才懂的窍门：

- **iPhone 与 Apple TV 的零成本完美搭档**：很多苹果用户为了在 Apple TV 上看 4K 流媒体，专门花钱买昂贵的付费代理软件。其实只要你有一个美区 Apple ID，直接免费下载官方开源的 **sing-box（SFI）** 就够了！手机上配好订阅并开启 iCloud 同步，Apple TV 端装好 tvOS 版 SFI 后，甚至支持手机扫码或局域网一键推送配置文件，完全不用拿着电视遥控器一个字母一个字母敲长串订阅链接。而且因为 SRS 二进制规则集内存控制极佳，在 iOS 50MB 后台扩展内存死线下几乎从不 OOM 崩溃闪退。
- **OpenWrt 软路由 HomeProxy 的 TProxy vs TUN 取舍**：在 OpenWrt 23.05+（原生 `fw4 / nftables`）上装 HomeProxy 时，很多玩家纠结到底开 `TProxy` 透明代理还是 `TUN` 模式。实战经验非常明确：在硬件性能一般、内存 256MB–512MB 的 ARM 软路由上，优先跑 **nftables TProxy**（内核态零虚拟网卡拷贝开销，吞吐率更高、CPU 更凉快）；只有在遇到某些极其古怪的内网多 VLAN 拓扑或 TProxy 规则与其他防火墙插件打架时，再切回 `TUN` 兜底。

## 七、按真实场景抄作业：四类用户的协议与核心选型指南

看完这么多技术原理，落到掏钱买订阅和装软件那一刻，其实只需要按你的真实网络环境对号入座：

1. **家庭宽带 + 中转 / IPLC / IEPL 专线机场（日常办公、写代码、看 4K 主力）**
   - **怎么选**：协议首选 **[Shadowsocks AEAD / SS 2022](/articles/shadowsocks-protocol-guide/)**，次选 **[Trojan](/articles/trojan-protocol-guide/)**；内核选 Mihomo 或 sing-box 均可。
   - **为什么**：专线已经帮你把跨境丢包和干扰挡在外面了，协议越轻、0-RTT 建连越快、硬件加解密越省电，日常体验就越丝滑。完全没必要在专线上去追 Hysteria2。
2. **公网直连线路 + 晚高峰跨国弱网（预算敏感型 / 自建玩家）**
   - **怎么选**：TCP 主力选 **[VLESS（XTLS-Vision + REALITY）](/articles/vless-protocol-guide/)** 或 **Trojan**；同时在 sing-box 里备一组 **Hysteria2 / TUIC v5** 节点。
   - **为什么**：直连环境既怕被识别又怕晚高峰丢包。平时用 VLESS REALITY 稳健抗干扰，一旦晚上九点 TCP 丢包降速，且你家宽带不掐 UDP，一键切 Hysteria2 往往能瞬间满血复活。
3. **严苛公司内网 / 大学校园网 / 极端时期容灾**
   - **怎么选**：监听 443 端口的 **[Trojan](/articles/trojan-protocol-guide/)**，外加支持 Cloudflare CDN 的 **[VMess](/articles/v2ray-protocol-guide/) 或 VLESS（WS/gRPC + TLS）**。
   - **为什么**：内网防火墙通常只放 80/443 TCP 且封死 UDP，标准 443 HTTPS 协议栈穿透率最高，CDN 套盾节点则能在直连 IP 波动时保底不断联。
4. **家庭 OpenWrt 软路由 + 全屋 Apple TV / 游戏机共享**
   - **怎么选**：**OpenWrt HomeProxy（sing-box 内核）** 或 **OpenClash（Mihomo 内核）**，优先配合中转 SS 2022 / Trojan 节点。
   - **为什么**：SRS/MRS 二进制规则集加原生 nftables 透明代理，能把 256MB 内存的小软路由潜力榨干，全屋设备连上 Wi-Fi 零配置直接分流上网。

如果你想拿低成本的月付套餐在自己的主力设备上实际测试 sing-box 订阅或 Mihomo 订阅的真实兼容性与晚高峰速度，可以参考本站维护的[品牌观察目录](/brands/)与[横向对比页](/compare/)。目前本站综合排名前六的收录品牌依次为：[光年梯](/brands/guangnianti/)（第1，优惠码 `GNT80`）、[极连云](/brands/jilianyun/)（第2，优惠码 `JLY888`）、[快狸](/brands/kuaili/)（第3，优惠码 `kl888`）、[速界](/brands/sujie/)（第4，优惠码 `sujie888`）、[边缘节点](/brands/bianyuanjiedian/)（第5，优惠码 `xk808`）以及[可信云](/brands/kexinyun/)（第6，优惠码 `kxy80`）。建议先选小额月付导入你顺手的现代客户端实测几天，看看实际下发的订阅格式、节点协议与晚高峰表现是否契合你的本地宽带。

## 八、从 Clash 迁移到 sing-box 的四大真实阵痛与避坑提醒

最后说点大实话。sing-box 技术很先进，但从 Clash 生态切过来时，有四个真实的迁移痛点几乎每个新手都会撞一次墙，提前打好预防针能省掉大把暴躁时间：

1. **最大头疼事：sing-box 大版本“破坏性语法更新”**
   sing-box 的开发者极其推崇架构洁癖，几乎每隔一两个大版本就会大刀阔斧地淘汰旧 JSON 字段（比如 1.8 版废弃了内置 `geoip`/`geosite` 强制转向 `rule_set`；1.11/1.12 版又重构了入站 `sniff` 字段和路由 `action` 动作，移除了旧版 `special outbounds` 如 `block`/`dns` 出站）。如果你在 App Store 里把 SFI 自动更新到了最新版，而机场后台的 sing-box 订阅模板还停留在半年前的老版本，打开软件就会直接弹出满屏红字 `deprecated` 甚至彻底罢工！**解法**：遇到版本报错先别慌，去机场后台看有没有新版 sing-box 订阅选项，或者暂时切回兼容度极其宽容的 Mihomo 订阅，等机场同步完模板再切回。

   为了帮经常自己微调 JSON 配置的进阶玩家少踩版本坑，下面直接整理一张 **sing-box 1.8 → 1.11 → 1.12+ 常见废弃字段对照速查表**，看到日志报 `deprecated` 时对照一改就好：

   | 老版本旧写法（已废弃 / 报错） | 新版本规范写法（1.11 / 1.12+） | 变更背后的架构意图 |
   | :--- | :--- | :--- |
   | `route.rules` 中直接写 `geosite: ["cn"]` / `geoip: ["cn"]` | 改用 `route.rule_set` 声明远程 `.srs` 并用 `rule_set: ["geosite-cn"]` 引用 | 彻底消灭全量 `.dat` 数据库带来的移动端内存暴涨（OOM） |
   | `inbounds` 中写 `"sniff": true`、`"sniff_override_destination": true` | 移至 `route.rules` 顶部，改写为 `"action": "sniff"` | 将嗅探从入站解耦到统一路由动作管道，支持按条件精准嗅探 |
   | `outbounds` 定义 `type: "dns"` / `type: "block"` 并在路由里指向它们 | 删除特殊出站，直接在 `route.rules` 里写 `"action": "hijack-dns"` 或 `"action": "reject"` | 简化出站语义，`outbounds` 只留真正的网络出口与策略组 |
   | `dns.servers` 中用 `detour` 或旧版 `address` 字符串混写协议 | 逐步向结构化 `type`（如 `https`、`tls`、`local`、`fakeip`）演进 | 统一 DNS 上游声明规范，减少解析歧义与 DNS 泄漏 |

2. **习惯了 Clash 图形界面，打开官方 SFI/SFM 一脸懵**
   官方 SFI/SFM 走的是极致朴素的工程极简风——没有花哨的测速柱状图、没有内建节点编辑器、也没有机场流量剩余进度条。如果你怀念 Clash 那种直观的实时连接面板和流量监控，可以在 sing-box JSON 的 `experimental.clash_api` 里打开外部控制端口，然后直接用浏览器打开 **MetaCubeXD** 或 **Yacd** 面板，瞬间就能像操作 Clash 一样可视化切节点、看实时分流日志！
3. **别忘了开启 `experimental.cache_file` 持久化缓存**
   很多人初次手写 sing-box 配置忘了加 `cache_file` 模块，结果每次重启软件或者手机切一下 5G/Wi-Fi，刚才辛苦选好的日本节点又自动跳回默认的第一个节点，远程 `.srs` 规则集也要重新下载一遍。把 `cache_file.enabled` 设为 `true`（并按需开启 `store_fakeip`），重启软件即可秒级无感恢复现场。
4. **永远记住：协议与内核只是放大器，底层线路才是地基**
   写完这整套六篇协议百科，最后送给大家一句最朴素的压轴大实话：**再先进的 sing-box 内核、再精妙的 VLESS REALITY 或 Hysteria2 协议，也无法凭空把一条晚高峰丢包 20% 的劣质公网超售线路变成专线。** 真正稳健丝滑的跨境体验，永远是“**靠谱的传输线路（直连优化/BGP 中转/专线） + 匹配场景的现代协议 + 干净的出口 IP + 活跃维护的现代客户端内核**”四块拼图严丝合缝的结果。把这套底层坐标刻在脑子里，以后不管代理圈再冒出什么酷炫新名词，你都能从容看透本质。

### 附：sing-box 客户端四大高频启动报错秒查表

当你兴冲冲导入一份 sing-box JSON 订阅却在启动瞬间被弹窗劝退时，照着日志里最常见的前四条报错直接对症下药：

- **`decode config: json: unknown field "..."`**：最经典的版本语法错位。说明你的 sing-box 客户端版本过老（认不出新订阅里的 1.11/1.12 新字段），或者客户端太新而机场模板还在用 1.8 之前的废弃字段。优先对齐客户端与机场模板的版本号。
- **`inbound/tun: configure tun interface: Access is denied`**：Windows 桌面端未以管理员权限运行或未安装后台服务，导致内核没有系统权限去创建 WinTUN 虚拟网卡。右键以管理员身份运行或在图形端设置里安装系统服务即可。
- **`route: outbound not found: xxx` 或 `rule_set not found: xxx`**：配置文件里的路由规则引用了一个在 `outbounds` 或 `rule_set` 列表里压根不存在的标签名（常见于手删了某个节点分组却忘了删对应分流规则）。全局搜索报错的标签名补齐或删掉对应路由即可。
- **`dns: exchange failed: context deadline exceeded`**：上游加密 DNS（比如国内 DoH 或境外 DoH）超时失联。检查国内 DNS 服务器是不是误走代理导致死循环，或者把海外 DoH 服务器的 `detour` 明确指向代理分组而非 `direct`。
