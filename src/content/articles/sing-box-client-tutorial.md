---
title: "sing-box 客户端全平台使用教程：iOS、macOS、Android 与 Linux CLI 实战指南"
seoTitle: "sing-box客户端教程：全平台安装、远程配置导入与 JSON 出站路由基础｜机场观察"
description: "系统讲解开源通用代理内核 sing-box 在 iOS（SFI）、macOS（SFM）、Android（SFA）及 Linux 命令行下的安装部署、远程订阅导入方法，并拆解 outbound、route 与 DNS 核心 JSON 结构。"
category: "tutorials"
cluster: "universal-tutorials"
primaryKeyword: "sing-box客户端教程"
secondaryKeywords:
  - "sing-box使用教程"
  - "Linux客户端教程"
directAnswer: "sing-box 是目前开源社区协议支持最前沿、跨平台架构最统一的代理内核。在 iOS（SFI）、macOS（SFM）与 Android（SFA）上可直接安装官方免费客户端，通过导入机场提供的原生 sing-box JSON 远程配置（Remote Profile）即可开箱即用；在 Linux 桌面或服务器上，则可通过官方二进制包配合 systemd 托管配置文件稳定运行。"
publishedAt: "2026-12-13"
updatedAt: "2026-12-13"
isPillar: false
featured: false
order: 37
platform: "通用"
faq:
  - question: "sing-box 可以直接导入机场的 Clash YAML 或 Base64 订阅吗？"
    answer: "官方 sing-box 客户端（SFI/SFM/SFA 及核心 CLI）原生只解析标准 sing-box JSON 配置文件，不直接读取 Clash YAML 或 Base64 节点列表。请优先在机场面板查找“sing-box 订阅”链接；若机场暂未提供，需通过本地或自建的可信转换工具将订阅转为 JSON 配置，避免把私密订阅粘贴到陌生公共网站。"
  - question: "sing-box 升级大版本后，旧配置文件报错启动不了怎么办？"
    answer: "sing-box 迭代较快，在 1.10、1.11、1.12 等版本演进中陆续废弃了部分旧语法（例如旧版 geoip/geosite 本地文件模式被 rule-set 替代，部分 DNS 与入站嗅探字段调整）。遇到启动报错时，先用 sing-box check -c config.json 查看具体废弃字段提示，并更新机场订阅或按官方迁移指南调整配置。"
  - question: "Linux 下运行 sing-box 需要开启 TUN 模式还是配置 HTTP/SOCKS 代理？"
    answer: "如果是在桌面 Linux 希望所有应用（包括终端与无代理设置的软件）透明走代理，开启 TUN 入站更省心（需给予 CAP_NET_ADMIN 权限）；如果是在服务器或仅给特定命令行工具代理，使用 mixed（HTTP+SOCKS5）本地监听端口并设置 http_proxy 环境变量更安全，避免误改宿主机路由表导致 SSH 失联。"
  - question: "官方 sing-box（SFI）和第三方基于 sing-box 内核的图形客户端有什么区别？"
    answer: "官方 SFI/SFM/SFA 完全免费、紧跟内核最新版、界面极简且严格遵循原生 JSON 规范；第三方图形客户端（如部分跨平台套壳工具）通常增加了订阅自动转换、更丰富的仪表盘和节点编辑界面，但内核版本可能略滞后于官方主线。"
howToSteps:
  - name: "获取对应平台的官方 sing-box 客户端"
    text: "iOS 与 macOS 用户使用非大陆区 App Store 搜索安装官方 sing-box；Android 用户从 GitHub Releases 或 Google Play 获取 sing-box for Android（SFA）；Linux 用户通过官方包仓库或 Release 压缩包安装 sing-box 二进制。"
  - name: "获取原生 sing-box JSON 订阅链接"
    text: "登录机场面板，复制标注为“sing-box”的远程配置链接。若机场仅提供通用或 Clash 订阅，需先在可信环境中转换为当前 sing-box 内核版本兼容的 JSON。"
  - name: "在图形端导入 Remote Profile"
    text: "打开 SFI/SFM/SFA，进入 Profiles（配置）页面，点击“New Profile”，类型选择 Remote，填入名称、远程配置 URL 并开启 Auto Update，点击保存等待拉取校验。"
  - name: "验证配置并在 Linux CLI 启动（Linux 用户）"
    text: "将配置文件保存至 /etc/sing-box/config.json，先执行 sing-box check -c /etc/sing-box/config.json 确认零语法错误，再通过 systemctl enable --now sing-box 托管运行。"
  - name: "开启连接并核对策略组与日志"
    text: "在图形端 Dashboard 点击开启服务并授权系统 VPN/网络扩展，在 Groups 页面切换地区节点或测速组，通过 Logs 确认流量正常命中分流规则。"
relatedSlugs:
  - "ios-jichang-clients"
  - "subscription-import-tutorial"
  - "node-connection-failure-troubleshooting"
  - "subscription-failure-troubleshooting"
  - "stash-tutorial"
references:
  - title: "sing-box 官方文档与配置手册"
    note: "查阅最新版本的 JSON schema、rule-set 与多平台安装指令"
    url: "https://sing-box.sagernet.org/"
  - title: "sing-box 官方 GitHub 仓库"
    note: "获取最新 Release 版本、变更日志与废弃字段迁移说明"
    url: "https://github.com/SagerNet/sing-box"
---

过去这几年，代理客户端生态悄无声息地完成了一次底层换代：以 **sing-box** 为代表的新一代通用代理内核，靠着极其克制的内存控制、全平台统一的代码架构，以及对现代协议（VLESS Reality、Hysteria2、TUIC v5、Shadowsocks 2022、AnyTLS、WireGuard 等）零时差的第一时间支持，迅速成了开发者、多设备玩家和开源死忠粉的共同选择。

更香的一点在于，sing-box 官方团队自己就维护了一整套 **完全免费、纯开源、无广告** 的全平台客户端——iOS 上的 **SFI**、macOS 上的 **SFM**、Android 上的 **SFA**，以及跑在 Linux 桌面和服务器上的 **sing-box CLI**。在 iOS 上连 2.99 美元都不用花，就能用上协议最新、后台极其省内存的正版客户端。

但作为长期跨平台用 sing-box 的老手，我也必须提前给你打一针清醒剂：**sing-box 是一款极其“较真”的工具**。它不像小火箭那样塞什么乱七八糟的链接都能勉强吞下去，也不像老版 Clash 那样一套五年前的 YAML 语法能用到天荒地老。只要你理解了它“只认标准 JSON”“拥抱 `.srs` 规则集”“大版本敢于果断废弃旧字段”这三个脾气，用起来会顺滑到飞起；如果不了解这些前提盲目上手，很可能在第一步导入订阅时就被一屏幕红字报错劝退。

这篇 **sing-box 客户端教程** 会从一线实战角度，带你走通 **全平台官方获取渠道、iOS/macOS/Android 远程配置导入、Linux CLI 与 systemd 生产级托管、5 分钟看懂现代 sing-box JSON 骨架，以及 6 类最高发版本与排障大坑的真实解法**。

---

## 一、全平台官方客户端一览与防坑获取渠道

用开源代理工具的第一铁律永远是 **只走官方渠道**。市面上有很多搜索引擎排名靠前的“中文下载站”，打着 sing-box 旗号分发二次打包的安装包，轻则夹带广告弹窗，重则窃取剪贴板与订阅链接。请严格对照下表获取正版：

| 操作系统 | 官方简称 | 正版获取渠道 | 核心入站模式 | 平台专属实用亮点 |
| :--- | :--- | :--- | :--- | :--- |
| **iOS / iPadOS** | **SFI** | 非大陆区 App Store 搜索 `sing-box`（开发者 `nekohasekai`，免费） | 系统 NetworkExtension（TUN） | 免费开源、`.srs` 规则集极省内存，完美适配 iOS 50MB 后台红线 |
| **macOS** | **SFM** | 非大陆区 App Store 或 GitHub Releases 独立版（`.dmg`） | TUN 系统扩展 / `mixed` 本地端口 | 独立版不走 App Store 沙盒，控制面板和终端协作更自由 |
| **Android** | **SFA** | GitHub Releases 官方 APK / Google Play / F-Droid | Android VpnService（TUN） | 原生支持精细的 **分应用代理（Per-App Proxy）**，直接排除国内银行 App |
| **Linux** | **sing-box CLI** | 官方 Debian/RPM/Arch 仓库、Homebrew 或 GitHub 二进制 | `mixed` 本地端口 / `tun` 虚拟网卡 | 单二进制零依赖，配合 `systemd` 守护，桌面与服务器通吃 |

*关于 macOS 与 Windows 的选版提醒*：在 Mac 上，App Store 版 SFM 走苹果沙盒机制，更新方便但受限于苹果审核规则；GitHub Releases 提供的独立版 SFM 需要手动授权一次系统网络扩展，但对本地文件读取和部分进阶参数更宽容。至于 **Windows 用户**，官方目前主推的是命令行版 `sing-box.exe`（并未提供像 SFI/SFM/SFA 那样的官方图形界面）。如果你在 Windows 上想用 sing-box 内核，要么用开源的 `v2rayN`（在设置里把核心内核切到 sing-box 即可无缝调用），要么直接用原生体验更成熟的 Clash Verge Rev / Mihomo Party。iOS 用户如果还不清楚如何安全注册与切换外区 App Store 账号，请先查阅 [iOS 机场客户端选型指南](/articles/ios-jichang-clients/)。

---

## 二、移动端与 macOS（SFI / SFM / SFA）远程配置导入实战

官方图形客户端在 iOS、macOS 和 Android 上的菜单布局几乎一模一样，学会一个平台，另外两个平台闭着眼也能配。

### 1. 先过格式关：确认拿到的是原生 sing-box JSON 订阅

再强调一次：**官方 SFI / SFM / SFA 只解析标准 sing-box JSON 配置文件**，不能直接导入通用 Base64 节点串，也不能直接导入 Clash YAML。

登录你的机场控制台时，优先按以下顺序找链接：
1. 直接寻找标注为 **“sing-box 订阅”** 或 **“一键导入 SFI / SFA”** 的入口；
2. 如果机场面板只给了一条“万能通用订阅链接”（靠 User-Agent 智能识别客户端），官方 sing-box 拉取时会自动带上 `SFI`、`SFM` 或 `SFA` 标识。只要机场后端支持自动适配，直接粘贴也能拉回合法 JSON；
3. 如果导入时直接报错提示不是合法 JSON，说明机场未开启自动识别或压根不支持 sing-box 格式。关于各类订阅格式差异与安全转换原则，务必先看 [机场订阅导入通用教程](/articles/subscription-import-tutorial/)，**千万不要把带 Token 的私密订阅随手贴到陌生免费在线转换网站！**

### 2. 添加 Remote Profile（远程配置）标准步骤

以 iOS 版 SFI（macOS SFM 与 Android SFA 操作完全一致）为例：

1. 打开 sing-box 客户端，切换到底部（或侧边栏）的 **Profiles（配置）** 标签页。
2. 点击右上角 **New Profile（新建配置）**。
3. **Name**：填一个清晰的名称（例如机场简称或“主力线”）。
4. **Type**：务必将默认的 `Local` 切换为 **`Remote`（远程）**。
5. **URL**：粘贴刚才复制的 sing-box 订阅链接，核对首尾没有多出换行符或空格。
6. **Auto Update（自动更新）**：打开开关，建议将 **Auto Update Interval** 设为 `1440` 分钟（每 24 小时自动同步一次），确保机场更换入口域名或端口后能自动拉新。
7. 点击右上角 **Create / Save**。客户端会立即联网下载 JSON 并执行严格的语法预检。只要配置版本匹配且无语法错误，该条目就会顺利出现在配置列表中。

### 3. 启动连接、切换策略组与三端专属深度调校

1. 切回 **Dashboard（仪表盘）**，确认当前选中的活跃 Profile 是你刚才新建的配置。
2. 点击 **Enable（启用）** 开关；首次使用会弹出系统添加 VPN / 网络扩展的授权提示，按引导通过密码或面容 ID 确认。
3. 连接成功后，切到 **Groups（策略组）** 页面，这里和 Clash/Stash 非常相似：你可以展开地区分组、点右上角闪电图标执行真实 HTTP URL-Test 测速，并手动点选具体地区节点。需要排查某个 App 走了直连还是代理时，直接切到 **Connections（活跃连接）** 面板搜索目标域名，就能实时看到每条连接的规则命中、出站节点和上下行流量。
4. **三个平台的专属避坑细节（老手踩坑总结）**：
   - **iOS / iPadOS（SFI）**：首先在设置里打开系统级 **On Demand（按需连接）**，防止进电梯、进地铁或 Wi-Fi 切 5G 蜂窝网络时隧道静默掉线；其次如果你开了 iCloud+，一定去手机系统设置里关掉“iCloud 专用代理（Private Relay）”和当前 Wi-Fi 的“限制 IP 地址跟踪”，否则会出现 Telegram、YouTube 正常唯独 Safari 一直转圈的假断流；最后如果换新 iPhone 迁移数据后 SFI 开着却没网，去手机“设置 → 通用 → VPN 与设备管理 → VPN”里删掉旧配置，回来重新点 Enable 授权即可。另外，SFI 支持通过 iCloud 同步 Profile，iPhone 配好之后 iPad 打开就能直接选，省去二次粘贴。
   - **macOS（SFM）**：很多刚用 Mac 的开发者会遇到一个经典困惑——“SFM 明明连上了，Chrome 刷 YouTube 飞快，怎么我在终端里跑 `git clone`、`brew update` 或 `curl` 还是超时？”原因在于浏览器默认读取 macOS 的“系统代理（System Proxy）”，而绝大多数终端命令行工具默认无视系统代理。解法有两个：要么在 SFM 里使用带 `tun` 入站的配置直接接管整机虚拟网卡流量（最省心，终端和 Docker 全自动透明走分流）；要么在 `~/.zshrc` 里配好 `http_proxy` 和 `https_proxy` 快捷别名，需要终端出海时敲一下命令即可。
   - **Android（SFA）**：在 Profile 设置里强烈建议用好 **Per-App Proxy（分应用代理）**，切到 `Exclude`（排除模式），把国内网银、支付宝、微信支付、外卖打车和运营商营业厅 App 勾出来排除在 VPN 之外，既省电又能彻底避免某些国内金融 App 检测到代理后的风控拦截。此外，如果你用的是小米、华为、OPPO、vivo 等国产定制系统，装完 SFA 务必到系统电池设置里把 SFA 设为“无限制 / 允许后台高耗电”并锁定在最近任务栏，否则锁屏十分钟系统就会为了省电把代理进程直接杀掉。

---

## 三、Linux CLI 安装、安全更新与 systemd 托管实战

对于跑 Ubuntu、Debian、Arch Linux、Fedora 的开发者和运维来说，**Linux 客户端教程** 里最优雅、最不折腾图形依赖的方案，就是直接跑官方 `sing-box` 二进制并交由 `systemd` 托管。

### 1. 安装官方二进制

推荐优先使用官方文档提供的系统软件源（方便后续随 `apt` / `pacman` / `dnf` 统一升级），或者直接从 GitHub Releases 下载对应 CPU 架构（常见 `linux-amd64` 或 `linux-arm64`）的预编译压缩包，将里面的 `sing-box` 可执行文件放入 `/usr/local/bin/sing-box` 并赋予执行权限。装完先敲一行确认版本号：

```bash
sing-box version
```

*注意记下输出的大版本号（例如 `1.11.x` 或 `1.12.x`），后面排查配置文件语法兼容性时全靠它。*

### 2. 拉取与更新远程配置的安全铁律：先 check，再替换！

很多 Linux 新手喜欢直接写一条 `curl ... -o /etc/sing-box/config.json && systemctl restart sing-box`。**千万别这么干！** 一旦某天机场订阅站正好返回了 `502 Bad Gateway` 或者 Cloudflare 人机验证的 HTML 页面，你的命令会把一份原本好端端的配置文件覆盖成 HTML 垃圾文本，紧接着重启服务直接炸挂，整台机器瞬间失联。

生产级安全更新的标准三步法应该是：

```bash
# 第一步：用官方 UA 将订阅下载到临时文件（URL 务必用双引号包裹）
curl -fsSL -A "sing-box" "你的_sing-box_订阅链接" -o /tmp/sing-box-new.json

# 第二步：调用 sing-box 内置严格校验器检查语法与废弃字段
sing-box check -c /tmp/sing-box-new.json

# 第三步：仅当 check 返回退出码 0（零错误）时，才原子替换并重启服务
sudo install -m 644 /tmp/sing-box-new.json /etc/sing-box/config.json
sudo systemctl restart sing-box
```

如果你想配 `cron` 或 `systemd timer` 每晚自动更新订阅，把这三步包进一个小脚本并加上 `set -e`（任意一步失败立刻终止退出），就能保证哪怕订阅站抽风，你正在跑的旧配置依然纹丝不动。

### 3. 启动托管与实时看日志

通过官方软件源安装时，系统一般已经自动建好了 `/usr/lib/systemd/system/sing-box.service`；如果是手动放二进制，配置好工作目录与 `/etc/sing-box/config.json` 后执行：

```bash
# 开机自启并立即拉起
sudo systemctl enable --now sing-box

# 检查服务运行状态
systemctl status sing-box

# 实时滚动查看流量命中与报错日志（排障最常用）
journalctl -u sing-box -f
```

### 4. Linux 入站模式生死抉择：`mixed` 本地端口 vs `tun` 虚拟网卡

在 Linux 上跑 sing-box，最容易踩出“把自己锁在服务器外面”大事故的地方，就是入站模式选错：

- **远程 SSH 服务器 / 仅给终端工具代理（强烈推荐 `mixed` 模式）**：
  在 `inbounds` 里只监听 `127.0.0.1:7890`（`type: "mixed"` 同时支持 HTTP 和 SOCKS5 协议）。它完全不碰宿主机的系统路由表，绝对安全！需要拉取 GitHub、Docker 镜像、pip/npm/uv 包或者跑 `curl` 时，在终端里按需导出环境变量即可：
  ```bash
  export http_proxy="http://127.0.0.1:7890"
  export https_proxy="http://127.0.0.1:7890"
  export all_proxy="socks5://127.0.0.1:7890"
  ```
- **个人 Linux 桌面电脑（适合 `tun` 透明代理）**：
  如果你是在自己的 Ubuntu/Arch 笔记本桌面办公，希望浏览器、Electron 应用、终端命令全部透明走分流，可以启用 `type: "tun"` 并设置 `auto_route: true`（需赋予 `sing-box` 进程 `CAP_NET_ADMIN` 能力或由 `systemd` 以特权运行）。
  **但切记一条警告**：在远程云服务器上开启 `tun` + `auto_route: true` 极其危险！如果没有在 `route_exclude_address` 里正确排除管理网段或 SSH 流量，启动瞬间你就可能和服务器彻底失联，只能去云厂商后台开 VNC 救火。

### 5. Linux 进阶神技：给纯命令行加上可视化网页控制面板（Clash API）

在没有图形界面的 Linux 服务器或纯命令行工作站上跑 sing-box，很多人最头疼的是：“我想临时切个日本节点、给所有节点测一下延迟、或者实时看看刚才那条 `curl` 请求走了哪条规则，难道每次都要手动去改几百行的 JSON 再重启服务吗？”

其实不用！sing-box 原生内置了完全兼容 Clash 的 RESTful API（写在 JSON 的 `experimental.clash_api` 区块里）。只要在你的配置里开启它，就能用浏览器打开轻量的开源前端面板（如 `metacubexd` 或 `yacd`），像操作桌面图形软件一样点鼠标切节点、一键 URL-Test 测速、实时看连接日志与流量曲线。

**这里有一条必须死守的安全红线**：
- `external_controller` 务必只绑定本地回环地址 **`127.0.0.1:9090`**，并且配上一个足够复杂的 `secret` 密钥；
- **绝对不要在公网服务器上把控制端口绑成 `0.0.0.0:9090` 裸奔！** 公网扫描器几分钟就能扫到未鉴权或弱口令的代理控制面板，轻则把你的机场流量刷干，重则篡改你的路由规则。如果你在本地电脑想操作远程 Linux 服务器的 sing-box 面板，只需敲一条 `ssh -L 9090:127.0.0.1:9090 user@你的服务器` 做本地端口转发，然后在本机浏览器访问 `127.0.0.1:9090`，既优雅又绝对安全。

### 6. 写自动更新脚本时记得加“自动回滚”机制

如果你打算给 Linux 的 `sing-box` 配一个每天凌晨三点自动拉取机场最新订阅的 `systemd timer`，强烈建议在脚本里养成“先备份 → 再校验 → 失败回滚”的习惯：在把校验通过的新 JSON 覆盖进 `/etc/sing-box/config.json` 之前，先 `cp /etc/sing-box/config.json /etc/sing-box/config.json.bak` 留一份昨日能跑通的快照；执行 `systemctl restart sing-box` 后等待两秒再用 `systemctl is-active --quiet sing-box` 复核服务状态。万一新配置虽然语法通过但运行时因为端口或权限异常崩溃，脚本自动把 `.bak` 还原回去重启，彻底杜绝半夜自动更新把整台机器代理搞挂的惨剧。

### 7. Linux 常见开发工具接入本地代理的真实细节

在 Linux 服务器用 `mixed` 模式监听 `127.0.0.1:7890` 时，不同工具认代理环境变量的脾气并不完全一样，提前知道能省掉半小时排障：
- **终端 `curl`、`git`、`pip`、`npm`、`uv`**：只要在当前 Shell 里导出了 `http_proxy`、`https_proxy` 和 `all_proxy`（建议顺手写一份大小写双份，即同时导出 `HTTP_PROXY` 和 `HTTPS_PROXY`，因为少数 Go/Python 工具只认大写），基本立刻生效；别忘了顺手加上 `export no_proxy="localhost,127.0.0.1,10.0.0.0/8,192.168.0.0/16"`，防止访问本地服务也绕去代理。
- **Docker 拉镜像（`docker pull`）**：最经典的坑就是终端里配了 `export https_proxy`，跑 `curl google.com` 秒通，但一跑 `docker pull` 还是死活超时。原因是真正去拉镜像的是后台的 `dockerd` 守护进程，它根本不读你当前终端的环境变量！必须通过 `systemctl edit docker` 给 Docker 服务写入 `[Service]` 下的 `Environment="HTTPS_PROXY=http://127.0.0.1:7890"` 并重载守护进程，拉海外镜像才会瞬间满速。
- **APT / DNF 软件包更新**：同样，如果你用 `sudo apt update`，`sudo` 默认会出于安全策略清空当前用户的代理环境变量，需要用 `sudo -E` 保留环境，或者在 `/etc/apt/apt.conf.d/` 中单独指定代理。

---

## 四、5 分钟看懂现代 sing-box JSON 四大核心区块

哪怕你平时完全依赖机场下发的现成订阅，花 5 分钟看懂 sing-box JSON 的四个顶层模块，以后无论是自己手补一条公司内网直连规则，还是排查升级报错，都能一眼抓到重点。

下面是一份贴近现代 sing-box 语法理念的精简结构示意：

```json
{
  "log": {
    "level": "info",
    "timestamp": true
  },
  "dns": {
    "servers": [
      { "tag": "dns-direct", "address": "https://223.5.5.5/dns-query", "detour": "direct" },
      { "tag": "dns-remote", "address": "https://1.1.1.1/dns-query", "detour": "proxy" }
    ],
    "rules": [
      { "rule_set": "geosite-cn", "server": "dns-direct" }
    ],
    "final": "dns-remote"
  },
  "inbounds": [
    {
      "type": "mixed",
      "tag": "mixed-in",
      "listen": "127.0.0.1",
      "listen_port": 7890
    }
  ],
  "outbounds": [
    { "type": "selector", "tag": "proxy", "outbounds": ["auto", "node-hk-01", "direct"] },
    { "type": "urltest", "tag": "auto", "outbounds": ["node-hk-01"] },
    { "type": "direct", "tag": "direct" }
  ],
  "route": {
    "auto_detect_interface": true,
    "rules": [
      { "action": "sniff" },
      { "protocol": "dns", "action": "hijack-dns" },
      { "ip_is_private": true, "outbound": "direct" },
      { "rule_set": "geosite-cn", "outbound": "direct" }
    ],
    "rule_set": [
      {
        "tag": "geosite-cn",
        "type": "remote",
        "format": "binary",
        "url": "https://raw.githubusercontent.com/SagerNet/sing-geosite/rule-set/geosite-cn.srs",
        "download_detour": "proxy"
      }
    ],
    "final": "proxy"
  }
}
```

*提示：sing-box 在 1.11 / 1.12 等版本演进中对 `dns`、`rule_set` 及规则 `action` 字段做了持续精简与重构，实际编写本地配置时请务必以你当前运行版本的 `sing-box version` 对应官方文档为准。*

把这四个模块拆开看，逻辑其实比 Clash YAML 还要清晰直白：

1. **`inbounds`（入站）**：定义流量从哪里进来。手机端通常是系统自动接管的 `tun`，桌面/Linux 服务器可以是 `mixed` 本地端口或 `tun`。注意现代 sing-box 已经把早年写在入站里的 `sniff`（协议嗅探）挪到了 `route.rules` 的 `{ "action": "sniff" }` 里。
2. **`outbounds`（出站）**：定义流量去向。包含具体机场节点（VLESS、Hysteria2、Trojan、SS 等）、`selector`（手动选择策略组）、`urltest`（延迟优选组）以及 `direct`（直连）。同样，现代版本已经用路由里的 `action: "reject"` 和 `action: "hijack-dns"` 替代了老旧的 `block` 和 `dns` 特殊出站类型。
3. **`route`（路由与 `.srs` 规则集）**：自上而下严格匹配。最值得称道的是现代 **`rule_set`（二进制 `.srs` 规则集）**——早年那种动辄十几兆的 `geoip.db` / `geosite.db` 已经被彻底淘汰，`.srs` 二进制文件体积极小、加载速度极快，在 iOS SFI 上能把内存压得极低，基本告别 50MB 爆内存闪退。同时桌面端和 Linux 记得保留 `"auto_detect_interface": true`，防止底层物理网卡切换时路由打架。
4. **`dns`（分流域名解析）**：决定谁来翻译域名。国内域名匹配 `geosite-cn` 走阿里 `223.5.5.5` 等国内 DoH（且 `detour` 设为 `direct` 直连）；其余海外域名通过 `final` 走 `dns-remote` 并经由 `proxy` 代理通道去远程解析，既快又彻底防 DNS 污染和泄漏。

### 避坑必看：sing-box 1.10 → 1.11 → 1.12 常见废弃语法迁移对照表

很多人升级完客户端后看着一堆英文报错发懵，其实 90% 的报错都是下面这五个历史旧语法被新版彻底移除了。遇到报错时按图索骥，两分钟就能改通：

| 旧版已废弃写法（常见于老模板） | 现代新版标准写法（1.11 / 1.12+） | 改动背后的真实原因 |
| :--- | :--- | :--- |
| `route.rules` 中直接写 `geosite` / `geoip` 并依赖本地 `.db` 文件 | 统一改用 `rule_set` 挂载轻量的二进制 `.srs` 规则集 | 砍掉十几兆的庞大地库文件，大幅降低 iOS 内存峰值与启动耗时 |
| `outbounds` 中定义 `type: "block"` 用来拦截广告或 QUIC | 删除 `block` 出站，改在 `route.rules` 中写 `"action": "reject"` | 拦截属于路由动作，不应伪装成出站节点，逻辑更纯粹 |
| `outbounds` 中定义 `type: "dns"` 用来劫持 DNS 流量 | 删除 `dns` 出站，改在 `route.rules` 中写 `"protocol": "dns", "action": "hijack-dns"` | 同上，把流量劫持统一收口到路由 `action` 体系 |
| 在 `inbounds` 里写 `"sniff": true` 与 `"sniff_override_destination": true` | 移除入站里的嗅探开关，改在 `route.rules` 顶部添加 `{ "action": "sniff" }` | 支持按条件精细控制哪些入站和端口才做协议嗅探，减少无谓开销 |
| 老旧 `tun` 配置里使用旧版 `inet4_address` 字符串 | 统一收敛为数组格式的 `address`（如 `["172.19.0.1/30"]`） | 简化 IPv4/IPv6 双栈配置结构，减少字段冗余 |

*小提醒：如果你用的是机场托管的 Remote Profile，遇到上述废弃字段报错不需要自己手动改本地文件（改了下次自动更新也会被冲掉），直接截图报错日志发工单让机场技术团队同步更新 sing-box 模板，同时临时切备用客户端顶班即可。*

---

## 五、sing-box 最高发的 7 类坑与真实排障实录

用 sing-box 踩过的坑，80% 都集中在“版本演进”和“规则集拉取”上，下面这六个真实场景几乎每个用户都会遇到至少一次：

### 坑 1：App Store 自动升级 SFI 后，昨天好好的配置突然报错启动不了

这是 sing-box 圈子里最出名的“幸福的烦恼”。sing-box 作者迭代极其果断，每次大版本更新（例如 1.10 → 1.11 → 1.12）都会按预告移除老版本标记为废弃（deprecated）的旧字段。而你的 iPhone 默认开启了 App Store 自动更新，客户端一夜之间升到了最新版，但机场后端下发的 JSON 模板可能还停留在半年前的旧语法，结果一早醒来报错 `unknown field` 或 `deprecated outbound type`。
- **排查与解法**：
  1. 先手动刷新一次机场的 Remote Profile，很多响应快的头部机场其实已经更新了新版本模板；
  2. 如果刷新后依然报相同字段错误，复制报错里点名的具体字段名（Linux/Mac 可直接跑 `sing-box check -c config.json` 看精确行号），反馈给机场工单催更模板；
  3. **长期防坑习惯**：手机里留一个备用的小火箭/Stash，或者把 Linux 服务器的 `sing-box` 包版本暂时锁定（`apt-mark hold sing-box`），确认新版本配置兼容后再手动升级。

### 坑 2：机场后台没有提供 sing-box 订阅，能不能找网上免费在线转换？

**千万不要！** 我们反复强调过，机场订阅链接里的 `token` 就是你账号流量的唯一钥匙。把原链接贴进陌生免费转换网站，等于把钥匙交给了未知运营者，随时可能被盗刷流量甚至投毒 DNS。
- **三条安全出路**：
  1. 首选直接换原生提供 sing-box JSON 订阅的靠谱机场；
  2. 动手能力强的玩家，在自己的本地电脑、家用 NAS 或个人 VPS 上用 Docker 私有部署开源的 **`Sub-Store`**，在完全可控的私有环境里把 Clash/Base64 订阅转换成适配你当前 sing-box 内核版本的 JSON；
  3. 如果实在不想折腾私有转换，在 iOS 上直接用原生态支持 Base64 的 [Shadowrocket](/articles/shadowrocket-tutorial/) 或原生吃 Clash YAML 的 [Stash](/articles/stash-tutorial/) 反而更省心。

### 坑 3：首次启动卡死，日志疯狂刷远程 `.srs` 规则集下载超时

仔细看第四节 JSON 示例里 `rule_set` 中的那行 `"download_detour": "proxy"`。很多自己写配置或者某些机场模板把 `download_detour` 留空或写成了 `direct`，而 `.srs` 规则集文件托管在 `raw.githubusercontent.com` 上——在国内直连网络下 GitHub Raw 经常彻底连不上！结果客户端卡在下载规则集，整个分流规则表都是空的。
- **解法**：确保所有托管在 GitHub 上的远程 `rule_set` 都配置了 `"download_detour": "proxy"`（或者在已有代理环境下拉取一次让它写入本地缓存文件 `cache.db`），此后就能离线秒加载。

### 坑 4：连接状态显示绿色已开启，但所有网页都打不开（含 FakeIP 与 DNS 排查）

打开 SFI/SFM/SFA 的 **Logs（日志）** 标签，或者 Linux 上的 `journalctl -u sing-box -f`，扫一眼报错关键字，通常十秒就能锁定方向：
- **满屏 `lookup xxx: i/o timeout`**：DNS 解析彻底卡住了。检查 `dns-direct` 上游是否可达，最常见的低级错误是把国内 DNS 服务器的 `detour` 误写成了代理组，或者把 DoH 域名本身写进了循环解析（例如写了 `https://dns.alidns.com/dns-query` 却没配用于解析 `dns.alidns.com` 的 IP 型 `address_resolver`，建议直接写 IP 形式的 `https://223.5.5.5/dns-query` 最省事）。
- **国内某些 App 登录转圈、家里路由器或 NAS 局域网域名打不开**：多半是机场提供的 sing-box 模板开启了 **FakeIP**，但没有在 `dns.rules` 里把局域网、运营商一键登录域名和国内直连列表排除在 FakeIP 之外，导致 App 拿到了 `198.18.x.x` 虚拟保留 IP。遇到这种情况，切到 Logs 看一下失败域名是不是被解析成了 `198.18.*.*`，确认后将其加入直连 DNS 规则或关闭不必要的 FakeIP 即可恢复。
- **满屏 `x509: certificate has expired or is not yet valid`**：本机系统时钟严重偏差（常见于虚拟机挂起恢复、或者 Windows/Linux 双系统切换后硬件时钟 UTC 错乱），立刻同步系统 NTP 时间即可解决。
- **满屏 `EOF` 或 `connection reset by peer`**：当前选中的节点本身挂了、套餐流量用完了，或者端口被运营商阻断。切到 Groups 测速换几个地区节点，并按 [机场节点连接失败全链路排查指南](/articles/node-connection-failure-troubleshooting/) 逐层定位。

### 坑 5：Linux 桌面开了 TUN 后，宿主机局域网或 Docker 容器网络抽风

在 Ubuntu、Arch 等 Linux 桌面端启用 `tun` + `auto_route: true` 时，sing-box 会自动修改系统路由表与 `nftables` / `iptables` 规则把流量引向虚拟网卡。如果你本机同时跑着 Docker 容器、KVM 虚拟机或者经常连公司局域网段，偶尔会出现“开了 sing-box 容器就访问不了宿主机，或者连不上内网打印机”的怪事。解决办法非常简单：在 `tun` 入站配置里明确加上 `route_exclude_address`（把 `192.168.0.0/16`、`10.0.0.0/8`、`172.16.0.0/12` 等私有局域网和 Docker 网段排除掉），同时确保 `route` 区块开启了 `"auto_detect_interface": true`，绝大多数局域网和容器冲突都会瞬间消失。

### 坑 6：Remote Profile 拉取一直报错或提示超时

先排查是不是订阅域名在当前直连网络下被屏蔽、套餐到期或 UA 不匹配。Linux 用户可以直接在本机终端用 `curl -I -A "sing-box" "你的订阅链接"` 安全查看 HTTP 状态码和响应头，具体诊断流程见 [机场订阅失效排查指南](/articles/subscription-failure-troubleshooting/)。

### 坑 7：官方 sing-box（SFI/SFM/SFA）vs 第三方套壳客户端（Hiddify / Karing 等）怎么选？

很多新手看到市面上有一堆“基于 sing-box 内核”的第三方图形客户端，不知道该选官方还是第三方：
- **选官方 SFI / SFM / SFA**：如果你买的机场原生提供 sing-box JSON 订阅，且你追求极致纯净、开源可审计、第一时间用上内核最新特性与最低内存占用，官方版无可替代。
- **选第三方多协议 GUI**：如果你的机场只提供 Base64 或 Clash YAML、你又懒得自己搭 `Sub-Store` 做格式转换，部分口碑透明的开源第三方客户端内置了本地订阅转换引擎，上手门槛会比官方版低一截，代价是内核大版本更新往往比官方慢半拍，界面和后台占用也略重一些。

---

## 六、当机场没有原生 sing-box 订阅时：三条安全可控的私有化出路

很多读者看完上面的教程会面临一个非常现实的困境：“我手里正在用的机场线路很稳，但它后台只给了 Clash YAML 和通用 Base64 链接，没有 sing-box JSON 选项，或者它的 sing-box 模板还停留在两年前的旧语法，新版 SFI 根本跑不起来，怎么办？”

再次提醒：**千万不要去搜索引擎随便找一个免费在线订阅转换网页把链接贴进去**。那些公共后端会明文收到你带个人 Token 的原始订阅地址，流量被盗刷、配置被夹带恶意 DNS 或劫持规则的案例在圈子里屡见不鲜。面对格式不匹配，真正靠谱且安全的出路只有三条：

### 出路 1：用开源 `Sub-Store` 做私有化托管（多机场玩家最推荐）

如果你手里有家用 NAS、长期开机的软路由、或者一台闲置的个人海外 VPS，用 Docker 部署一套开源的 **`Sub-Store`** 是目前最优雅的解法。
- **它的工作逻辑**：你把主力机场和备用机场的原始订阅都存进自己部署的 `Sub-Store` 后端里，只给自己设置一个带高强度随机路径密钥的访问入口；在前端界面里选好适配你当前 sing-box 内核版本的 JSON 模板（比如对应 1.11 或 1.12 语法），还能顺手做节点重命名、过滤掉“剩余流量/到期时间”这种占位节点、甚至把两家机场的香港和美国节点合并进同一个故障转移组里。
- **安全与维护优势**：所有原始订阅 Token 全程只在你自己的机器里流转，不经过任何陌生人服务器；哪天 sing-box 又发大版本废弃了某个旧字段，你只需要在自己的 `Sub-Store` 里换一下 JSON 模板，手机、平板、电脑和 Linux 服务器点一下刷新全部同步复活。

### 出路 2：本地脚本拼接骨架模板（适合 Linux 与程序员）

如果你不想多维护一套 Web 服务，平时主要在 macOS 或 Linux 上折腾，完全可以用一份固定的本地基础骨架 `template.json`（里面写死你调好的 `log`、`dns`、`inbounds`、`route` 和 `.srs` 规则集），每次更新订阅时在本机跑一段几十行的脚本，把机场的节点参数解析出来填入 `outbounds` 字段，再用 `sing-box check` 校验生成最终配置。整条链路 100% 离线在本机完成，零泄露风险，而且你想给哪个公司内网加直连规则、想换哪个国内 DoH 服务器，改完骨架模板一秒生效。

### 出路 3：诚实评估折腾成本，换回更省心的客户端

说句实在话，工具是为人服务的，不是让人天天给配置文件当运维的。如果你既没有 NAS/VPS 也不想碰 JSON 语法，只是想花几分钟导入订阅然后安安稳稳上网，**真没必要为了“免费”或“极客感”硬啃官方 sing-box**。在 iOS 上花两三美元买 [Shadowrocket](/articles/shadowrocket-tutorial/) 或 [Stash](/articles/stash-tutorial/)，在电脑上用免费开源的 Clash Verge Rev 或 Mihomo Party，直接吃机场原生维护好的通用订阅或 Clash YAML，把省下来的几个小时拿去工作和休息，性价比其实高得多。

---

## 七、大实话对比：sing-box、Mihomo（Clash）与 Xray 内核怎么选？

到了 2026 年，代理客户端底层基本就是 **sing-box、Mihomo（Clash Meta）、Xray** 三足鼎立。很多多设备用户不知道怎么组合，下面把三者的真实差异和适用边界摊开来讲：

| 对比维度 | sing-box 内核 | Mihomo（Clash Meta）内核 | Xray 内核 |
| :--- | :--- | :--- | :--- |
| **内存控制与轻量度** | **顶尖**（二进制 `.srs` 规则集极省内存，iOS/路由器极稳） | 良好（现代 `.mrs` 规则集已大幅优化） | 优秀，但偏重传输与分流基础能力 |
| **前沿协议支持速度** | **第一梯队**（VLESS Reality、Hysteria2、TUIC、AnyTLS 均第一时间跟进） | 快（主流新协议全覆盖） | VLESS / Reality 原生发源地，部分 UDP 新协议需依赖其他内核 |
| **机场开箱即用率** | 中等偏高（越来越多主流机场已跟进，但偶有大版本语法滞后） | **最高**（中文机场几乎 100% 重点维护 Clash YAML） | 高（广泛兼容 v2rayN / v2rayNG / 小火箭生态） |
| **配置容错与易读性** | **较严格**（JSON 不允许注释和尾随逗号，废弃字段直接拒启） | **极友好**（YAML 易读易写，生态内覆写补丁极其成熟） | 图形壳子（v2rayN/v2rayNG）屏蔽了底层复杂度 |
| **跨平台官方一致性** | **最好**（官方亲维 SFI / SFM / SFA / Linux CLI） | 依赖第三方优秀 GUI（Clash Verge Rev / Stash / Mihomo Party） | 依赖第三方 GUI（v2rayN / v2rayNG） |

**给不同人群的务实组合建议**：
- **开发者 / Linux 运维 / 开源极客**：主力用 **sing-box**（Linux CLI + SFM + SFI/SFA），享受统一配置和极低内存占用；
- **多端省心办公党（Windows + macOS + iPhone）**：电脑用 **Mihomo Party / Clash Verge Rev**，iPhone 用 **Stash** 或 **Shadowrocket**，再在手机里备一个免费的官方 **SFI** 作为紧急验证与前沿协议备胎，进退自如。
- **软路由（OpenWrt）与移动端同用时的提醒**：如果你家里折腾了 OpenWrt 旁路由跑 sing-box（如 HomeProxy 等插件），注意路由器端的入站模式（通常是 `tproxy` 或 `redirect` 配合防火墙转发）与手机端 SFI 的苹果 `tun` 入站配置并不完全通用，千万不要直接把手机里导出的完整 JSON 原封不动拷进软路由里跑。正确做法是各自在对应设备上导入机场原生的 sing-box 订阅链接，或者通过私有 `Sub-Store` 分别为“移动端”和“软路由端”输出适配各自入站与 DNS 监听端口的配置文件，既互不打架，又方便同时管理全屋与随身设备的线路。

---

## 八、给 sing-box 搭配原生兼容且支持多端容灾的机场订阅

sing-box 在 iOS（SFI）、macOS（SFM）、Android（SFA）上都支持在 Profiles 列表里同时存放多个 Remote Profile，需要切换时点一下就能换线；Linux 服务器也可以多备一份 `/etc/sing-box/backup.json` 以防主力线路临时维护。

如果你正在为全平台 sing-box 挑选原生兼容好、又能轻松组建“主力 + 备用”双线的机场，可以参考本站持续跟踪的六大品牌（按站内综合排序依次列出，详细参数对比与实时折后价可前往 [品牌目录](/brands/) 与 [横向对比页](/compare/) 核查）：

1. **[光年梯（综合第 1）](/articles/guangnianti-review/)**（优惠码 `GNT80`）：支持主流客户端与 sing-box 订阅生态。基础月付 ¥18/月含 120G，同时提供 ¥89/年（每月 50G）的限时年付小包，非常适合开发者与多端玩家在 SFI/SFM/Linux 上作为主力常驻或低门槛年付方案。
2. **[极连云（综合第 2）](/articles/jilianyun-review/)**（优惠码 `JLY888`）：全主流客户端覆盖且计费形态最完整——除了 ¥96/年（每月 60G）限时年付和 100G–1T 月付外，它是**六家中唯一提供不限时流量包（¥399 / 600G 用完为止）的品牌**。非常推荐在你的 SFI/SFM/Linux 里把极连云的不限时流量包存成第二份备用 Profile，平时零过期焦虑，主力机场一旦维护或升级模板临时抽风，两秒切过去继续干活。
3. **[快狸（综合第 3）](/articles/kuaili-review/)**（优惠码 `kl888`）：起步月付只要 ¥15/月（50G），适合刚配好 Linux CLI 或 SFI 的用户低成本实测连通性与协议延迟；中度用量用户看重它的 ¥35/月 250G 灵狸档，日常刷视频、拉代码镜像都很宽裕。
4. **[速界（综合第 4）](/articles/sujie-review/)**（优惠码 `sujie888`）：同样 ¥15/月（50G）起步，优势在于中高端月付档位均预留了 10%–30% 额外冗余流量（如 ¥25/130G、¥50/260G、¥99/550G），适合手机、电脑、Linux 工作站多端共用一条 sing-box 订阅、不想月底卡死整数上限的月付用户。
5. **[边缘节点（综合第 5）](/articles/bianyuanjiedian-review/)**（优惠码 `xk808`）：套餐克制干脆，基础月付明确标注 ¥25/月 100G，适合追求简单固定月付、不需要复杂阶梯选项的稳健型用户。
6. **[可信云（综合第 6）](/articles/kexinyun-review/)**（优惠码 `kxy80`）：¥15/月（60G）小包起步，往上流量给量极猛（基础 ¥25 给 150G，最高旗舰版 ¥200 给到 1.2T/月）。如果你经常在 Linux 上拉取大型 Docker 镜像、Hugging Face 模型权重或在多端跑重度 4K 流媒体，可信云的高流量月付档性价比非常突出。

---

## 九、sing-box 全平台上线与长期维护检查清单

部署完成后，按以下 6 条核对一遍，基本可以把日常翻车率降到最低：

- [ ] 客户端全部来自官方渠道（非大陆区 App Store、官方 GitHub Releases 或官方 Linux 软件源），绝不用来路不明的二次打包安装包。
- [ ] 导入的是标准 **sing-box JSON** 远程配置，且已在图形端开启 `Auto Update`（推荐 1440 分钟）。
- [ ] Linux CLI 更新远程配置前，严格执行 **`sing-box check -c`** 语法预检通过后再替换线上文件，避免 HTML 报错页把服务打挂。
- [ ] 远程 SSH 服务器优先使用 `mixed` 本地端口 + 环境变量代理，慎用 `tun` + `auto_route` 以免锁死 SSH。
- [ ] 确认远程 `.srs` 规则集的 `download_detour` 指向可用代理出站，避免初次拉取卡死。
- [ ] 养成升级大版本前先看 Release Notes 废弃字段提示的习惯，并在设备里备好第二条备用订阅或备用客户端以备不时之需。

掌握了 sing-box 这套全平台开源方案后，你可以回到 [机场使用教程](/tutorials/) 或 [客户端中心](/clients/)，对比其他图形客户端以搭建最适合自己的多设备组合。
