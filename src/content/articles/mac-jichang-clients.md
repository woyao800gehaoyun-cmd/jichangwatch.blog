---
title: "Mac机场客户端推荐与对比：Clash Verge Rev、Stash、Surge与V2RayU/sing-box怎么选"
seoTitle: "Mac机场客户端推荐（2026）：Apple Silicon兼容与Clash/Stash/Surge/sing-box对比"
description: "全面对比 macOS 平台主流机场代理客户端 Clash Verge Rev、Stash for Mac、Surge for Mac 以及 V2RayU/sing-box 生态的 Apple Silicon（M1-M4）兼容性、增强模式、协议支持与选购建议。"
category: "clients"
cluster: "desktop-mobile-clients"
primaryKeyword: "Mac机场客户端"
secondaryKeywords:
  - "Mac机场"
  - "macOS机场"
  - "Mac代理客户端"
  - "Mac Clash客户端"
directAnswer: "在 macOS（Apple Silicon M 系列与 Intel 芯片）上使用机场订阅，免费开源首选 Clash Verge Rev（基于 mihomo 内核，支持原生 ARM64 与 TUN 模式）；追求原生 macOS 精致体验与 iCloud 跨苹果设备同步可选付费的 Stash for Mac；专业网络调试与高阶规则玩家可选 Surge for Mac；习惯通用 V2Ray 或原生 sing-box 的用户可选 V2RayU 或官方 sing-box for macOS。"
publishedAt: "2026-12-13"
updatedAt: "2026-12-13"
isPillar: false
featured: true
order: 29
platform: "macOS"
faq:
  - question: "Apple Silicon（M1/M2/M3/M4）和 Intel 芯片的 Mac 下载客户端有什么区别？"
    answer: "Apple Silicon Mac 请优先选择文件名标注为 aarch64、arm64 或 Universal（通用二进制）的安装包，原生运行更省电且发热量更低；Intel 芯片 Mac 需选择 x64 或 x86_64 版本。切勿在 M 系列 Mac 上长期通过 Rosetta 2 转译运行老旧 x64 客户端。"
  - question: "Mac 打开第三方开源客户端时提示“已损坏，无法打开”怎么办？"
    answer: "这是因为开源软件未向苹果购买付费开发者公证签名，触发了 macOS 的 Gatekeeper 隔离属性。在确认安装包来自官方开源仓库后，可前往“系统设置 -> 隐私与安全性”底部点击“仍要打开”，或在终端执行 xattr 清除隔离属性命令。"
  - question: "免费开源的 Clash Verge Rev 和付费的 Stash for Mac 差距大吗？"
    answer: "在核心代理能力（新协议支持、分流规则、TUN 接管）上，两者都能很好地满足日常需求。Stash 的优势在于原生 SwiftUI 界面、低资源占用、iCloud 多端同步（可与 iPhone/iPad 共用配置）以及更细腻的苹果生态集成；预算有限或偏好跨平台一致体验时，Clash Verge Rev 已经足够出色。"
  - question: "为什么 Mac 开了系统代理，终端里的 curl、brew、git 还是连不上？"
    answer: "macOS 的系统代理默认仅对浏览器和遵循系统网络框架的应用生效，终端命令行默认不会自动继承。解决方法有两种：一是在客户端开启 TUN / 增强模式（Enhanced Mode）接管全局流量；二是在 ~/.zshrc 中配置终端代理别名，按需导出 http_proxy 与 https_proxy。"
  - question: "Surge for Mac 值得普通机场用户购买吗？"
    answer: "如果你只是日常刷网页、看流媒体和使用常见 AI 工具，Surge 的价格对普通用户而言偏高，Clash Verge Rev 或 Stash 性价比更高。Surge 更适合重度开发者、网络工程师，以及需要脚本重写（MITM）、策略组深度定制、内网穿透（Ponte）等高级网络调试功能的用户。"
relatedSlugs:
  - "windows-jichang-clients"
  - "clash-verge-tutorial"
  - "clash-meta-tutorial"
  - "linux-jichang-clients"
  - "android-jichang-clients"
references:
  - title: "Clash Verge Rev 官方开源仓库"
    note: "提供 macOS Apple Silicon (aarch64) 与 Intel (x64) 架构的开源安装包。"
  - title: "sing-box 官方文档与 Apple 平台客户端说明"
    note: "SagerNet 维护的 sing-box 跨平台代理核心与 macOS App Store / 独立客户端文档。"
  - title: "Stash / Surge 官方文档"
    note: "macOS 原生商业网络工具的功能规范、增强模式与配置语法说明。"
---

如果你刚从 Windows 换到 MacBook，或者刚把几年前那台 Intel 芯片老 Mac 升级成了 M3/M4 芯片新机，在挑 **Mac机场客户端** 这件事上，很快就会发现 macOS 和 Windows 的痛点完全不在一个维度上。

Windows 用户最怕端口冲突、杀软误杀和注册表残留；而 Mac 用户真正在乎的是另外四件事：**Apple Silicon 原生省不省电**（别让一个后台代理把 MacBook Air 原本 15 小时的续航活活砍掉三分之一）、**合盖休眠一晚再开盖会不会假死断网**、**终端里的 `brew` / `git` / Docker 能不能顺畅走代理**，以及**能不能和手里的 iPhone、iPad 共用一套配置省得两边来回折腾**。

更让人纠结的是，macOS 平台上既有免费开源、全平台通吃的 **Mac Clash客户端**（如 Clash Verge Rev、Mihomo Party），也有专为苹果生态打造的精致付费原生软件（如 Stash for Mac、Surge for Mac），还有 V2RayU 和官方 sing-box for macOS 这类极客路线。钱到底该不该花？开源和付费的实际体验差距有多大？

这篇文章不吹不黑，结合在 M 系列和 Intel Mac 上的长期实测体验，把芯片架构避坑、Gatekeeper“已损坏”急救、五大主流 **macOS机场** 客户端横向拆解、订阅格式搭配，以及终端代理、iCloud 专用代理冲突和续航调优这些 macOS 专属技巧一次性讲透。

## 一、下载前的第一道关：芯片架构与 Gatekeeper“已损坏”急救

在打开任何开源仓库下载 `.dmg` 之前，先做两件能帮你省下半小时弯路的基础确认。

### 1. 认准芯片架构：别让 M 系列 Mac 偷偷跑 Rosetta 2

点击屏幕最左上角的苹果图标 → **关于本机**，看一眼“芯片”或“处理器”那一行：
- **显示 Apple M1 / M2 / M3 / M4（含 Pro / Max / Ultra）**：请务必下载文件名中带有 **`aarch64`**、**`arm64`** 或 **`universal`（通用二进制）** 的安装包。很多老用户随手下了 `x64` 版本，结果 macOS 悄悄用 Rosetta 2 转译着跑——表面上能用，但后台 CPU 占用翻倍、合盖待机发温，续航肉眼可见地缩水。装完后可以顺手打开“活动监视器”，在 CPU 标签页看一眼代理客户端和内核进程的“种类”列，显示 **`Apple`** 才算真原生。
- **显示 Intel Core i5 / i7 / i9**：下载文件名中带有 **`x64`**、**`x86_64`** 或 **`universal`** 的安装包。

### 2. 弹窗提示“已损坏，无法打开”？并不是文件坏了

在 macOS 上安装 Clash Verge Rev、Mihomo Party、V2RayU 这类免费开源软件时，把 `.app` 拖进“应用程序（Applications）”文件夹后第一次双击，十有八九会撞见苹果的一记下马威：**“Clash Verge 已损坏，无法打开。你应该将它移到废纸篓。”**

千万别真把它删了！这并不是安装包下坏了，更不是中毒，而是因为开源作者没有每年向苹果交钱购买付费开发者公证（Notarization）签名，macOS 的 Gatekeeper 机制会自动给浏览器下载下来的软件打上一层 `com.apple.quarantine` 隔离标签。

只要你**确认安装包来自官方 GitHub Releases 仓库**，解决只需要三秒钟，二选一即可：
- **图形界面法**：先点弹窗里的“取消”，打开 **系统设置 → 隐私与安全性**，滑到页面最下方找到安全拦截记录，点击 **仍要打开** 并输入开机密码或按 Touch ID 即可。
- **终端一键清除法（最快最彻底）**：打开“终端（Terminal）”，输入下面这行命令并回车（输入密码时屏幕不显示字符，输完直接回车）：

```zsh
# 以 Clash Verge 为例，把应用名替换成你实际安装的 .app 名称
sudo xattr -rd com.apple.quarantine "/Applications/Clash Verge.app"
```

敲完再双击图标，软件立刻干脆利落地弹出来，以后再也不会弹窗骚扰你。

## 二、macOS 五大主流机场客户端全景横向对比

为了让你一眼看清免费开源阵营与商业原生阵营的真实差距，下表按 macOS 日常最关键的 8 个维度做了横向拉通：

| 对比维度 | Clash Verge Rev | Stash for Mac | Surge for Mac | V2RayU | sing-box（SFM 官方客户端） |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **授权与费用** | **免费开源** | 付费买断（支持多苹果设备组合方案） | 付费授权（按大版本/设备数，价格较高） | **免费开源** | **免费开源**（外区 App Store / GitHub 独立版） |
| **底层内核** | mihomo（Clash Meta） | 自研原生引擎（高度兼容 Clash 规则） | 自研顶级网络栈 | Xray-core | sing-box 原生核心 |
| **Apple Silicon 原生** | 原生 ARM64 & Intel | Universal 原生 | Universal 原生 | 原生 ARM64 & Intel | Universal 原生 |
| **新协议支持度** | **极全**：VLESS Reality / Hysteria2 / TUIC / SS2022 / AnyTLS | **很全**：紧跟主流新协议与 Clash Meta 特性 | 支持 Trojan / VMess / Hysteria2 / Snell / WireGuard 等（部分 VLESS Reality 变体支持有限） | 支持 VLESS / VMess / Trojan / SS | **极全**：原生 sing-box 完整协议栈 |
| **全局接管方式** | 服务模式 + TUN 虚拟网卡 | 系统原生 Network Extension（增强模式） | 系统原生 Network Extension（增强模式口碑天花板） | 以系统代理为主 | 系统原生 Network Extension |
| **合盖休眠唤醒恢复** | 良好（新版服务模式很稳） | **极佳**（苹果原生扩展几乎零假死） | **极佳**（多网卡与公司内网切换极稳） | 良好（纯系统代理无网卡假死） | **极佳**（原生扩展，极省电） |
| **跨苹果设备同步** | 无 iCloud（支持 WebDAV 云备份同步） | **原生 iCloud 同步**（iPhone/iPad/Mac/tvOS） | **原生 iCloud 同步** | 无 | **原生 iCloud 同步** |
| **最适合的人群** | **90% 普通用户、学生党与跨平台用户** | 苹果全家桶用户、愿为原生质感与省心买单 | 开发者、抓包调试、MITM 与极客玩家 | 仅用通用 Base64 订阅的极简菜单栏用户 | 机场直出 sing-box 订阅或懂 JSON 配置的玩家 |

## 三、四大阵营深度拆解：优缺点与真实体验吐槽

### 1. Clash Verge Rev（与 Mihomo Party）：绝大多数 Mac 用户的免费最优解

如果你刚买 Mac，不想花一分钱买代理软件，或者平时公司用 Windows、家里用 MacBook，希望两边界面和操作逻辑完全一致，**Clash Verge Rev** 就是目前闭眼入的默认答案。

**上手真实体感：**
- **足够轻盈，不拖垮 8GB/16GB 轻薄本**：相比早年停更的老版 Electron 客户端动辄占用 400MB 内存，Clash Verge Rev 采用 Rust + Tauri 架构，在 M 系列 Mac 上常驻后台的内存和 CPU 唤醒都非常克制。
- **新协议零门槛吃透**：背后运行的是持续更新的 mihomo 内核，如今机场主流的 VLESS Reality、Hysteria2、TUIC v5、Shadowsocks 2022 节点全部直接识别，导入 Clash/Mihomo 订阅后就能看到完整策略组和流量进度条。
- **一键授权服务模式开 TUN**：以前在 Mac 上开 TUN 总要输一堆终端权限命令，现在在 Clash Verge Rev 的“设置”里点一下安装服务模式，输一次开机管理员密码授权 Helper 后，就能一键开启 TUN 接管终端 `brew`、`git` 和所有桌面应用，再也不用手动配环境变量。

**小槽点与备选**：它没有苹果原生的 iCloud 同步，但内置了 WebDAV 备份恢复功能，用坚果云或 NAS 一样能做到 Windows 与 Mac 跨系统同步覆写配置。如果你嫌手写 YAML 覆写麻烦、希望在图形界面里直接点开关调 DNS 和 Sniffer，也可以顺手看看同样免费开源、基于 mihomo 内核的 **Mihomo Party**。

#### 附：在 macOS 上 3 分钟跑通 Clash Verge Rev 的极简实操

如果你刚刚决定就用 Clash Verge Rev，按下面五步走就能立刻在 Mac 上跑起来，完全不用再到处翻零散帖子：
1. **安装并解除隔离**：打开官方 Releases 下载的 `.dmg`（Apple Silicon 选 `aarch64`，Intel 选 `x64`），把图标拖进右侧的 `Applications` 文件夹。如果在“应用程序”里双击提示已损坏，打开终端跑一遍前面给的 `sudo xattr -rd com.apple.quarantine "/Applications/Clash Verge.app"` 即可。
2. **导入订阅与定时更新**：启动后进入左侧 **订阅**，把机场的 Clash/Mihomo 专用订阅链接粘进顶部输入框点导入。导入成功后右键订阅卡片选 **编辑信息**，把“更新间隔（分钟）”设为 `1440`，保证以后每天自动同步最新节点。
3. **切换规则模式并测速**：切到左侧 **代理**，确认顶部选在 **规则（Rule）** 模式，点主策略组右上角的闪电测速图标。等延迟数值刷出来，挑一个绿色低延迟的香港、日本、新加坡或美国节点（注意如果你常用海外 AI 工具，给 AI 子策略组单独指定新加坡或美国节点）。
4. **选定流量接管方式**：平时只用 Safari / Chrome 查资料，直接去 **设置** 打开 **系统代理** 就够了，顶部菜单栏的图标会变色提示生效；如果需要让终端、Homebrew、Git、游戏或所有桌面 App 全部走分流，先点 **服务模式** 右侧盾牌图标输入 Mac 开机密码安装后台 Helper，激活后再打开 **TUN 模式** 并顺手关掉“系统代理”。
5. **开启开机自启与静默托盘**：在设置里打开开机自启与静默启动，平时需要切节点或开关代理，直接点屏幕右上角菜单栏的小图标就能一步操作，根本不需要反复把主窗口拉出来。

### 2. Stash for Mac：苹果全家桶用户的原生 Clash 订阅神器

如果你手里已经集齐了 iPhone + iPad + MacBook（甚至客厅还摆着 Apple TV），并且非常在意软件长得是不是“像苹果原生出品”，**Stash for Mac** 是付费阵营里性价比和顺手度极高的一款。

**为什么很多人愿意给 Stash 掏钱：**
- **真正贴合 macOS 的 SwiftUI 与系统级 Network Extension**：内存占用极低，顶部菜单栏交互流畅得像系统自带开关；更重要的是，它直接调用苹果官方的网络扩展框架实现增强模式，MacBook 每天合盖放包里、到公司打开连企业 Wi-Fi、下班切手机热点，网络恢复速度极其干脆，几乎不会出现虚拟网卡假死。
- **Clash 订阅无缝迁移，零格式折腾**：不需要像 Surge 那样去转换或找专属 `.conf` 订阅，你给 Clash Verge Rev 用的那条机场 Clash 订阅链接，直接粘进 Stash 就能跑，甚至连覆写（Override）和策略组逻辑都高度一致。
- **iCloud 全家桶自动同步**：在 Mac 上把机场订阅、分流覆写和常用节点调顺手后，兜里的 iPhone 和包里的 iPad 打开 Stash 自动就同步好了，省去在手机小屏幕上复制粘贴折腾的痛苦。

**需要注意的取舍**：Stash 是商业付费软件（通常需要外区 Apple ID 或官方渠道购买授权）；另外，当社区刚冒出某个极其小众的实验性新协议时，它的跟进节奏偶尔会比开源 mihomo 慢半拍，但对当前所有主流机场协议支持都很成熟。

#### 附：在 Mac 上下载外区 App Store 代理软件的防踩坑提醒

无论是购买 **Stash**，还是在 App Store 安装官方版 **sing-box（SFM）**，中国大陆区 App Store 均无法直接搜索到代理类应用，需要切换到美区、港区或日区等外区 Apple ID。这里有一条**绝对不能搞错的苹果账号铁律**：
- **只切换“App Store”里的账号，千万不要去“系统设置”里退出你原本的 iCloud 主账号！** 打开 Mac 自带的 App Store 应用，点击左下角你的头像 → 顶部菜单栏“商店 → 退出登录”，然后仅在 App Store 里登录外区 Apple ID 下载或购买软件。下完以后切回自己的国区 App Store 账号即可，你原本的 iCloud 照片、备忘录、钥匙串和查找我的 Mac 丝毫不会受影响。
- **App Store 版 vs 官网/GitHub 独立版怎么选**：像 **Surge for Mac** 是直接走官网独立购买与独立安装包分发的，不依赖外区 App Store；**sing-box（SFM）** 则同时提供 App Store 版和 GitHub 独立版——如果不想折腾外区账号，直接在 GitHub 下载独立 DMG 安装同样功能完整；至于 **Clash Verge Rev** 和 **Mihomo Party**，它们全部走开源社区独立分发，连外区账号都省了。

### 3. Surge for Mac：开发者与网络极客的“瑞士军刀”

在 macOS 圈子里，**Surge** 几乎是一个自带光环的名字。很多人一买 Mac 就被种草“一步到位买 Surge”，但作为踩过坑的老用户，我必须先泼一盆冷水：**如果你只是日常刷网页、看 YouTube/Netflix、用 ChatGPT/Claude，买 Surge 纯属杀鸡用牛刀，钱花得太冤了。**

**Surge 真正值钱的地方不在“能翻墙”，而在下面三项绝活：**
- **变态级的复杂网络稳定性**：在多网卡（有线扩展坞 + Wi-Fi + 手机 USB 共享网络）、公司内网 VPN 共存、以及每天高强度休眠唤醒的恶劣环境下，Surge 的增强模式（Enhanced Mode）表现依然是行业标杆。
- **开发者梦寐以求的调试工具箱**：内置完整的 HTTP/HTTPS 实时请求监控、MITM 证书解密、URL Rewrite（把线上接口本地重定向调试）、Mock 响应以及 JavaScript 脚本改写。很多前端、iOS 和后端工程师买它，一半是为了代理，另一半是为了彻底替代 Charles / Proxyman 做日常抓包调试。
- **Surge Ponte 零配置内网穿透**：家里放一台常开的 Mac mini 跑 Surge，出差在外用 iPhone 或 MacBook 就能直接安全连回家里的 NAS、路由器管理页或内网开发环境，体验丝滑到离谱。

**普通用户劝退点**：授权价格偏高（且分设备数量档位）；使用专属 `.conf` 配置格式，虽然成熟大机场基本都提供 Surge 托管订阅，但 Surge 官方对某些特定协议（比如部分 VLESS Reality 变体）态度比较克制，买之前务必先确认你常用的机场有没有提供对应的 Surge 节点。

### 4. V2RayU 与 sing-box for macOS（SFM）：极简派与现代极客的两条支线

- **V2RayU**：老牌免费开源的 macOS 菜单栏工具，底层基于 Xray-core。如果你的机场只给通用 V2Ray Base64 订阅，或者你只用自己搭的两三个单节点、平时只用来让浏览器查资料，V2RayU 极其轻量干净，点开菜单栏小图标选个节点开全局或 PAC 就完事。短板在于缺乏现代多策略组分流，也没有强大的全局 TUN 接管能力。
- **sing-box for macOS（SFM）**：由 sing-box 官方团队亲自操刀的苹果原生客户端，底层直接调用系统级 Network Extension，性能强悍、原生支持 `.srs` 二进制规则集，离电续航表现堪称一绝。可以通过外区 App Store 安装，也可以在 GitHub 下载独立免商店版。唯一的门槛在于它吃的是 **sing-box JSON 配置格式**——如果你的机场后台直接提供原生 sing-box 订阅，或者你自己习惯折腾配置模板，它绝对是免费开源里的性能天花板；如果只想粘贴普通 Clash 订阅省事，还是乖乖选 Clash Verge Rev。

## 四、Mac 上配哪家机场订阅最省心？6 大实测品牌与格式对应

选好 **Mac代理客户端** 后，千万别在订阅格式上搞混：**Clash Verge Rev / Mihomo Party / Stash** 全部认准机场后台的 **Clash / Mihomo 订阅**；**Surge** 认准 **Surge 托管订阅**；**V2RayU** 认准 **通用 V2Ray / Base64 订阅**。

如果你刚把 Mac 客户端装好，正打算选一条稳定、低延迟且原生支持主流新协议的订阅来开跑，可以参考机场观察实测排名前 6 的品牌（每家的晚高峰测速曲线、流媒体/AI 解锁详情可在 [机场品牌目录](/brands/) 与 [综合横向对比](/compare/) 查阅）：

1. **[光年梯](/articles/guangnianti-review/)（榜单第 1）**：综合稳健度与性价比领跑，入门首推 **¥89/年（50G/月）** 轻年付套餐，原生提供干净的 Clash/Mihomo 订阅，在 Mac 上的 Clash Verge Rev 和 Stash 里导入即用，下单使用优惠码 `GNT80` 可享折扣。
2. **[极连云](/articles/jilianyun-review/)（榜单第 2）**：非常适合经常带着 MacBook 出差、需要一条永不过期备用线的用户，主打 **¥96/年（60G/月）** 与 **不限时 ¥399/600G** 两种主力方案，策略组清晰，优惠码 `JLY888`。
3. **[快狸](/articles/kuaili-review/)（榜单第 3）**：低门槛月付尝鲜友好，**¥15 起步** 即可拿到全量多格式订阅，刚换 Mac 客户端想花小钱先测试本地宽带与终端速度的同学可以优先试水，优惠码 `kl888`。
4. **[速界](/articles/sujie-review/)（榜单第 4）**：同样 **¥15 起步**，节点地区丰富且对 VLESS Reality / Hysteria2 等新协议适配积极，在 Mac 上配合自动分流或做双订阅热备非常顺手，优惠码 `sujie888`。
5. **[边缘节点](/articles/bianyuanjiedian-review/)（榜单第 5）**：面向对月度流量和晚高峰大带宽有更高要求的人群，**¥25/100G** 起步，配合 Mac 外接 4K 显示器看流媒体、拉取大型开发依赖包体验很稳，优惠码 `xk808`。
6. **[可信云](/articles/kexinyun-review/)（榜单第 6）**：档位覆盖最宽，从 **¥15/60G 起步一路覆盖至 1.2T 超大流量档**，无论是日常文档办公，还是重度视频剪辑素材同步、频繁拉取 Docker 镜像的开发者都能精准匹配，优惠码 `kxy80`。

## 五、macOS 实操中最容易踩的 6 个专属“怪毛病”与解法

把软件装好、订阅导进去只是热身，下面这六个坑几乎是所有 Mac 用户迟早都会撞见的，提前收好解法，遇到直接秒修。

### 1. 浏览器畅通无阻，但终端里的 `brew`、`git`、`curl` 永远超时

macOS 的“系统代理”和 Windows 一样，默认只服务于浏览器和调用系统 `CFNetwork` 框架的 App。你在 Terminal、iTerm2 或 Warp 里敲 `brew install`、`git clone`、`pip install` 或 `npm install`，它们根本不理会系统代理。

你有两种极其顺手的解法：
- **最省心解法**：直接在客户端开启 **TUN 模式（Clash Verge Rev）** 或 **增强模式（Stash / Surge / sing-box）**。网络层直接接管后，终端、IDE、Python、Homebrew 全部自动按规则分流，零配置。
- **最轻量解法（不想开虚拟网卡时）**：打开 `~/.zshrc` 文件，把下面两个快捷开关函数粘进去，执行 `source ~/.zshrc` 生效。平时不污染环境变量，需要拉代码或装包时敲一句 `proxy_on`，用完敲一句 `proxy_off`：

```zsh
# 端口按实际客户端修改：Clash Verge Rev 默认 7897，Stash/Surge 常见 7890 或 6152，V2RayU 常见 1087
proxy_on() {
  export http_proxy="http://127.0.0.1:7897"
  export https_proxy="http://127.0.0.1:7897"
  export all_proxy="socks5h://127.0.0.1:7897"
  export HTTP_PROXY="$http_proxy"
  export HTTPS_PROXY="$https_proxy"
  export ALL_PROXY="$all_proxy"
  export no_proxy="localhost,127.0.0.1,::1,.local,192.168.0.0/16,10.0.0.0/8"
  echo "macOS terminal proxy enabled on 127.0.0.1:7897"
}

proxy_off() {
  unset http_proxy https_proxy all_proxy HTTP_PROXY HTTPS_PROXY ALL_PROXY no_proxy
  echo "macOS terminal proxy disabled"
}
```

留意细节：`all_proxy` 里用的是 `socks5h://` 而不是 `socks5://`，多这一个 `h` 会把域名解析也交给远程代理节点完成，防止本地 DNS 污染导致 `curl` 失败；另外 `no_proxy` 排除了 `localhost` 和局域网网段，避免你本地调试的前后端接口互相请求报错。如果是 **Git SSH（22 端口）** 克隆 GitHub 仓库卡住，还可以在 `~/.ssh/config` 里加上 `ProxyCommand nc -X 5 -x 127.0.0.1:7897 %h %p` 直接走 SOCKS5 转发。

### 2. MacBook 合盖休眠一晚，开盖后图标亮着却彻底没网

这是 MacBook 用户最高频的吐槽之一。笔记本合盖进入深度睡眠后，物理 Wi-Fi 会断电释放 DHCP 租约；次日开盖唤醒的一瞬间，如果第三方 TUN 虚拟网卡没有及时感知底层物理网卡重建，路由表就会短暂卡死。

**排查与根治思路：**
- 临时急救：在菜单栏把 TUN 开关点关再点开（2 秒恢复）。
- 长期治本：在 Clash Verge Rev 中确保已升级到最新版本、安装了服务模式，并在 TUN 设置里选用 **`Mixed`** 堆栈同时打开“自动检测接口”；如果你每天要在家里 Wi-Fi、公司内网、高铁手机热点之间切换五六次，且对唤醒零等待有强迫症，原生走苹果 Network Extension 的 **Stash**、**Surge** 或 **sing-box（SFM）** 在这一项上确实拥有天生优势。

### 3. Safari 打不开或国内变慢？检查 iCloud 专用代理与浏览器 DoH

很多开通了 iCloud+ 订阅的 Mac 用户，系统会默认打开 **iCloud 专用代理（Private Relay）**。这个功能本质上是苹果自己内置的一层加密转发，它会和你的机场代理客户端在 Safari 里疯狂打架——轻则分流规则全失效，重则 Safari 直接提示“无法连接服务器”。

打开 **系统设置 → 顶部 Apple 账号 → iCloud → 专用代理**，果断把它**关闭**；同时如果你主力用 Chrome 或 Edge，去浏览器设置里搜 `DNS`，关掉浏览器独立的“使用安全 DNS（DoH）”，让所有域名解析老老实实交给你的代理客户端统一分流。

### 4. M 系列 MacBook 离电续航与发热优化三条经验

同样是挂在后台一整天，会调参数的人掉电不到 2%，乱配规则的人能掉电 15%：
1. **盯紧活动监视器里的“能耗”标签**：确认客户端主进程和代理内核的“种类”都是 **`Apple`**（原生 ARM64），绝不要留着靠 Rosetta 2 转译的老旧 `x64` 客户端。
2. **调大自动测速间隔，开启惰性测速**：如果机场订阅里塞了十几个 `url-test` 自动测速组，而且把间隔设成了每 60 秒测一次，无线网卡和 CPU 就会每分钟被强行唤醒发几百个探针包。在覆写配置里把测速间隔放宽到 `300` 或 `600` 秒，并加上 `lazy: true`（不用这个策略组时绝不偷偷测速），续航立刻回归正常水平。
3. **优先使用 `.mrs` / `.srs` 二进制规则集**：告别动辄几万行纯文本的臃肿老规则，不仅启动快，后台内存与 CPU 匹配开销几乎降为零。

### 5. macOS Sequoia / Sonoma 里的系统网络扩展授权与系统大版本升级后复检

第一次在 Stash、Surge 或 sing-box 里开启增强模式时，macOS 会弹出“系统扩展已阻挡”提示。千万别傻等，按新版系统路径操作：打开 **系统设置 → 通用 → 登录项与扩展 → 网络扩展（点击右侧感叹号 `i`）**，把对应客户端的开关打开并验证指纹或密码即可；同时在 **隐私与安全性** 底部如果出现允许按钮也要顺手点掉。授权一次后平时不会再反复打扰。

不过要特别提醒一句老 Mac 用户才知道的暗坑：**每年秋季给 Mac 升级 macOS 大版本（比如从 Sonoma 升到 Sequoia 或后续大版本）之后，苹果经常会重置一部分网络扩展授权、防火墙放行记录以及后台 Helper 服务状态**。如果你升完系统发现原来的代理客户端突然开不了 TUN、或者增强模式点了没反应，先别急着重装软件或怀疑机场挂了，按下面三步顺手复检一遍通常半分钟就能救活：
1. 进 **系统设置 → 通用 → 登录项与扩展**，确认对应客户端的“后台允许”和“网络扩展”开关依然处于开启状态；
2. 如果用的是 Clash Verge Rev，进入软件设置点一次 **卸载服务模式 → 重新安装服务模式**，重新输入一次开机密码刷新 Helper 授权；
3. 检查 **系统设置 → 网络 → 防火墙**，确认没有在升级后把代理核心的入站/出站权限意外拦掉，同时去客户端检查一下是否有适配新 macOS 版本的更新包。

### 6. 局域网共享与清理残留代理设置

家里客厅的 Apple TV、Switch 或没装代理的测试机，只要连在同一个 Wi-Fi 下，在 Mac 客户端里打开 **允许局域网连接（Allow LAN）**，看一眼 Mac 的局域网 IP（在“系统设置 → 网络 → Wi-Fi → 详细信息”里查看，例如 `192.168.1.66`），把电视或游戏机的手动代理填成 `192.168.1.66` + 客户端端口（如 `7897`）就能直接共享代理。出门连咖啡馆 Wi-Fi 记得关掉“允许局域网连接”。

另外，万一某天客户端意外崩溃退出导致 Mac 全网断连，和 Windows 一样可以三秒手动救活：打开 **系统设置 → 网络 → 当前连接的 Wi-Fi → 详细信息 → 代理**，把里面的 **网页代理（HTTP）**、**安全网页代理（HTTPS）** 和 **SOCKS 代理** 三个开关全部关掉点好，网络瞬间恢复直连。

## 六、Mac 开发者与苹果生态进阶实战：AirDrop、容器与老客户端清理

如果你用 Mac 写代码、跑容器，或者平时高度依赖苹果全家桶的隔空投送（AirDrop）和随航（Sidecar），下面这三个实战专题能帮你省去大半天莫名其妙的排错时间。

### 1. 开启 TUN / 增强模式后，AirDrop 传文件、接力与随航失灵怎么办？

不少 Mac 用户开完增强模式或 TUN 后，发现旁边 iPhone 的隔空投送死活搜不到电脑、通用剪贴板复制粘贴半天没反应、或者 iPad 随航连不上。原因几乎都指向同一个底层机制：**苹果生态的局域网发现高度依赖 Bonjour / mDNS 组播（`224.0.0.251`）与 `.local` 本地域名解析**。如果代理客户端把 `.local` 塞进了 Fake-IP 映射，或者严格路由拦截了局域网私有网段与组播流量，苹果设备之间就会变成“睁眼瞎”。

解决方法非常简单，两步搞定：
- 在 Clash Verge Rev / Stash 的 DNS 覆写里，确认 `fake-ip-filter` 中明确放行了 `*.local`、`*.lan` 以及苹果推送与校准域名（如 `+.apple.com` 的必要局域网发现项）；
- 在 TUN 路由排除列表（`route-exclude-address`）里放行局域网常见私有段（`192.168.0.0/16`、`10.0.0.0/8`、`172.16.0.0/12`）以及链路本地地址（`169.254.0.0/16`、`fe80::/10`）。配完重载内核，AirDrop 和通用剪贴板立刻恢复秒连。

### 2. Mac 开发工具链（Docker / OrbStack / Homebrew / Xcode）代理避坑

- **OrbStack 与 Docker Desktop 拉镜像**：在 Mac 上跑容器，**OrbStack** 对代理环境的友好度远胜传统 Docker Desktop——开着客户端的系统代理或 TUN，OrbStack 基本零配置就能高速拉取 Docker Hub 与 GHCR 镜像。如果你仍在用 Docker Desktop 且只开了系统代理，记得去 Docker Desktop 的 `Settings -> Resources -> Proxies` 里手动填上 `http://127.0.0.1:7897`（按实际客户端端口填写）并重启引擎；或者更省事，直接开启客户端的 TUN / 增强模式。
- **Homebrew、npm、pip 与 Go/Cargo**：敲完前文的 `proxy_on` 后，绝大多数包管理器都能直接起飞。唯独要注意 **Xcode Swift Package Manager（SPM）** 和部分图形化 Git 客户端，它们有时既不读 `~/.zshrc` 的环境变量，也不完全听系统代理，遇到拉取 GitHub 依赖卡死时，开启 TUN / 增强模式是最干脆的一招。
- **有线扩展坞与 Wi-Fi 频繁热插拔**：很多办公族把 MacBook 插在带千兆网口的雷电扩展坞上，开会时拔掉线走 Wi-Fi，回工位再插回有线网。注意 macOS 的“系统代理”设置是**按网络接口独立保存的**！如果你发现插上网线能翻墙、拔掉线切 Wi-Fi 就变直连，多半是客户端没自动把代理写入新的网络接口，点一下“关闭再开启系统代理”或者直接改用 TUN/增强模式就能一劳永逸。

### 3. 还在用老版 ClashX / ClashX Pro / CFW for Mac？请尽快清理迁移

很多 2021–2023 年买 Mac 的老用户，菜单栏里至今还挂着当年装的 **ClashX**、**ClashX Pro** 或者 **Clash for Windows（macOS 版）**。这几款软件早在 2023 年底就随原版 Clash 生态彻底停止维护了：不仅完全不认识如今机场主力部署的 VLESS Reality、Hysteria2 和 TUIC 节点，而且老版本在 macOS Sonoma / Sequoia 上的兼容性和功耗表现都很糟糕。

从老版 ClashX 迁移到 Clash Verge Rev 或 Stash 只需要三分钟，但卸载前务必做好防断网清理：
1. 先在菜单栏点开旧版 ClashX，关闭“设置为系统代理”和“增强模式”，再点击退出软件。
2. 把“应用程序”里的旧版 `ClashX.app` 拖入废纸篓。
3. 如果以前装过 ClashX 的系统代理辅助工具，可以在终端顺手清理 `/Library/PrivilegedHelperTools/` 目录下残留的旧版 ClashX Helper，避免它和新客户端抢占系统网络权限。
4. 安装新客户端后，把原来的机场 Clash 订阅链接直接粘贴进去即可无缝复活（关于原版 Clash 停更背景也可参考 [Clash for Windows 停更说明与迁移指南](/articles/clash-for-windows-legacy-guide)）。

### 4. 用一台常开的 Mac mini 当“家庭隐形软路由”的实用玩法

近两年越来越多家庭把一台低功耗的 **M2 / M4 Mac mini** 24 小时插着网线放在电视柜或书房里，平时跑跑下载、存存照片，顺手还能当全家设备的代理网关——不用再去花钱买专门的 OpenWrt 软路由，也不用拆腾复杂的双路由接线。

具体落地有轻量和进阶两种方案：
- **轻量方案（Clash Verge Rev / Stash 开启局域网共享）**：在 Mac mini 上给有线网卡固定一个局域网静态 IP（比如 `192.168.1.20`），客户端打开“允许局域网连接”，并在系统设置 → 节能里关闭“显示器关闭时防止自动睡眠”相关的休眠选项，确保 Mac mini 永不掉线。家里客厅的 Apple TV、Switch、PS5 甚至不方便装软件的电视盒子，只需把 Wi-Fi 手动代理指向 `192.168.1.20:7897`，全家立刻共享同一条机场高速线路。
- **进阶方案（Surge for Mac 开启网关模式 / DHCP 接管）**：如果你本身已经买了 Surge for Mac，可以直接开启内置的网关（Gateway）能力，把手机、平板或电视的默认网关和 DNS 指向这台 Mac mini 的局域网 IP。连局域网设备都不用逐个配代理端口，甚至支持给 Apple TV 解锁各区流媒体，全屋无感分流极其丝滑。

### 5. macOS 上机前最终 6 项自检清单

不管是刚装好 Clash Verge Rev，还是刚入手 Stash / Surge，最后花半分钟对照这六项过一遍，基本能把日后 90% 的莫名其妙小毛病提前掐灭：

- [ ] **确认芯片原生运行**：打开“活动监视器”，确认代理前端与内核的“种类”均显示 `Apple`（Apple Silicon 机型），没有偷偷走 Rosetta 2 转译。
- [ ] **核对订阅格式匹配**：Clash Verge Rev / Mihomo Party / Stash 导入的是 Clash/Mihomo 订阅；Surge 导入的是 Surge 托管配置；V2RayU 导入的是通用 Base64 订阅。
- [ ] **关闭冲突的苹果与浏览器网络特性**：已在系统设置中关闭 iCloud 专用代理（Private Relay），并在 Chrome / Edge 中关闭独立的“安全 DNS（DoH）”。
- [ ] **确认终端与开发工具连通**：打开终端测试 `curl -I https://www.google.com` 或 `git ls-remote`，验证 TUN / 增强模式或 `~/.zshrc` 代理函数正常生效。
- [ ] **测试苹果生态局域网功能**：在开启代理状态下，用 iPhone 给 Mac 隔空投送一张照片，确认 AirDrop 和局域网路由器管理页一切正常。
- [ ] **开启定时更新与配置备份**：已为机场订阅设置 24 小时自动更新，并开启 iCloud 同步（Stash / Surge / SFM）或 WebDAV 备份（Clash Verge Rev），换机重装十秒复原。

## 七、macOS 代理高频故障速查表

在 Mac 上遇到网络异常不用到处翻论坛，直接按症状对照下表三十秒定位：

| 常见故障现象 | 高频根因分析 | 第一时间处理步骤 |
| :--- | :--- | :--- |
| **双击开源 App 提示“已损坏，无法打开”** | 未购买苹果付费公证签名，触发 Gatekeeper 隔离属性 | 确认官方来源后，终端执行 `sudo xattr -rd com.apple.quarantine "/Applications/应用名.app"` |
| **活动监视器里风扇狂转或掉电特别快** | 在 M 系列 Mac 上误装了 `x64` 转译版，或测速间隔过短 | 换装 `aarch64`/`universal` 原生版；将策略组测速间隔放宽至 `300s+` 并开启 `lazy: true` |
| **浏览器正常，终端 `brew`/`git` 超时** | macOS 终端默认不继承系统代理 | 开启客户端 TUN / 增强模式，或在 `~/.zshrc` 中执行 `proxy_on` 临时导出环境变量 |
| **合盖休眠一晚，开盖后完全上不了网** | 物理网卡重建慢于虚拟网卡，导致 TUN 路由短暂假死 | 菜单栏开关一次 TUN 秒恢复；升级至最新版客户端或改用走 Network Extension 的原生客户端 |
| **Safari 提示无法连接或国内网页巨慢** | 开启了 iCloud 专用代理（Private Relay）与代理客户端冲突 | 系统设置 → Apple 账号 → iCloud → 关闭“专用代理”，同时关闭 Chrome 独立安全 DNS |
| **AirDrop 搜不到附近设备、通用剪贴板失效** | Fake-IP 接管 `.local` 或严格路由拦截了局域网 mDNS 组播 | 在 `fake-ip-filter` 放行 `*.local`，在 TUN 路由排除中添加局域网私有段与 `169.254.0.0/16` |
| **退出客户端后整台 Mac 彻底断网** | 异常崩溃导致系统网络偏好里残留 `127.0.0.1` 代理项 | 系统设置 → 网络 → 当前 Wi-Fi/有线 → 详细信息 → 代理 → 手动关闭全部代理开关 |

## 八、关于付费、订阅隐私与多客户端共存的三条真心话

在帮身边的 Mac 朋友折腾代理客户端的这几年里，有三个高频纠结几乎每次都会被问到，干脆放在这里一次性聊透：

### 1. 免费开源已经够强了，到底什么情况下才值得花钱买 Stash 或 Surge？

先把最实在的衡量标准摆出来：**付费买的是“生态质感与时间成本”，而不是“更快的网速”**。同一家机场的同一个香港节点，你在免费开源的 Clash Verge Rev 上跑 300Mbps，花钱买了 Surge 依然是 300Mbps，客户端本身不可能凭空把劣质线路变快。

真正值得掏钱的只有两种明确场景：
- 你手上有 iPhone + iPad + Mac 三四台苹果设备，极度厌恶在每台设备上分别复制粘贴订阅链接、改覆写规则，又特别在意 MacBook 合盖休眠十次十次秒醒的原生手感——那花一次买断钱上 **Stash**，换未来几年的全自动 iCloud 同步，非常划算；
- 你本身就是前端、移动端或全栈开发者，每天都要抓 HTTPS 接口、改写线上请求头、在本地 Mock 数据，或者经常出差需要远程直连家里内网——那 **Surge** 既是代理工具又是抓包调试神器，直接替你省下一份专业抓包软件的年费。

如果以上两条你一条都没沾边，平时就是刷网页、看视频、跑 AI 工具、敲终端拉代码，**完全没必要花冤枉钱**，免费的 Clash Verge Rev 已经能满足你 99% 的需求，把省下来的预算拿去买一条更稳的年付机场订阅，网速提升比换再贵的客户端都实在得多。

### 2. 千万别把机场订阅链接随手贴进不明来源的“在线订阅转换站”

有些用户买了 Surge 或 sing-box，发现手里一家老机场只给通用 Base64 订阅，便顺手去搜索引擎找了个排名靠前的免费“在线订阅转换网站”，把自己的订阅链接粘进去转换。**这是极其危险的坏习惯！** 你的订阅链接里包含着完整的节点地址与鉴权密钥，一旦贴进不知底细的第三方公共转换后端，站长日志里就能直接拿到你的明文订阅并转卖或白嫖流量。

安全做法只有两个：要么优先选择本身就原生提供 Clash / Surge / sing-box 多格式订阅的靠谱机场；要么如果实在需要转换格式，自己用开源的 `subconverter` 在本地 Mac 上起一个临时容器转换完就关掉，绝不把私钥交给陌生服务器。

### 3. Mac 上能不能同时装两款客户端互为备用？

完全可以。比如很多 Mac 用户平时用 Stash 当主力，同时在“应用程序”里留一个 Clash Verge Rev 用来测试机场刚上线的实验性新协议或备用订阅。唯一要牢记的红线和 Windows 一样：**任何时刻只运行并开启其中一款的系统代理或增强模式/TUN**。切软件前，务必先把正在跑的那一款彻底关掉代理开关并退出菜单栏图标，再启动另一款，绝不让两个网络扩展或代理进程在 macOS 里互相抢路由表。

## 九、5 类 Mac 用户的快速选型清单

看完这么多细节，最后直接按自己的真实场景对号入座，十秒钟做完决定：

- [ ] **刚入手 MacBook、预算为零、希望开源且开箱即用** → 闭眼首选 **Clash Verge Rev**（M 系列认准 `aarch64` 安装包），想少写 YAML 可并排考察 **Mihomo Party**。
- [ ] **iPhone + iPad + Mac 苹果全家桶、愿意花一次钱买原生精致体验与 iCloud 自动同步** → 首选 **Stash for Mac**，原 Clash 订阅直接无缝导入。
- [ ] **专业开发者、需要抓包调试 / MITM / 脚本重写 / 内网穿透且预算充足** → 一步到位上 **Surge for Mac**。
- [ ] **机场只给传统通用 V2Ray 订阅、平时只用浏览器查资料图极简** → 轻量老牌 **V2RayU** 够用。
- [ ] **全平台统一维护 sing-box JSON 配置、追求极致低功耗的技术极客** → 首选官方原生 **sing-box for macOS（SFM）**。

最后补一句实在建议：不管你最后装了哪一款客户端，**别把机场订阅链接和个人偏好只存在一台电脑里**。MacBook 难免遇到换机、送修或者重装系统的那天，平时花一分钟把订阅地址、自定义直连规则和 WebDAV/iCloud 同步打开，以后换新 Mac 从拆箱开机到全套网络环境恢复如初，真的只需要喝半杯咖啡的工夫。

挑好适合自己工作流的 **Mac机场** 客户端后，如果选了 Clash Verge Rev 或 Stash 并想把订阅导入、规则分流、覆写脚本和 DNS 嗅探玩得更溜，可以接着看 [Clash Verge 教程](/articles/clash-verge-tutorial) 与 [Clash Meta / mihomo 内核教程](/articles/clash-meta-tutorial)；如果你同时还有一台 Windows 台式机或安卓手机，也可以顺路参考 [Windows 机场客户端全对比](/articles/windows-jichang-clients) 与 [Android 机场客户端推荐](/articles/android-jichang-clients)。
