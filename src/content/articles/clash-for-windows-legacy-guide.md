---
title: "Clash for Windows（CFW）停更说明与安全迁移指南：为什么不该再继续用"
seoTitle: "Clash for Windows机场停更说明：安全风险、协议局限与迁移Clash Verge Rev指南"
description: "详解 Clash for Windows（CFW）于 2023 年 11 月停止官方维护的背景、继续从非官方渠道下载的安全风险、对 VLESS/Hysteria2 等新协议的兼容短板，以及零成本迁移至 Clash Verge Rev 或 V2RayN 的完整步骤。"
category: "clients"
cluster: "desktop-mobile-clients"
primaryKeyword: "Clash for Windows机场"
secondaryKeywords:
  - "Clash for Windows停更"
  - "CFW替代客户端"
  - "Clash for Windows迁移"
directAnswer: "Clash for Windows（简称 CFW）已于 2023 年 11 月正式停止官方维护并删除原始发布仓库。继续使用旧版不仅会面临 VLESS Reality、Hysteria2 等新协议无法解析的问题，从第三方站点下载“汉化版/整合版”更存在严重木马窃密风险。原有机场订阅通常无需重买，直接卸载 CFW 并迁移至 Clash Verge Rev 或 V2RayN 即可。"
publishedAt: "2026-12-13"
updatedAt: "2026-12-13"
isPillar: false
featured: false
order: 27
platform: "Windows"
historicalNote: "Clash for Windows（CFW）已于 2023 年 11 月正式停止官方开发与维护，其原始 GitHub 发布仓库已不可用。本文作为历史状态说明与安全迁移指南，不推荐任何用户继续安装或使用非官方二次打包版本，请尽快迁移至 Clash Verge Rev、Mihomo Party 或 V2RayN 等仍在活跃维护的开源客户端。"
faq:
  - question: "我电脑上之前装的 Clash for Windows 还能连上，必须马上换吗？"
    answer: "强烈建议尽快更换。即便当前旧协议节点勉强可用，CFW 的底层 Electron 框架和旧版内核已不再获得任何安全补丁，且一旦机场升级到 VLESS Reality 或 Hysteria2 节点，CFW 就会出现导入报错或节点失踪。提前迁移只需要 5 分钟，就能彻底消除隐患。"
  - question: "网上搜到的“Clash for Windows 最新汉化版”可信吗？"
    answer: "极不可信。CFW 官方早已停止发布更新，不存在任何所谓“2025/2026 官方新版”。第三方下载站、网盘或仿冒域名提供的打包程序是恶意软件重灾区，常被植入剪贴板劫持、信息窃取或远程控制木马，务必远离。"
  - question: "从 CFW 迁移到 Clash Verge Rev 需要重新买机场套餐吗？"
    answer: "不需要。绝大多数机场的 Clash 订阅链接在 Clash Verge Rev、Mihomo Party 中都可以直接导入使用，甚至能解锁原本在 CFW 里无法显示的新协议节点。"
  - question: "卸载 CFW 之前需要注意什么，防止电脑断网？"
    answer: "卸载前务必先打开 CFW，关闭“System Proxy（系统代理）”和“TUN Mode（虚拟网卡）”，如果安装过 Service Mode 服务也要先点击卸载服务，然后再彻底退出并卸载软件。"
  - question: "习惯了 CFW 的 Parsers 预处理配置，新客户端怎么实现类似功能？"
    answer: "Clash Verge Rev 和 Mihomo Party 都提供了更现代的“覆写（Merge / Script）”机制，支持用 YAML 合并或 JavaScript 脚本对机场订阅进行全局或单配置修改，功能与 CFW 的 Parsers 一脉相承且更直观。"
relatedSlugs:
  - "windows-jichang-clients"
  - "clash-verge-tutorial"
  - "clash-meta-tutorial"
  - "v2rayn-tutorial"
references:
  - title: "Clash Verge Rev 官方开源仓库"
    note: "活跃维护的 CFW 主流接任者，基于 Tauri 与 mihomo 内核。"
  - title: "v2rayN 官方开源仓库"
    note: "活跃维护的多内核 Windows 客户端，适合需要通用订阅或 Xray/sing-box 的迁移用户。"
---

如果你这会儿正在搜索引擎里查 **Clash for Windows机场** 教程，大概率会撞见一种非常割裂的画面：一边是几年前留下来的无数老帖子都在口口相传“电脑端装个小猫咪 CFW 就稳了”；另一边则是你点进那些旧帖里的 GitHub 下载链接全是 `404`，或者好不容易从某个网盘翻出来一个安装包，把新买的机场订阅一粘进去，软件直接弹窗报错、节点少了一大半，甚至开个 TUN 模式就把 Windows 11 搞到断网。

别怀疑自己的操作，也别再去翻箱倒柜找什么“最新汉化破解整合版”——真相只有一个：**Clash for Windows（简称 CFW）早在 2023 年 11 月就彻底画上了句号**。

作为当年几乎人手一个的桌面代理启蒙软件，很多老用户对小猫咪确实有感情，甚至因为“现在还能凑合连上”就懒得挪窝。但这几年我帮读者和朋友远程救火，见过太多因为死守 CFW 或者误下钓鱼汉化包而中招的惨剧：有人浏览器保存的密码和 Cookie 被整锅端，有人换了新机场死活导不进 VLESS 节点以为被骗了钱，还有人直接把 CFW 删了没关系统代理，急得以为自家电脑网卡烧了。

这篇文章不会只丢一句冷冰冰的“已停更请换软件”，而是把 CFW 停更的历史背景、继续留在电脑上的四大现实风险、为什么老内核已经跟不上现代机场协议，以及一套**连老手 `Parsers` 脚本都能无损搬家、绝对不会把电脑搞断网的 5 分钟迁移实操手册**，彻彻底底讲明白。

## 一、历史事实：Clash for Windows 到底是怎么退场的？

2023 年 11 月初，整个 Clash 开源生态发生了一次标志性的转折。原版 Clash 核心（Dreamacro 维护）以及在 Windows/macOS 上用户基数最大的图形前端 **Clash for Windows（CFW）** 相继宣布停止开发与维护，原始 GitHub 代码库、Issue 区和 Releases 下载页同步清空下线。

这意味着从 2023 年 11 月那个时间点之后：
- **CFW 的官方版本号永远冻结在了 `0.20.39` 附近**：之后你在全网任何地方看到的“CFW 0.21”“CFW 2025 典藏版”“CFW 2026 官方中文版”，百分之百都是他人私自改版本号或二次打包的产物。
- **内置的旧版 Electron 框架与 Chromium 渲染引擎再无安全补丁**：CFW 本身是一个闭源前端软件（并非像现在的 Clash Verge Rev 那样完全开源透明），官方一撤，没人能为它的主程序修补任何底层漏洞。
- **默认内置的 Clash Premium 内核彻底停止演进**：之后两年多里成为机场主流的 VLESS Reality、Hysteria2、TUIC v5、Shadowsocks 2022、AnyTLS 以及高性能 MRS 二进制规则集，CFW 原生一概不认识。

虽然停更后的头几个月里，技术圈曾流行过“保留 CFW 壳子，手动把里面的 `clash-win64.exe` 替换成开源 mihomo 内核”的续命玩法，但实测下来坑极多：前端字段校验与新内核参数频繁打架、TUN 驱动在 Windows 11 新版本（23H2/24H2）上休眠唤醒频繁假死、而且旧版 Electron 动辄吃掉 300MB–500MB 内存。既然社区已经孵化出了开源、免费、更轻量且持续更新的现代继任者，实在没必要继续给一台停产多年的老车打补丁。

## 二、为什么绝对不建议继续留着或重新下载 CFW？

很多老用户心里会犯嘀咕：“我电脑上三年前装的 CFW 现在明明还能打开 Google，凭什么非要折腾换软件？”下面这四笔现实账，算完你就会明白早换早省心。

### 1. 仿冒下载站与“汉化整合版”是木马窃密重灾区

CFW 原官方页面消失后，留下了巨大的搜索流量真空。如今你在搜索引擎里搜“Clash for Windows 下载”“小猫咪汉化版”，排在前两页的所谓“中文官网”“蓝奏云高速直链”“绿色免安装整合包”，几乎清一色是灰色下载站甚至专门投毒的钓鱼页。

安全研究社区已经多次拆解过这类假 CFW 安装包，里面藏的恶意手段非常阴险：
- **静默监听系统剪贴板**：你平时复制普通文字毫无察觉，但只要哪天你复制了一串加密货币钱包地址、转账账号或 API Key，木马会在毫秒内把它悄悄替换成攻击者的地址。
- **窃取浏览器 Cookie 与本地登录态**：翻墙软件本身就运行在用户高频上网的电脑上，恶意打包者直接读取 Chrome/Edge 的本地数据库，把你的邮箱、社交媒体、云服务甚至 GitHub 会话原封不动打包回传。
- **植入持久化后台服务**：借着 CFW 安装 Service Mode 索要 Windows 管理员权限的时机，顺手把后门注册成系统服务，就算你后来删了小猫咪文件夹，木马依然随开机自动启动。

哪怕你电脑里装的是当年自己从真官方仓库下的“清白老版本”，哪天你重装系统、换新电脑或者发给朋友一份时，只要一不小心从第三方补下，风险立刻拉满。**把闭源停更软件请出主力机，换上代码公开、Release 构建流程可追溯的开源客户端，是最基本的安全底线。**

### 2. 协议断代：明明买了高价机场，节点却少了一大半

2024 年以来，为了应对越来越精细的流量识别和晚高峰跨境拥堵，绝大多数靠谱机场都把主力线路升级到了新一代协议栈。拿停更的 CFW 去拉取现在的机场订阅，你会高频撞见三种极其憋屈的现象：

| 异常表现 | 背后真实原因 | 换成现代客户端后的变化 |
| :--- | :--- | :--- |
| **导入订阅直接弹窗报错 `unsupported proxy type`** | 机场订阅里包含了 `vless`、`hysteria2`、`tuic` 等字段，老版 CFW 内核根本不认识 | Clash Verge Rev / Mihomo Party 毫秒级解析，全部节点一次到位 |
| **订阅能导进去，但节点数量比手机端少了一半** | 机场后端检测到请求头 `User-Agent` 是老版 CFW，怕把你客户端搞崩溃，主动把所有新协议节点过滤隐藏了 | 识别到 `clash.meta` / `mihomo` 后，隐藏的高速 Reality 与 Hysteria2 节点全部浮现 |
| **部分节点能测出延迟，但网页就是打不开** | 新版 Reality 指纹伪装、Shadowsocks 2022 加密套件或新版流控参数被老内核忽略或错误握手 | 原生 uTLS 浏览器指纹与 Vision 流控全支持，连接一气呵成 |

很多人花了钱买机场，用了半年一直抱怨“晚高峰卡得要命、怎么一共才十几个节点”，换完客户端一刷新才惊呼：“原来这家机场还有三十多个满速 VLESS 和 Hysteria2 节点，我用 CFW 压根没看见！”

### 3. Windows 11 新版本下的虚拟网卡与内存顽疾

CFW 基于非常老旧的 Electron 框架开发，就算什么网页都不开，光挂在右下角托盘里也要吃掉好几百兆内存。更让人头疼的是在 Windows 11 23H2 / 24H2 上，老版 CFW 的 TUN 模式（旧版 Wintun 驱动 + 旧服务架构）经常在笔记本合盖休眠再唤醒后彻底假死——图标还是绿色的，但所有网页都打不开，必须先关 TUN 再开 TUN 甚至重启软件才能恢复。

### 4. 历史安全漏洞与恶意配置风险

CFW 在维护期间就曾曝出过利用恶意 YAML 订阅或特定页面触发远程代码执行（RCE）的高危漏洞。当年作者还能在 24 小时内发新版本紧急修复；而在 2023 年 11 月停更之后，任何新发现的 Electron、Node.js 或前端解析漏洞都永远不会再有补丁。你每天导入的外部订阅、访问的网页和本地监听端口，都直接暴露在一个三年多没打过补丁的旧壳子下面。

## 三、CFW 最佳接任者怎么选？三款主流现代客户端横向对比

告别小猫咪后，Windows 上目前有三款持续活跃维护、开源透明的接任者。你完全不需要把它们都装一遍，对照下表按自己的使用习惯对号入座就行：

| 对比维度 | Clash for Windows（已停更） | Clash Verge Rev（首选平滑接任） | Mihomo Party（可视化进阶） | V2RayN（多内核通用常青树） |
| :--- | :--- | :--- | :--- | :--- |
| **开源与维护状态** | 闭源，2023 年 11 月彻底停更 | **完全开源**，更新活跃 | **完全开源**，更新活跃 | **完全开源**，长期高频维护 |
| **底层代理内核** | 旧版 Clash Premium（已冻结） | mihomo（原 Clash Meta） | mihomo（原 Clash Meta） | Xray-core + sing-box 双内核 |
| **前端技术与内存占用** | 旧版 Electron，偏重（300MB+） | Rust + Tauri，**极轻巧省内存** | 现代 Electron，界面与开关极全 | .NET 原生界面，轻量稳定 |
| **原机场 Clash 订阅兼容** | 仅兼容老协议，新协议报错或被过滤 | **100% 直接导入**，解锁全部新协议 | **100% 直接导入**，解锁全部新协议 | 建议改用机场后台的通用 V2Ray 订阅 |
| **替代 CFW `Parsers` 的能力** | 历史 YAML/JS Parsers | **全局/单订阅覆写（Merge / Script）** | 图形化覆写开关 + YAML/JS 覆写 | 可视化高级路由规则集 |
| **Win11 TUN 模式稳定性** | 休眠唤醒易假死，旧驱动冲突多 | 内置服务模式，Win11 极稳 | 内置服务模式，可视化 TUN 调参 | 管理员权限调用 sing-box TUN |

一句话帮你拍板：
- **90% 的 CFW 老用户直接换 Clash Verge Rev 就完事了**：左侧导航逻辑、导入订阅、规则分流、策略组测速、服务模式开 TUN 全都一脉相承，几乎零学习成本，内存还直接省掉一大半。完整图文上手流程可直接看 [Clash Verge 教程](/articles/clash-verge-tutorial)。
- **如果你平时讨厌手写覆写 YAML，喜欢把 DNS、Sniffer、TUN 堆栈全做成按钮点一点**：选同为 mihomo 内核的 **Mihomo Party**，上手同样顺手。
- **如果你的机场偏重通用链接，或者你手里攒了一堆自建 Xray / sing-box 单节点**：直接转投 **V2RayN**，具体配置可以参考 [V2RayN 使用教程](/articles/v2rayn-tutorial)。

## 四、5 分钟无痛迁移实操：严格按顺序走，绝不把电脑搞断网

我见过太多人迁移时出岔子，几乎全都是因为**顺序搞反了**——直接把 CFW 文件夹删了或者卸载了，结果没提前关掉系统代理和后台服务，导致 Windows 卡死在 `127.0.0.1:7890` 彻底断网，连新客户端都下载不了。

请严格按照下面四步操作，全程不到 5 分钟，丝滑无缝衔接：

### 第一步：趁 CFW 还能打开，先把新客户端下载好并备份订阅

**千万别先卸载 CFW！** 趁着现在电脑还能连外网，先做两件事：
1. 打开浏览器访问 **Clash Verge Rev** 官方开源仓库的 Releases 页面，下载对应你电脑架构的安装包（绝大多数 Windows 10/11 选 `Clash.Verge_x.x.x_x64-setup.exe`）保存到桌面，先别急着运行。
2. 切回正在运行的 CFW，点左侧 **Profiles（配置）**，右键你正在用的机场配置卡片，如果能看到订阅 URL 就复制下来粘贴进记事本；更稳妥的做法是直接登录你的机场官网用户中心，复制最新的 **Clash / Mihomo 专用订阅链接**。
3. 如果你以前在 CFW 的 `Settings -> Profiles -> Parsers` 里写过自定义直连域名（比如公司内网域名、NAS 地址或自定义代理规则），把那段文本也完整复制进记事本备用。

### 第二步：安全停用并彻底清理 CFW（防断网的核心！）

这一步的每一项都要按顺序点，一个都别跳：

1. 打开 CFW 左侧 **General（常规）** 页面。
2. 如果 **System Proxy（系统代理）** 开关是亮着的，**先把它关掉**。
3. 如果 **TUN Mode（虚拟网卡）** 开关是亮着的，**把它关掉**。
4. 看一眼 **Service Mode（服务模式）** 旁边的小地球图标——如果它是**绿色**的，说明你在系统里注册了 CFW 的后台服务！千万别直接删软件，点击旁边的 **Manage**，在弹窗里点击 **Uninstall** 把这个老服务彻底卸载掉，等待小地球变回灰色或程序自动重启。
5. 把 **Start with Windows（开机自启）** 关掉。
6. 右键点击 Windows 右下角系统托盘里的蓝色小猫咪图标，选择 **Quit（退出）**，彻底关闭主程序。
7. 打开 Windows“设置 → 应用 → 已安装的应用”，找到 Clash for Windows 执行卸载；如果你当年用的是绿色免安装压缩包，直接把整个文件夹删除即可。

> [!TIP]
> 卸载完 CFW 后，打开浏览器随便刷一下百度或 B 站，确认此时纯本地宽带直连是完全通畅的。万一发现刷不开，立刻按 `Win + I` → **网络和 Internet → 代理**，把“手动设置代理”里的 **使用代理服务器** 关掉，瞬间恢复正常。

### 第三步：安装 Clash Verge Rev 并导入原有订阅

1. 双击第一步下载好的 `Clash.Verge_x.x.x_x64-setup.exe`，安装路径保持纯英文（如 `C:\Program Files\Clash Verge` 或 `D:\Apps\ClashVerge`），一路完成安装并启动。
2. 进入左侧 **订阅（Profiles）**，把刚才备份的机场 Clash/Mihomo 订阅链接粘贴到顶部输入框，点击 **导入（Import）**。
3. 稍等几秒导入成功后，右键这张订阅卡片选 **编辑信息**，给它起个清楚的名字，顺手把“自动更新间隔”填成 `1440`（每 24 小时自动同步最新节点）。
4. 切换到左侧 **代理（Proxies）**，确认顶部停留在 **规则（Rule）** 模式。你会惊喜地发现，很多机场原本隐藏的 VLESS Reality、Hysteria2 或 TUIC 节点现在全部冒出来了。点击测速图标，挑一个绿色低延迟的地区节点。
5. 切换到左侧 **设置（Settings）**：
   - 平时只用浏览器上网：直接打开 **系统代理** 开关即可；
   - 需要命令行、Git、游戏、WSL2 或所有桌面程序走代理：先点击 **服务模式** 右侧盾牌图标安装新服务（弹窗点“是”），等服务激活后打开 **TUN 模式**，并顺手关闭“系统代理”。

### 第四步：检查残留端口与旧习惯清理

迁移完别急着关页面，顺手做完这四项扫尾检查，确保系统里干干净净没有旧版幽灵：
- [ ] **核对任务管理器**：按 `Ctrl + Shift + Esc` 打开任务管理器，确认后台已经找不到任何 `Clash for Windows` 或老版 `clash-win64.exe` 进程。
- [ ] **核对系统服务**：按 `Win + R` 输入 `services.msc` 回车，确认列表里已经没有残留的 `Clash Core Service`（如果有，右键停止并禁用）。
- [ ] **更新终端与工具里的旧端口 `7890`**：这一条坑过无数开发者！以前 CFW 默认的本地混合端口是 **`7890`**，而 Clash Verge Rev 的默认混合端口改成了 **`7897`**。如果你以前在 Git 全局配置、PowerShell 脚本、Python `pip`、VS Code 设置或浏览器的 SwitchyOmega 插件里手写过 `127.0.0.1:7890`，要么把那些地方统一改成 `7897`，要么直接在 Clash Verge Rev 的 **设置 → Clash 设置 → 端口设置** 里把混合端口改回 `7890`（改回 `7890` 最省事，所有老工具一键无缝衔接！）。
- [ ] **测试国内外分流**：同时打开一个国内视频站和一个海外网站，再进 Clash Verge Rev 左侧的 **连接** 面板看一眼，确认国内命中 `DIRECT`、海外走入你选的节点。

### 第五步：把 CFW 藏在系统角落里的“隐形残留”清干净

很多人以为在控制面板里点了“卸载”，或者把绿色版文件夹拖进回收站，小猫咪就算彻底消失了。其实不然——CFW 在多年运行过程中会在 Windows 的隐藏目录、设备管理器和系统缓存里留下不少“老古董”，不仅白占几百兆 C 盘空间，里面甚至还明文存着你曾经用过的旧机场订阅密码，偶尔还会和新客户端的虚拟网卡打架。建议花两分钟把下面四处顺手扫干净：

1. **清理用户配置目录（注意先确认订阅已备份）**：按下 `Win + R`，输入 `%USERPROFILE%\.config` 回车，如果里面能看到 `clash` 文件夹，先确认你已经把里面的自定义节点或旧订阅备份好，随后将其整个删除。顺便再按 `Win + R` 输入 `%APPDATA%`，检查并删掉残留的 `clash_win` 缓存目录（早期 Electron 留下的日志与缓存经常高达 200MB–500MB）。
2. **检查设备管理器里的孤儿虚拟网卡**：如果你早年曾在 CFW 里折腾过老版本的 `TAP Device` 模式，右键点击 Windows 开始按钮 → **设备管理器** → 展开 **网络适配器**。看看里面有没有残留着 `TAP-Windows Adapter V9` 或名字里带 `Clash` 的旧虚拟网卡。如果发现早已不用的老 TAP 网卡（注意别误删你自己正在用的真实物理网卡或新装客户端正在运行的 `Mihomo` 网卡），右键选择 **卸载设备** 即可避免路由表冲突。
3. **核对 Windows 防火墙旧入站规则**：以前开过 CFW“允许局域网连接”的用户，Windows Defender 防火墙里通常会留着放行 `clash-win64.exe` 和 `Clash for Windows.exe` 的历史规则。打开“高级安全 Windows Defender 防火墙 → 入站规则”，把失效的旧条目删掉，能减少系统里无用的暴露端口记录。
4. **忘了机场订阅地址怎么办？从老缓存里抢救节点**：偶尔有老用户卸载前手滑没登机场官网，或者连机场域名都忘了。只要你还没清空上面提到的 `%USERPROFILE%\.config\clash\profiles` 文件夹，用记事本打开里面的 `list.yml`，就能看到每一份历史订阅的原始 `url:` 链接；打开同目录下那一串数字命名的 `.yml` 文件，甚至能把你当年手动添加进去的自建单节点完整拷出来。

## 五、老玩家最关心：把 CFW 的 `Parsers` 与 `Mixin` 迁移到新覆写（Merge / Script）

很多资深小猫咪用户迟迟不肯换客户端，最大原因就是舍不得自己调了多年的 `Parsers` 预处理规则。其实 Clash Verge Rev 里的 **全局扩展覆写配置（Merge）** 和 **全局扩展脚本（Script）** 比当年 CFW 的 Parsers 更强大、报错提示也更清晰。

### 1. CFW 与 Clash Verge Rev 功能入口一对一对照

| 原 CFW 功能入口 | Clash Verge Rev 对应位置 | 迁移使用提醒 |
| :--- | :--- | :--- |
| `Profiles` 订阅列表 | 左侧 **订阅** 面板 | 直接粘贴原 Clash 订阅链接，支持多机场一键切换与流量进度条 |
| `Settings -> Profiles -> Parsers` | 订阅页顶部 **全局扩展覆写配置 / 脚本**（或右键单个订阅） | YAML 合并用 Merge，复杂逻辑用 JavaScript Script，更新订阅绝不丢失 |
| `General -> Port (7890)` | 左侧 **设置 → Clash 设置 → 端口设置** | 默认 `7897`，老用户可一键改回 `7890` 兼容原有开发工具配置 |
| `General -> System Proxy` | 左侧 **设置 → 系统代理** | 轻量接管浏览器，退出软件自动清理注册表 |
| `General -> Service Mode + TUN` | 左侧 **设置 → 服务模式 / TUN 模式** | 同样一键安装高权限服务，完美适配 Win11 现代待机与唤醒 |
| `Connections` 实时连接 | 左侧 **连接** 面板 | 支持按域名、进程名、规则和节点链路实时搜索排错 |
| `Logs` 运行日志 | 左侧 **日志** 面板 | 可按 `info` / `warning` / `error` 分级过滤查看内核状态 |

### 2. 真实代码对比：旧版 Parsers 怎么改写成 Verge Rev 覆写

假设你当年在 CFW 的 `Parsers` 里写了这样一段经典规则，用来让公司内网和 BT 下载直连、强制某个海外站点走代理：

```yaml
# 旧版 CFW Parsers 写法（已过时，不要直接复制进新客户端）
parsers:
  - reg: ^.*$
    yaml:
      prepend-rules:
        - DOMAIN-SUFFIX,oa.company.local,DIRECT
        - PROCESS-NAME,qbittorrent.exe,DIRECT
        - DOMAIN-SUFFIX,openai.com,Proxy
```

搬到 Clash Verge Rev 后，甚至更简单了！你不需要再写外面那层绕口的 `parsers:` 和 `reg: ^.*$` 正则包裹，直接右键“全局扩展覆写配置” → 编辑文件，把核心规则贴进去，顺手加上 mihomo 的现代加速开关就行：

```yaml
# Clash Verge Rev 全局 Merge 覆写写法（简洁且支持新内核特性）
unified-delay: true
tcp-concurrent: true
global-client-fingerprint: chrome

sniffer:
  enable: true
  parse-pure-ip: true
  sniff:
    TLS:
      ports: [443, 8443]
    HTTP:
      ports: [80, 8080-8880]
      override-destination: true

prepend-rules:
  - DOMAIN-SUFFIX,oa.company.local,DIRECT
  - PROCESS-NAME,qbittorrent.exe,DIRECT
  - DOMAIN-SUFFIX,openai.com,节点选择
```

留意最后一行里的策略组名称：一定要核对一下你当前机场订阅里主策略组叫什么名字（有的叫 `节点选择`，有的叫 `Proxy`，有的带 emoji 图标），名字必须一字不差，保存后重载配置即可生效。关于 mihomo 覆写的更多高级写法，可以进一步阅读 [Clash Meta / mihomo 内核教程](/articles/clash-meta-tutorial)。

### 3. 以前在 CFW 里用 `Mixin` 或 JavaScript 脚本怎么搬家？

当年不少深度用户不仅用 `Parsers`，还会在 CFW 的 `General -> Mixin` 里写全局 DNS 或 TUN 覆盖参数，或者写过 JavaScript 预处理脚本来过滤掉“高倍率”“香港冷门”节点。搬到 Clash Verge Rev 之后，对应关系非常清晰：
- **原来的 `Mixin`（对所有订阅生效的全局覆盖）** → 直接放进 Clash Verge Rev 订阅页顶部的 **全局扩展覆写配置（Merge）** 里，去掉最外层的 `mixin:` 缩进层级即可。
- **原来的 JS `Parsers`（通过 `module.exports.parse` 改写对象）** → 放进 Clash Verge Rev 的 **全局扩展脚本（Script）** 里，把入口函数改成标准的 `function main(config) { ... return config; }`。举个大家最常用的实战例子——自动过滤掉所有名字里带“官网”“剩余流量”“到期”或 `3x` 以上高倍率的节点，同时开启并发建连：

```javascript
function main(config) {
  // 1. 开启 mihomo 并发建连与统一延迟
  config["tcp-concurrent"] = true;
  config["unified-delay"] = true;

  // 2. 过滤掉无效提示节点与高倍率节点（按需调整正则）
  const blockRegex = /官网|剩余|到期|套餐|3x|5x/i;
  if (Array.isArray(config.proxies)) {
    const validNames = new Set();
    config.proxies = config.proxies.filter((p) => {
      const keep = !blockRegex.test(p.name);
      if (keep) validNames.add(p.name);
      return keep;
    });

    // 3. 同步清理策略组里被删掉的节点名，防止启动报错
    if (Array.isArray(config["proxy-groups"])) {
      const groupNames = new Set(config["proxy-groups"].map((g) => g.name));
      const builtIn = new Set(["DIRECT", "REJECT", "REJECT-DROP", "PASS"]);
      for (const group of config["proxy-groups"]) {
        if (Array.isArray(group.proxies)) {
          group.proxies = group.proxies.filter(
            (name) => validNames.has(name) || groupNames.has(name) || builtIn.has(name)
          );
        }
      }
    }
  }
  return config;
}
```

写完这段脚本后，不管机场明天怎么增减节点，Clash Verge Rev 都会自动帮你把杂乱的信息条过滤干净，而且绝不会因为策略组引用了已删除节点而弹出红框报错。

### 4. 如果你不想选 Clash Verge Rev，迁去 Mihomo Party 或 V2RayN 要注意什么？

虽然 Clash Verge Rev 是最贴近 CFW 习惯的接任者，但如果你决定借此机会换个口味，下面两条差异提前心里有数能省不少弯路：
- **迁移到 Mihomo Party**：同样直接粘贴原来的 Clash/Mihomo 订阅链接，甚至连覆写语法也和 Verge Rev 高度相通。它最大的特点是把 DNS、Fake-IP 过滤、Sniffer 嗅探、TUN 堆栈和内核版本切换全都做成了直观的图形开关，适合不想碰 YAML 代码、喜欢在界面里点按钮调参的用户。
- **迁移到 V2RayN**：注意 V2RayN 不是 Clash 系前端，**不要把原来的 Clash YAML 订阅链接粘进 V2RayN**！登录机场后台改复制“通用订阅 / V2Ray Base64 订阅”，在 V2RayN 的“订阅分组设置”里导入。另外 V2RayN 默认的本地混合端口是 **`10808`**（HTTP/SOCKS 端口随版本略有差异），原先在 Git、终端或浏览器插件里写死 `7890` 的地方记得同步改掉。

## 六、万一之前不小心装过“第三方汉化版 CFW”，立刻做这 4 项安全自查

如果你看到这里心里咯噔一下——“糟了，我半年前确实是从某个百度排第一的中文下载站下了个 CFW 汉化整合包，还点了管理员权限安装服务”——先别慌，但**今天下班前一定把下面四项排查做一遍**：

1. **立刻全盘查杀并检查开机自启与计划任务**：先按前文第二步彻底卸载这个不明来源的 CFW，然后运行 Windows 安全中心（Windows Defender）的“完全扫描”或脱机扫描。同时按 `Ctrl + Shift + Esc` 打开任务管理器的 **启动应用**，再按 `Win + R` 输入 `taskschd.msc` 打开 **任务计划程序**，排查里面有没有陌生名称、指向临时目录（如 `AppData\Local\Temp`）的异常任务。
2. **去机场后台点一次“重置订阅链接”**：恶意打包软件最常见的顺手牵羊操作之一，就是把你电脑里保存的机场订阅 URL 偷偷传走转卖或白嫖。登录机场官网，在个人中心或安全设置里点击 **重置订阅链接（Reset Subscription）**，让旧链接立刻作废，再把全新的订阅地址导入正规开源的 Clash Verge Rev。
3. **排查浏览器扩展与重要账号密码**：打开 Chrome / Edge 的扩展管理页，删掉任何你不记得自己装过的陌生插件；如果你在这台电脑上登录过重要邮箱、交易所、网银、云服务或代码仓库，建议分批修改主密码并开启两步验证（2FA）。
4. **养成验证官方来源的习惯**：以后下载任何代理客户端，只认项目在 GitHub 上的官方开源仓库 Releases 页面；看到任何宣称“CFW 2026 官方中文高速版”“免订阅一键永久免费翻墙”的下载页，直接关掉标签页，一秒都不要犹豫。

## 七、换完客户端顺手排查机场：如果老订阅依然报错怎么办？

绝大多数情况下，你原有的机场订阅直接导入 Clash Verge Rev 就能立刻复活甚至变快。但也有少数老用户会碰到另一种尴尬：客户端换成了最新的，结果导入老订阅后发现节点几乎全红、或者那家三年前买的老机场早就停止维护新协议，甚至规则还是五年前的老古董。

如果你正好借着迁移客户端的机会，想换一条原生支持 Clash/Mihomo 新协议（VLESS Reality、Hysteria2 等）且长期稳定维护的订阅，可以参考机场观察实测排名前 6 的主流品牌（完整线路评测、协议支持度与晚高峰测速记录可前往 [机场品牌目录](/brands/) 和 [横向对比页](/compare/) 查阅）：

1. **[光年梯](/articles/guangnianti-review/)（榜单第 1）**：综合稳健度与性价比口碑突出，入门首推 **¥89/年（50G/月）** 轻年付方案，Clash/Mihomo 订阅导入即用、策略组分流细致，结账输入优惠码 `GNT80` 可享折扣。
2. **[极连云](/articles/jilianyun-review/)（榜单第 2）**：适合既想要包年主力又想配一条长期防失联备用线的迁移用户，首推 **¥96/年（60G/月）** 与 **不限时 ¥399/600G** 两款主力档位，对 mihomo 新协议适配完善，优惠码 `JLY888`。
3. **[快狸](/articles/kuaili-review/)（榜单第 3）**：低门槛月付尝鲜友好，**¥15 起步** 即可拿到全量 Clash/Mihomo 节点，适合刚迁完 Clash Verge Rev 想先小额实测晚高峰速度的用户，优惠码 `kl888`。
4. **[速界](/articles/sujie-review/)（榜单第 4）**：同样 **¥15 起步**，多地区节点齐全、新协议覆盖面广，适合与主力订阅并排放在 Verge Rev 里做热备，优惠码 `sujie888`。
5. **[边缘节点](/articles/bianyuanjiedian-review/)（榜单第 5）**：面向对月度流量和晚高峰带宽余量有更高要求的人群，**¥25/100G** 起步，迁移到 mihomo 新内核后在流媒体解锁和高速下载场景表现稳健，优惠码 `xk808`。
6. **[可信云](/articles/kexinyun-review/)（榜单第 6）**：流量梯度跨度最大，从 **¥15/60G 起步一路覆盖至 1.2T 超大流量档**，从轻度查资料到重度 4K 影音、开发拉镜像都能精准匹配，优惠码 `kxy80`。

## 八、从 CFW 迁移过程中最常踩的 6 个小坑

最后把帮老用户搬家时最常遇到的六个突发状况汇总成一张排障表，万一迁移完哪里不对劲，三十秒就能自己修好：

| 迁移后遇到的怪现象 | 常见原因 | 快速解决方法 |
| :--- | :--- | :--- |
| **卸载 CFW 后电脑直接上不了网** | 卸载前忘了关 CFW 的系统代理，注册表还留着 `127.0.0.1:7890` | Windows 设置 → 网络和 Internet → 代理 → 关闭“使用代理服务器” |
| **新客户端开 TUN 时提示权限不足或创建失败** | 老 CFW 的 Service Mode 或旧版 Wintun 驱动没卸干净，或者新服务未安装 | 先检查 `services.msc` 停掉旧服务，再在 Clash Verge Rev 里安装新版服务模式 |
| **浏览器能上网，但 Git / Python / SwitchyOmega 全报错** | 这些工具里还写死着老 CFW 的 `7890` 端口，而 Verge Rev 默认是 `7897` | 在 Verge Rev 端口设置里把混合端口改回 `7890`，或去各工具里同步改为 `7897` |
| **导入老订阅后，日志刷屏黄色 `deprecated` 警告** | 机场下发的配置或你搬过来的覆写里还留着老版 Clash 废弃字段 | 只要能正常联网可先忽略，抽空把覆写里过时的 `experimental` 等字段清理掉 |
| **开机后右下角同时冒出两个代理图标** | 老 CFW 没彻底关闭“开机自启”或删文件不彻底，导致两款软件抢端口 | 打开任务管理器 → 启动应用，禁用旧版残留项并彻底清理原 CFW 安装目录 |
| **新客户端里测速延迟看起来和以前 CFW 不一样** | mihomo 默认采用更科学的统一延迟测速，剔除了首包握手偏差，跨软件绝对毫秒数不可直接硬比 | 以实际网页首屏打开速度和视频起播缓冲为准，不要纠结相差十几毫秒的纸面数字 |

## 九、顺带一提：同批停更的“小猫咪家族”全平台替代路线图

2023 年 11 月那场生态洗牌波及的并不只是 Windows 上的 CFW。很多用户电脑上用着 Clash for Windows，手里还攥着一台装了 **ClashX / ClashX Pro** 的 MacBook，或者一台装了原版 **Clash for Android（CFA）** 的安卓手机。既然决定彻底清理老旧停更软件，顺手把名下所有设备一并升级是最省心的做法：

| 已停更的老版客户端 | 所在平台 | 2026 年推荐直接替代方案 | 原订阅迁移难度 |
| :--- | :--- | :--- | :--- |
| **Clash for Windows（CFW）** | Windows | **Clash Verge Rev** / **Mihomo Party** / **V2RayN** | 零门槛，原 Clash 订阅直接导入 |
| **Clash for Windows（macOS 版）** | macOS | **Clash Verge Rev（ARM64/x64）** / **Stash for Mac** | 零门槛，Apple Silicon 原生更省电 |
| **ClashX / ClashX Pro** | macOS | **Clash Verge Rev** / **Mihomo Party** / **Stash for Mac** | 零门槛，原生支持 VLESS 与 Hysteria2 |
| **Clash for Android（原版 CFA）** | Android | **Clash Meta for Android（CMFA）** / **v2rayNG** | 零门槛，界面习惯几乎完全一致 |
| **原版 Clash 命令行核心** | Linux / 软路由 | **原生 mihomo** / **sing-box** | 平滑替换二进制与少量废弃字段 |

尤其要提醒 macOS 和安卓用户两句：
- **Mac 用户别再留着老版 ClashX 或 CFW for Mac**：早期版本在 Apple Silicon（M1/M2/M3/M4）上很多是通过 Rosetta 2 转译运行的，不仅白白耗电、合盖休眠后经常掉线，还完全不支持新协议。换上原生 ARM64 编译的 Clash Verge Rev 或 Stash for Mac 后，后台功耗和唤醒恢复速度都会肉眼可见地变好（详见 [Mac 机场客户端推荐与对比](/articles/mac-jichang-clients)）。
- **安卓用户别把原版 CFA 和新版 CMFA 搞混**：应用图标长得很像，但原版 Clash for Android 早就停止更新，导入新机场订阅经常闪退或看不到新节点。认准 MetaCubeX 维护的 **Clash Meta for Android（CMFA）**，装完后记得把国产手机的电池优化设为“无限制”并锁后台（详见 [Android 机场客户端推荐与保活指南](/articles/android-jichang-clients)）。

## 十、迁移完成后的日常养护：如何安全升级与避免再次踩坑

成功从 CFW 搬家到 Clash Verge Rev 或其他现代开源客户端后，养成下面四个轻量习惯，未来几年你基本不用再为客户端操心：

1. **客户端更新认准软件内置检查或官方 GitHub Releases**：Clash Verge Rev 等开源前端都带版本检查提醒，遇到新版本修复了 Windows 11 兼容性或升级了 mihomo 内核时，直接走官方发布页下载覆盖安装即可。覆写配置和订阅列表存放在独立的用户数据目录里，正常覆盖安装不会把你的订阅洗掉；当然，大版本升级前顺手在设置里点一下“导出本地备份”总归多一层保险。
2. **定期更新 GeoIP / GeoSite 规则库，而不是盲目换软件**：以后要是突然发现某个国内新 App 变慢，或者刚上线不久的海外 AI 工具打不开，先别急着怀疑客户端不行。去设置里点一次更新 GeoData，再去左侧“连接”面板看一眼那条域名到底命中了 `DIRECT` 还是代理组，九成问题三分钟就能自己搞定。
3. **养成“退出前确认模式”的肌肉记忆**：虽然现代客户端在正常退出时会自动清理 Windows 系统代理和虚拟网卡路由，但遇到电脑突然蓝屏或强制断电时，依然偶发注册表代理残留。牢记那条万能急救路径——`Windows 设置 → 网络和 Internet → 代理 → 关闭手动代理`，以后不管谁的电脑断网，你都能十秒钟出手救场。
4. **把“单订阅”升级成“一主一备”**：再稳定的机场也有机房割接、入口维护或域名临时波动的时候。把两家不同线路架构的机场同时导入新客户端的订阅列表里（或者一个包年主力配一个不限时流量包），平时互不干扰，真到赶项目、开跨国会议的关键时刻，点一下备用卡片一秒切过去，比到处找客服发工单靠谱得多。

### 几个老用户高频追问的迁移细节

在帮朋友完成迁移后，经常还会被追问下面三个非常现实的小问题，一并给个干脆利落的答案：

- **“网上说把 CFW 目录里的 `clash-win64.exe` 手动换成新版 `mihomo.exe` 就能继续用，到底行不行？”** 实话实说，技术上确实能强行拉起，但实际体验非常折磨。首先，CFW 停更前的前端代码压根不认识 mihomo 新增的许多配置字段与接口返回格式，经常出现节点延迟刷新异常、连接面板白屏或者修改设置不生效；其次，这套拼凑方案丝毫解决不了旧版闭源 Electron 壳子的高内存占用与安全漏洞问题。同样是花五分钟，与其天天跟报错斗智斗勇，不如干脆换掉整个外壳。
- **“我家里是老电脑，还在跑 Windows 10 精简版甚至 Windows 7，装 Clash Verge Rev 打不开怎么办？”** 如果是 Windows 10 精简版，多半是系统被作者阉割掉了 Edge WebView2 组件，直接去 Clash Verge Rev 官方 Releases 下载文件名里带 `fixed_webview2` 的完整安装包即可秒开。如果真的是非常老旧的 Windows 7（微软早就停止维护，现代 Tauri/Electron 客户端大多不再支持 Win7），退一步选择低版本 .NET 环境的 V2RayN，或者干脆在家里的路由器上刷 OpenWrt 跑透明代理，比在 Win7 宿主机上到处找不明来源的老版 CFW 安全得多。
- **“以前靠 CFW 给局域网里的 Switch、PS5 或苹果电视开代理，换了 Verge Rev 怎么弄？”** 逻辑几乎完全一样：打开 Clash Verge Rev 的 **设置 → Clash 设置**，开启 **允许局域网连接（Allow LAN）**，在 Windows 防火墙弹窗里放行 `verge-mihomo.exe` 通过专用网络。唯一要留意的还是端口号变化——记得去 Switch 或电视的 Wi-Fi 代理设置里，把原来填的 `7890` 改成 Verge Rev 当前监听的 `7897`（或者直接把 Verge Rev 端口改回 `7890`），这样家里所有游戏机和电视盒子连参数都不用动。
- **“换完新客户端后，浏览器还是提示无法访问某些网站，但测速全是绿的？”** 先别急着怪新软件，九成原因是你当年配合 CFW 装过 Chrome/Edge 的代理扩展（比如旧版 SwitchyOmega、ZeroOmega），扩展里还死死指着已经不存在的旧端口或者手动规则。把浏览器扩展里的代理模式切回“系统代理”，或者暂时禁用这些扩展重新刷新网页，问题多半当场消失。另外顺手检查一下浏览器的“安全 DNS（DoH）”是否开启——如果浏览器自己绕过本地分流去连了海外公共 DNS，会导致国内网站变慢甚至分流失效，关掉它让 Clash Verge Rev 统一接管解析，整体速度会干脆很多。

### 迁移验收最终检查清单

在把桌面上的 CFW 安装包彻底扔进回收站并清空之前，最后花 30 秒对照下面这 5 项打个勾：

- [ ] CFW 主程序、旧版 `Service Mode` 后台服务和开机自启项均已彻底停用卸载。
- [ ] Windows 系统代理指向新客户端的正确端口（或已改用新客户端的 TUN 模式并关闭系统代理）。
- [ ] 原有机场订阅成功导入新客户端，且原本被隐藏的 VLESS Reality / Hysteria2 等新协议节点均已正常显示。
- [ ] 常用开发工具（Git、PowerShell、IDE、浏览器扩展）里的旧端口 `7890` 已同步更新或在新客户端中做了兼容映射。
- [ ] 国内网站与局域网设备直连流畅，目标海外服务与 AI 工具稳定连通，连续合盖休眠唤醒两次无假死断流。

## 十一、写在最后

Clash for Windows 陪伴整整一代桌面用户走过了规则代理普及的黄金时期，它曾经足够好用，也确实让人习惯成自然。但在软件安全与网络协议日新月异的今天，一款早在 2023 年 11 月就彻底停止维护、源码闭源、且官网早已消失的老程序，继续留在你的主力工作电脑上只会变成一颗随时可能爆雷的定时炸弹——既挡住了你享用 VLESS Reality、Hysteria2 这些新一代高速协议，又让你在重装或分享时随时面临仿冒木马的风险。

花上五分钟，按本文的防断网步骤体面送走小猫咪，把原有订阅无缝迁进持续活跃维护的 **Clash Verge Rev**、**Mihomo Party** 或 **V2RayN**，你会发现不仅界面更轻盈、内存省了一大半，连以前看不见的新协议高速节点也一下子全部解锁了。如果你想进一步横向比较 Windows 平台所有现代客户端的优缺点，欢迎继续查看 [Windows 机场客户端全对比](/articles/windows-jichang-clients)。
