---
title: "Linux机场客户端与代理配置指南：sing-box、mihomo、Clash Verge Rev与systemd实战"
seoTitle: "Linux机场客户端推荐与代理配置（2026）：sing-box、mihomo、Clash Verge Rev与环境变量"
description: "全面讲解 Linux 桌面与无头服务器环境下的主流机场客户端与配置方案，涵盖 Clash Verge Rev（AppImage/deb）、mihomo 与 sing-box 内核部署、systemd 后台守护服务以及 Shell 环境变量与 TUN 配置。"
category: "clients"
cluster: "desktop-mobile-clients"
primaryKeyword: "Linux机场客户端"
secondaryKeywords:
  - "Linux机场"
  - "Linux代理客户端"
  - "Linux代理配置"
directAnswer: "在 Linux 上配置机场代理需区分桌面与服务器场景：Ubuntu、Debian、Arch、Fedora 等图形桌面用户首选 Clash Verge Rev（提供 .deb/.rpm/AppImage 安装包，支持系统代理与 TUN 模式）；无头服务器、WSL2、软路由或极简终端用户首选原生 mihomo 或 sing-box 二进制，通过 systemd 托管为后台常驻服务，并按需配合 TUN 虚拟网卡或 Shell 环境变量（http_proxy/https_proxy）使用。"
publishedAt: "2026-12-13"
updatedAt: "2026-12-13"
isPillar: false
featured: false
order: 32
platform: "Linux"
faq:
  - question: "Linux 桌面版用 AppImage 还是 .deb / .rpm 安装包更好？"
    answer: "在 Ubuntu/Debian 上优先选择 .deb，在 Fedora/RHEL 系上优先选择 .rpm，这样可以直接集成系统菜单、便于包管理器升级，且与系统服务（TUN Service Mode）配合更顺畅；AppImage 适合临时体验、跨发行版便携运行或无 root 安装权限的场景。"
  - question: "在 Linux 无头服务器上跑 mihomo 或 sing-box，怎么切换节点和看日志？"
    answer: "在配置文件中开启 external-controller（mihomo）或 Clash API（sing-box），然后通过 SSH 端口转发将控制端口映射到本地电脑浏览器，即可使用 Metacubexd、Yacd 等开源 Web 面板直观测速和切换节点，无需在服务器上装图形桌面。"
  - question: "为什么在 Linux 终端里设置了 http_proxy，执行 sudo apt update 却不走代理？"
    answer: "因为 sudo 默认会重置当前用户的环境变量，不会把普通终端里的 http_proxy 传递给 apt。解决方法是在执行时加参数 sudo -E，或者直接为 apt 单独配置代理，更省心的方案是直接开启客户端的 TUN 模式在网络层统一接管。"
  - question: "Linux 开启 TUN 模式需要哪些系统前置条件？"
    answer: "需要内核启用 /dev/net/tun 设备支持（绝大多数主流发行版默认已内置），并赋予代理进程 CAP_NET_ADMIN 与 CAP_NET_BIND_SERVICE 权限（或以 root / systemd 服务运行）。在无特权的普通容器中若未映射 /dev/net/tun，则无法启用 TUN。"
  - question: "WSL2 里的 Linux 怎么复用 Windows 宿主机上的代理？"
    answer: "在较新版本的 Windows 11 上，推荐直接在 .wslconfig 中开启 mirrored（镜像网络）模式，WSL2 会直接共享宿主机的代理或 TUN 网卡；若仍使用旧版 NAT 模式，则可在 Windows 客户端开启“允许局域网连接”，并在 WSL2 中将代理指向宿主机网卡 IP。"
relatedSlugs:
  - "windows-jichang-clients"
  - "clash-verge-tutorial"
  - "clash-meta-tutorial"
  - "mac-jichang-clients"
  - "android-jichang-clients"
references:
  - title: "Clash Verge Rev 官方开源仓库"
    note: "提供 Linux 平台 .deb、.rpm 与 AppImage 格式的开源桌面客户端。"
  - title: "MetaCubeX / mihomo 官方开源仓库"
    note: "提供 Linux amd64/arm64 静态二进制内核，适合 systemd 服务化部署。"
  - title: "SagerNet / sing-box 官方文档"
    note: "涵盖 Linux 安装包、systemd 服务配置与原生 TUN 模式说明。"
---

如果你在 Ubuntu、Debian、Fedora、Arch Linux 桌面工作站上写代码，或者手里管着几台纯命令行的无头 Linux 开发机、家庭 NAS 和树莓派，很快就会发现一个扎心的事实：**把 Windows 那一套“点点鼠标开系统代理”的习惯照搬到 Linux 上，十有八九会处处碰壁**。

举几个每个 Linux 老手都撞过的南墙：在 GNOME 桌面开了系统代理，浏览器正常了，但终端敲 `sudo apt update` 照样卡死；在终端里辛辛苦苦 `export http_proxy`，结果 `docker pull` 压根不理你；在 Hyprland 或 i3 平铺窗口管理器里装了图形客户端，系统代理开关根本不起作用；好不容易在无头服务器上把 `mihomo` 跑起来了，一开 TUN 又跟 Ubuntu 自带的 `systemd-resolved` 抢 53 端口把整台机子 DNS 搞挂了。

这篇 **Linux机场客户端** 与 **Linux代理配置** 实战指南不讲空话，直接按“**图形桌面 GUI 路线**”和“**无头内核 + systemd 守护路线**”两条清晰主线拆解，涵盖 Clash Verge Rev、原生 mihomo 与 sing-box 的生产级部署、带自动校验的订阅更新脚本、终端与 Docker/Git/apt 环境变量大全，以及 `systemd-resolved`、SELinux 和 Windows 11 WSL2 镜像网络的深度避坑方案。

## 一、Linux 主流代理客户端与内核方案全景对比

在 Linux 生态里，工具越少、层级越干净，系统就越稳。下表把目前最主流的四套开源方案放在一起拉通对比：

| 方案名称 | 软件形态 | 最佳适用场景 | 安装方式 | TUN 支持 | 节点管理方式 |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Clash Verge Rev** | 桌面 GUI（Tauri + mihomo） | Ubuntu / Debian / Arch / Fedora / Mint 等图形桌面 | `.deb` / `.rpm` / `AppImage` / AUR | 支持（内置 Service Mode） | 图形界面一键导入测速 |
| **Mihomo Party** | 桌面 GUI（Electron + mihomo） | 喜欢全图形化内核开关的 Linux 桌面用户 | `.deb` / `.rpm` / `AppImage` / AUR | 支持（内置 Service Mode） | 图形界面可视化调参 |
| **原生 `mihomo`** | 无头 CLI 二进制核心 | 远程开发机、家庭服务器、软路由、Docker 宿主机、树莓派 | 官方静态二进制 + `systemd` | 原生支持（需 `CAP_NET_ADMIN` 或 root） | SSH 隧道 + Metacubexd / Zashboard Web 面板 |
| **原生 `sing-box`** | 无头 CLI 二进制核心 | 高性能服务器、现代路由、追求极致低内存与 `.srs` 规则 | 官方软件源包 / 静态二进制 + `systemd` | 原生支持，性能与并发极强 | Clash API Web 面板 + JSON 配置 |

一句话选型决策：
- **你是 Linux 图形桌面日常用户**（每天用浏览器、VS Code、终端写代码）→ 直接装 **Clash Verge Rev**，省心程度和 Windows/macOS 完全一致；
- **你是无头服务器、SSH 远程开发机、树莓派或纯终端极客** → 别为了代理去装图形桌面，直接上静态编译的 **`mihomo`** 或 **`sing-box`** 交给 **`systemd`** 托管，常驻内存只有几十兆，跑一整年稳如磐石。

## 二、图形桌面党首选：Clash Verge Rev 安装与桌面环境避坑

### 1. `.deb`、`.rpm`、`AppImage` 和 AUR 怎么选最顺手？

前往 Clash Verge Rev 官方 GitHub Releases 页面时，先敲一句 `uname -m` 确认架构：`x86_64` 对应 `amd64` 安装包，`aarch64`（树莓派或 ARM 工作站）对应 `arm64`。随后按发行版对号入座：

- **Ubuntu / Debian / Pop!_OS / Linux Mint**：**首选 `.deb` 安装包**。下载后直接用 `sudo apt install ./clash-verge_*.deb` 安装，会自动补齐系统依赖、生成桌面应用图标，而且安装 Service Mode 服务模式最顺畅。
- **Fedora / openSUSE / RHEL 系**：**首选 `.rpm` 安装包**，执行 `sudo dnf install ./clash-verge-*.rpm` 即可。
- **Arch Linux / Manjaro / EndeavourOS**：直接通过 AUR 助手（如 `yay -S clash-verge-rev-bin`）安装，后续跟着系统一起滚动升级无比舒爽。
- **`AppImage` 便携版**：适合跨发行版临时体验或者没有管理员权限的受限账号。下载后先执行 `chmod +x Clash.Verge_*.AppImage` 赋予可执行权限再运行。**Ubuntu 22.04 / 24.04 避坑提醒**：新版 Ubuntu 默认移除了旧版 FUSE2 库，直接双击 AppImage 会没反应或报错 `dlopen(): error loading libfuse.so.2`，终端执行 `sudo apt install libfuse2t64`（22.04 为 `libfuse2`）即可秒解。

### 2. 桌面环境差异：GNOME/KDE vs Wayland/平铺窗口管理器

导入 Clash/Mihomo 订阅、切换 **规则（Rule）** 模式并测速选节点的操作与 Windows 版完全一样（详细步骤可参考 [Clash Verge 教程](/articles/clash-verge-tutorial)），但在 Linux 桌面开启接管时有两个专属注意点：

1. **GNOME / KDE Plasma 桌面**：点击“系统代理”开关后，Clash Verge Rev 会自动写入桌面环境的代理偏好，Chrome、Firefox、Edge 立即生效；但终端里的命令行工具依然不会自动走系统代理。
2. **Hyprland / Sway / i3 / bspwm 等平铺窗口管理器**：这些极简桌面环境压根没有统一的“系统代理”总线，点亮系统代理开关往往对大多数软件无效。最痛快的解法是在 Clash Verge Rev 的 **设置** 里输入一次 `sudo` 密码安装 **服务模式（Service Mode）**，直接打开 **TUN 模式**，把所有浏览器、终端、IDE 和包管理器的流量统一在 Linux 内核网络层接管分流。
3. **Wayland 下托盘图标不显示**：如果用 GNOME Wayland 发现右上角找不到 Clash Verge Rev 的托盘小图标，安装一个 `AppIndicator and KStatusNotifierItem Support` 扩展即可正常常驻托盘。

## 三、无头服务器与极客首选：原生 `mihomo` / `sing-box` + `systemd` 生产级实战

在没有显示器的远程开发机、家庭 Ubuntu Server、PVE 虚拟机或树莓派上，把原生 `mihomo` 或 `sing-box` 做成标准的 `systemd` 守护服务，是最干净、最稳定也最容易自动运维的方案。

### 1. 部署原生 `mihomo` 并由 `systemd` 托管

先规范好目录，方便以后维护和备份：
- 二进制程序放在 `/usr/local/bin/mihomo`
- 配置文件与 Geo 数据库统一放在 `/etc/mihomo/`

```bash
# 1. 创建配置目录并赋予可执行权限（假设已从官方 Releases 下载对应架构二进制并解压）
sudo mkdir -p /etc/mihomo
sudo mv mihomo-linux-amd64 /usr/local/bin/mihomo
sudo chmod +x /usr/local/bin/mihomo

# 2. 用 curl 拉取机场 Clash/Mihomo 订阅（注意附带 clash.meta UA 防止被过滤新协议）
sudo curl -fsSL -A "clash.meta" "你的机场Clash订阅链接" -o /etc/mihomo/config.yaml

# 3. 强烈建议启动前先跑一次语法与配置预检！
sudo /usr/local/bin/mihomo -t -d /etc/mihomo
```

看到 `configuration file /etc/mihomo/config.yaml test is successful` 后，创建 systemd 服务文件 `/etc/systemd/system/mihomo.service`：

```ini
[Unit]
Description=mihomo Proxy Daemon
After=network-online.target nss-lookup.target
Wants=network-online.target

[Service]
Type=simple
ExecStart=/usr/local/bin/mihomo -d /etc/mihomo
ExecReload=/bin/kill -HUP $MAINPID
Restart=on-failure
RestartSec=5s
LimitNOFILE=1048576

[Install]
WantedBy=multi-user.target
```

启用并启动服务，顺手看一眼运行日志确认没有红色报错：

```bash
sudo systemctl daemon-reload
sudo systemctl enable --now mihomo
sudo systemctl status mihomo
sudo journalctl -u mihomo -n 30 --no-pager
```

### 2. 无头服务器如何安全切换节点？SSH 隧道 + Web 面板

服务器没有浏览器，怎么测速、换节点、看实时分流连接？在 `/etc/mihomo/config.yaml` 里确保写上这两行：

```yaml
external-controller: 127.0.0.1:9090
secret: "请换成一串32位随机高强度密码"
```

**牢记一条安全红线**：千万不要图省事把监听地址写成 `0.0.0.0:9090` 暴露在公网上！正确做法是只监听本机回环 `127.0.0.1:9090`。需要切节点时，在你自己本地电脑的终端敲一条 SSH 端口转发命令：

```bash
ssh -N -L 9090:127.0.0.1:9090 你的用户名@服务器IP
```

接着打开本地电脑浏览器，访问开源纯前端 Web 面板（如 Metacubexd 或 Zashboard），后端地址填 `http://127.0.0.1:9090` 和你的 `secret` 密码，就能像用桌面软件一样直观测速、切节点、看实时流量图表，而且全程走 SSH 加密隧道，公网零暴露！

### 3. 编写“防断连”的自动订阅更新脚本（搭配 `cron` 或 `systemd timer`）

机场节点每隔几周可能会更换中转入口 IP。在无头服务器上最怕直接用 `curl ... -o /etc/mihomo/config.yaml` 覆盖——万一某天半夜网络抖动下载回来一个 0 字节空文件或者 HTML 错误页，一重启服务整台机器就失联了。

生产环境务必采用**“下载到临时文件 → `mihomo -t` 校验合法性 → 原子替换 → 重载服务”**的四步安全脚本（保存为 `/usr/local/bin/update-mihomo.sh`）：

```bash
#!/usr/bin/env bash
set -euo pipefail

SUB_URL="你的机场Clash订阅链接"
TMP_FILE="/tmp/mihomo-config.new.yaml"
TARGET_FILE="/etc/mihomo/config.yaml"

# 下载到临时文件
curl -fsSL --retry 3 --connect-timeout 15 -A "clash.meta" "$SUB_URL" -o "$TMP_FILE"

# 用 mihomo 自带校验模式检查语法与节点是否合法
/usr/local/bin/mihomo -t -f "$TMP_FILE"

# 校验通过后先备份旧配置，再原子覆盖并重载
cp "$TARGET_FILE" "${TARGET_FILE}.bak" 2>/dev/null || true
mv "$TMP_FILE" "$TARGET_FILE"
systemctl reload-or-restart mihomo
echo "[$(date)] mihomo subscription updated successfully."
```

给脚本加上可执行权限后，放进 `crontab -e` 设成每天凌晨 4 点跑一次（`0 4 * * * /usr/local/bin/update-mihomo.sh >> /var/log/mihomo-update.log 2>&1`），全年无人值守稳如老狗。

### 4. 部署原生 `sing-box` 的精简流程

如果你偏好全平台统一的 JSON 配置、或者要在低配 ARM 服务器和软路由上压榨极致性能，**sing-box** 在 Linux 上的官方打包体验甚至比 mihomo 更标准化：
- 官方维护了 Debian/Ubuntu（APT）、Fedora/RHEL（DNF）与 Arch Linux 的正规软件源，装完自动自带 `/usr/lib/systemd/system/sing-box.service` 和 `/etc/sing-box/config.json`；
- 每次改完配置，先执行 `sudo sing-box check -c /etc/sing-box/config.json` 校验 JSON 与 `.srs` 二进制规则集完整性，确认无误再 `sudo systemctl reload sing-box`；
- 同样支持在 `experimental.clash_api` 中开启 `127.0.0.1:9090` 控制接口，无缝对接 Metacubexd / Zashboard 面板管理。

## 四、Linux 环境选哪家机场订阅最省心？6 大实测品牌参考

在 Linux 上（无论是桌面 Clash Verge Rev 还是服务器 `systemd` 跑 `mihomo`），最看重两点：**订阅格式标准不乱报错、晚高峰拉 Docker 镜像/GitHub 仓库/AI API 不丢包**。下面按机场观察实测排名前 6 的顺序整理参考品牌（各家完整晚高峰吞吐、协议支持度与线路细节可查阅 [机场品牌目录](/brands/) 与 [综合横向对比](/compare/)）：

1. **[光年梯](/articles/guangnianti-review/)（榜单第 1）**：综合稳健度与性价比均衡，入门首推 **¥89/年（50G/月）** 轻年付套餐，Clash/Mihomo 订阅格式极其规范，直接 `curl` 拉进 `/etc/mihomo/config.yaml` 零报错通过校验，下单使用优惠码 `GNT80` 可享折扣。
2. **[极连云](/articles/jilianyun-review/)（榜单第 2）**：特别适合给远程开发机或家庭服务器配一条长期不断档的后台线路，主打 **¥96/年（60G/月）** 与 **不限时 ¥399/600G** 两种灵活计费方案，优惠码 `JLY888`。
3. **[快狸](/articles/kuaili-review/)（榜单第 3）**：低门槛月付尝鲜友好，**¥15 起步** 即可拿到全量多格式节点，适合刚搭好 Linux 代理环境想先小额跑通 `git`/`docker`/`apt` 实测的新手，优惠码 `kl888`。
4. **[速界](/articles/sujie-review/)（榜单第 4）**：同样 **¥15 起步**，节点地区覆盖全且对 VLESS Reality / Hysteria2 等新协议支持积极，在运营商限速环境下切换备用协议选择余地大，优惠码 `sujie888`。
5. **[边缘节点](/articles/bianyuanjiedian-review/)（榜单第 5）**：面向需要较高月度流量与稳定晚高峰吞吐的开发者，**¥25/100G** 起步，拉取大型依赖包、同步模型权重与代码仓库体验扎实，优惠码 `xk808`。
6. **[可信云](/articles/kexinyun-review/)（榜单第 6）**：套餐档位跨度最全，从 **¥15/60G 起步一路覆盖至 1.2T 超大流量档**，重度容器构建、数据集拉取或团队研发测试环境都能精准匹配，优惠码 `kxy80`。

## 五、Shell 环境变量与开发工具链代理大全

在很多生产服务器或开发机上，出于安全审计或避免动系统路由表考虑，大家并不想开全局 TUN，而是只让 `mihomo`/`sing-box` 监听本地混合端口（例如 `127.0.0.1:7897` 或 `7890`），按需通过环境变量走代理。把下面这套工具链配置收好，能解决 Linux 命令行 99% 的连不上问题。

### 1. 在 `~/.bashrc` 或 `~/.zshrc` 中写优雅的快捷开关

**千万不要把 `export http_proxy=...` 永久写死在 `~/.bashrc` 里！** 哪天代理服务停了，你连本机的 `curl localhost:3000` 和国内镜像源都会全线报错。正确姿势是定义两个按需启停的函数：

```bash
# 按实际客户端或 mihomo 监听端口修改（Clash Verge Rev 默认 7897，原生 mihomo 常见 7890）
proxy_on() {
  local port="${1:-7897}"
  export http_proxy="http://127.0.0.1:${port}"
  export https_proxy="http://127.0.0.1:${port}"
  export all_proxy="socks5h://127.0.0.1:${port}"
  export HTTP_PROXY="$http_proxy"
  export HTTPS_PROXY="$https_proxy"
  export ALL_PROXY="$all_proxy"
  export no_proxy="localhost,127.0.0.1,::1,.local,10.0.0.0/8,172.16.0.0/12,192.168.0.0/16"
  export NO_PROXY="$no_proxy"
  echo "Proxy enabled on 127.0.0.1:${port}"
}

proxy_off() {
  unset http_proxy https_proxy all_proxy HTTP_PROXY HTTPS_PROXY ALL_PROXY no_proxy NO_PROXY
  echo "Proxy disabled"
}
```

这里面藏着三条血泪经验：
- **大小写环境变量同时导出**：有的 Linux 工具只认小写 `https_proxy`，有的（比如部分 Go/Python/Rust 程序）只认大写 `HTTPS_PROXY`，全写上永不漏网；
- **`all_proxy` 用 `socks5h://` 而不是 `socks5://`**：多出的 `h` 代表把 DNS 域名解析也一并交给代理端完成，避免本地 DNS 污染导致 `curl` 直接报错；
- **`no_proxy` 务必写全本机和私有网段**：否则你本地启动的数据库、微服务 API 接口互相调用全会被塞进代理端口报错。

### 2. 五大高频 Linux 开发工具的专属代理姿势

1. **`sudo` 命令丢失代理变量**：敲完 `proxy_on` 后执行 `sudo apt update` 依然超时？因为 `sudo` 出于安全默认会清空当前用户的环境变量。临时继承只需加上 `-E` 参数：**`sudo -E apt update`**。如果想让 `apt` 永久走本地代理，可以新建 `/etc/apt/apt.conf.d/99proxy`，写入 `Acquire::http::Proxy "http://127.0.0.1:7897/";` 和 `Acquire::https::Proxy "http://127.0.0.1:7897/";`（不用时删掉该文件即可）。
2. **Git（HTTPS 与 SSH 22 端口分别处理）**：HTTPS 方式克隆仓库会自动读取 `https_proxy`；但如果你习惯用 `git@github.com:...` 走 SSH，环境变量对 SSH 毫无作用！编辑 `~/.ssh/config`，加上下面几行，Git SSH 立刻丝滑走本地 SOCKS5 代理（需先安装 `openbsd-netcat` 或 `socat`）：

```sshconfig
Host github.com
  Hostname ssh.github.com
  Port 443
  User git
  ProxyCommand nc -X 5 -x 127.0.0.1:7897 %h %p
```

3. **Docker Daemon 拉取镜像（最容易踩坑！）**：`docker pull` 真正干活的是后台独立运行的 `dockerd` 系统服务，它**完全不读取你当前终端里的 `http_proxy`**！想让 Docker 走代理，必须给 `docker.service` 配置 systemd drop-in 环境变量：

```bash
sudo mkdir -p /etc/systemd/system/docker.service.d
sudo tee /etc/systemd/system/docker.service.d/http-proxy.conf >/dev/null <<'EOF'
[Service]
Environment="HTTP_PROXY=http://127.0.0.1:7897"
Environment="HTTPS_PROXY=http://127.0.0.1:7897"
Environment="NO_PROXY=localhost,127.0.0.1,10.0.0.0/8,172.16.0.0/12,192.168.0.0/16"
EOF
sudo systemctl daemon-reload
sudo systemctl restart docker
```

4. **容器内部构建（`docker build`）走代理**：注意上面的配置只管 `docker pull`，不管容器构建时的 `RUN apt-get` 或 `RUN pip install`。需要在宿主机开 TUN，或在构建时加上 `--network=host --build-arg http_proxy=http://127.0.0.1:7897 --build-arg https_proxy=http://127.0.0.1:7897`。
5. **两秒验活命令**：敲完 `proxy_on` 后，用 `curl -I -m 5 https://www.google.com` 看是否秒回 `HTTP/2 200`，或者用 `curl -s https://ipinfo.io` 确认当前出口 IP 已经变成你选定的海外节点地区。

## 六、Linux 专属硬核踩坑点：DNS 端口冲突、SELinux 与 WSL2 镜像网络

在 Linux 上折腾 TUN 模式和后台服务时，下面四个系统级坑位几乎每个运维和开发者都会碰上至少一次：

### 1. Ubuntu / Fedora 的 `systemd-resolved` 霸占 53 端口，开启 TUN 后全网无法解析域名

现代 Ubuntu、Fedora 和 Debian 桌面默认跑着 `systemd-resolved` 服务，死死占着 `127.0.0.53:53` 端口。如果你在原生 `mihomo` 配置里把 `dns.listen` 强行写成 `0.0.0.0:53`，内核启动时会直接报错 `bind: address already in use`；或者即使起来了，本地 DNS 查询依然在系统解析器和代理之间打架。

最干净、不破坏系统原有网络架构的解法：**不要去暴力卸载 `systemd-resolved`**，而是让 mihomo 的内置 DNS 监听一个高位非冲突端口（例如 `dns.listen: 127.0.0.1:1053`），同时在 `tun` 配置里保持 `auto-route: true` 与 `dns-hijack: ["any:53", "tcp://any:53"]`。这样一来，系统发出的所有 53 端口 DNS 请求都会在 TUN 虚拟网卡层被透明劫持并转交给 mihomo 统一分流，和 `systemd-resolved` 井水不犯河水。

### 2. 开启 TUN 的系统前置条件：`/dev/net/tun` 与权限

执行 `ls -l /dev/net/tun`，主流 Linux 发行版默认都会显示这个字符设备。如果你是以普通用户身份通过 systemd 运行 `mihomo`/`sing-box` 并启用 TUN，必须在 `.service` 文件的 `[Service]` 段赋予网络管理能力：`AmbientCapabilities=CAP_NET_ADMIN CAP_NET_BIND_SERVICE`。如果是把 `mihomo` 跑在 Docker 容器里想开 TUN，则必须在启动容器时显式加上 `--cap-add=NET_ADMIN --device=/dev/net/tun` 映射虚拟网卡设备，否则内核无法创建 TUN 接口。

### 3. Fedora / RHEL / Rocky Linux 上的 SELinux 拦路虎

在默认开启 **SELinux（Enforcing 模式）** 的 Fedora、CentOS Stream 或 Rocky Linux 上，把手动下载的 `mihomo` 二进制放进 `/usr/local/bin/mihomo` 后，运行 `systemctl start mihomo` 可能会莫名其妙报 `Permission denied (203/EXEC)`，明明文件权限已经是 `755` 了！原因就是 SELinux 安全上下文标签不对。执行一句 `sudo restorecon -v /usr/local/bin/mihomo` 恢复标准可执行上下文标签（或检查 `ausearch -m avc` 日志），服务立刻就能正常拉起。

### 4. Windows 11 + WSL2 的终极联动：别再折腾宿主机动态 IP

如果你是在 Windows 11 的 **WSL2（Ubuntu/Debian 子系统）** 里做开发，完全没必要在 WSL2 里面重复装一遍 `mihomo` 买双份折腾。只要打开 Windows 用户目录（`C:\Users\你的用户名\.wslconfig`），写入下面四行现代配置：

```ini
[wsl2]
networkingMode=mirrored
dnsTunneling=true
autoProxy=true
```

然后在 Windows PowerShell 执行 `wsl --shutdown` 重启一次 WSL2。开启 **`mirrored`（镜像网络模式）** 与 **`autoProxy=true`** 后，WSL2 会直接共享 Windows 宿主机上的网卡与代理设置——不管是 Clash Verge Rev 的系统代理还是 TUN 模式，你在 WSL2 终端里直接敲 `apt`、`git`、`curl` 全部自动走通，再也不用每次重启电脑去 `/etc/resolv.conf` 里扒宿主机 IP 和改 Windows 防火墙规则了。

## 七、Linux 代理高频故障速查表与部署自检清单

遇到任何 Linux 终端超时、服务起不来或 DNS 异常，直接对照下表快速排雷：

| 常见故障现象 | 高频根因分析 | 第一时间解决动作 |
| :--- | :--- | :--- |
| **`AppImage` 双击没反应或报缺少 `libfuse.so.2`** | Ubuntu 22.04/24.04 默认移除了 FUSE2 库 | 优先换装 `.deb` 包，或执行 `sudo apt install libfuse2t64`（22.04 为 `libfuse2`） |
| **终端配了 `http_proxy`，但 `sudo apt` 依然超时** | `sudo` 默认重置清空普通用户的环境变量 | 改用 `sudo -E apt update`，或配置 `/etc/apt/apt.conf.d/99proxy`，或开 TUN |
| **浏览器和 `curl` 正常，但 `docker pull` 卡死** | Docker 后台守护进程不读取当前 Shell 环境变量 | 配置 `/etc/systemd/system/docker.service.d/http-proxy.conf` 并重启 Docker |
| **systemd 启动 `mihomo` 报 `203/EXEC` 权限拒绝** | 文件未加 `+x` 权限，或 Fedora/RHEL 上 SELinux 拦截 | 执行 `chmod +x /usr/local/bin/mihomo`，Fedora/RHEL 再执行 `sudo restorecon -v /usr/local/bin/mihomo` |
| **开启 TUN 后所有网站报 `Could not resolve host`** | `dns.listen` 强占 53 端口与 `systemd-resolved` 冲突 | 将内核 DNS 端口改为 `1053`，配合 TUN `dns-hijack: ["any:53"]` 透明接管 |
| **修改配置文件重启服务后，代理直接挂掉** | 手写 YAML 缩进错误、用了 Tab 键或下载到残缺订阅 | 重启前务必先跑 `mihomo -t -d /etc/mihomo` 或 `sing-box check -c` 预检 |
| **本机前端调后端 `localhost:8080` 莫名报 `502`** | 设置了 `http_proxy` 却漏写 `no_proxy` 排除回环地址 | 在 `no_proxy` 与 `NO_PROXY` 中补全 `localhost,127.0.0.1,::1` 及局域网私有段 |

### Linux 代理上线前 6 项最终自检清单

- [ ] **架构严丝合缝**：PC/常规云服务器选 `amd64`（`x86_64`），树莓派与 ARM 云主机选 `arm64`（`aarch64`）。
- [ ] **控制面板绝不裸奔**：`external-controller` / Clash API 只监听 `127.0.0.1` 并设强密码 `secret`，远程管理一律走 SSH 端口转发。
- [ ] **更新订阅必带校验**：无头服务器定时更新订阅脚本已加入 `mihomo -t` 或 `sing-box check` 前置验证，杜绝残缺配置冲垮服务。
- [ ] **环境变量干净克制**：不在 `~/.bashrc` 永久写死全局代理，使用 `proxy_on`/`proxy_off` 快捷函数并配齐 `no_proxy`。
- [ ] **日志排错入口熟记于心**：遇到异常第一时间跑 `journalctl -u mihomo -f` 或 `journalctl -u sing-box -f` 看实时输出。
- [ ] **留好备用线路**：在桌面端多订阅卡片或服务器脚本中保存一家备用机场链接，关键编译或发布上线时绝不掉链子。

---

## 八、Linux 进阶实战：透明代理（TProxy / nftables）、软路由与多用户隔离

等你在普通桌面或单台开发机上把 Clash Verge Rev、mihomo 和 Shell 环境变量玩顺之后，十有八九会冒出下一个念头：“我家里有一台吃灰的 N100 小主机或者树莓派，能不能直接装个 Debian/Ubuntu，把它做成全家共享的透明代理网关，让电视、Switch、Apple TV、公司发的不让装软件的办公本一连 Wi-Fi 就自动分流？”

这件事在 Linux 上完全能干，而且跑起来比很多臃肿的商业路由器稳得多，但前提是你得把 **TUN 模式** 和 **TProxy（透明代理）** 这两条技术路线的脾气摸透，别一上来照着三年前过时的 `iptables` 脚本瞎粘贴，把整台机器的 SSH 都给锁死了。

### 1. 家庭旁路由到底选 TUN 还是 TProxy？

先给一句大实话：**对于 90% 的普通家用 Debian/Ubuntu 小主机旁路由，直接用 mihomo 或 sing-box 自带的 TUN 模式配合 `auto-route: true`，省心程度完胜手写 TProxy 规则。**

过去大家推崇 TProxy，是因为早期内核的 TUN 虚拟网卡走用户态拷贝，在千兆宽带下 CPU 占用偏高。但到了 2026 年，mihomo 和 sing-box 的 `gvisor` / `system` 网络栈优化已经非常成熟，一块 N100 甚至几年前的树莓派 4B 跑 TUN 模式拉满 300–500Mbps 都绰绰有余，而且不需要你手动维护几十条 `nftables` 标记规则、不用担心局域网回环、也不用操心重启后防火墙规则丢失。

什么时候才真正需要上 **TProxy + nftables**？主要是两种场景：
1. 你用的是算力极其有限的低配 ARM 嵌入式板子（比如老款百元路由器或早期单核 ARM），千兆环境下必须榨干内核零拷贝转发的每一丝性能；
2. 你的机器上同时跑着复杂的 Docker 自定义网桥、WireGuard 异地组网和 KVM 虚拟机，你不希望代理内核自动接管系统主路由表，而是想用 `nftables` 精确控制“只有来自 `192.168.10.0/24` 这个特定 VLAN 的流量才打上 `fwmark` 扔给 mihomo”。

无论选哪一种，只要你把 Linux 主机当网关用，第一件事必须是打开内核的 IP 转发开关，否则局域网其他设备把网关指向这台 Linux 后，数据包根本出不去：

```bash
# 临时生效并写入持久化配置
sudo tee /etc/sysctl.d/99-ip-forward.conf >/dev/null <<'EOF'
net.ipv4.ip_forward = 1
net.ipv6.conf.all.forwarding = 1
EOF
sudo sysctl --system
```

同时检查你的防火墙（Ubuntu 常见的 `ufw` 或 RHEL/Fedora 常见的 `firewalld`），如果默认拦截了 FORWARD 链流量，记得放行局域网网段到虚拟网卡接口的转发，否则你会看到极其诡异的现象：旁路由自己 `curl google.com` 秒通，手机把网关改成旁路由后却连国内百度都打不开。

### 2. 开发机与多用户服务器的权限隔离思路

在实验室 GPU 服务器或公司内部共享 Linux 构建机上，往往有好几个同事共用一台机器。千万不要以 `root` 身份在共享服务器上开全局 TUN——你一开全局 TUN，隔壁同事跑的国内内网数据库同步或者大文件传输可能全被卷进你的机场流量池，一晚上就把你一个月的 100G 流量干穿了。

多人共享 Linux 服务器的正确玩法非常简单：**单用户非特权进程 + 专属高位端口**。
- 你在自己家目录 `~/.local/bin/mihomo` 放一份二进制文件，配置文件放在 `~/.config/mihomo/config.yaml`；
- 把本地监听端口改成冷门高位端口（比如 `mixed-port: 17891`），并且一定写 `bind-address: 127.0.0.1`，必要时再给 HTTP/SOCKS5 入站加上 `authentication: ["myuser:StrongPass123"]` 本地账密认证；
- 使用用户级守护进程 `systemctl --user enable --now mihomo`（配合 `loginctl enable-linger $USER` 让退出 SSH 后进程依然保活），既不需要找运维要 `sudo` 权限，又完全不影响同机其他同事的网络栈；
- 自己要拉 HuggingFace 模型、GitHub 依赖或者调用海外 API 时，敲一句 `proxy_on 17891`，干完活敲 `proxy_off`，干净利落，互不打扰。

### 3. 给 Python、Node.js、Go、Rust、Java 生态配齐代理的细节坑

哪怕你已经敲了 `proxy_on`，不同编程语言的包管理器在 Linux 下依然各有各的小脾气，顺手把这五家最容易卡壳的坑记下来，以后能少熬半宿：

| 开发生态 | 常见卡死命令 | 踩坑原因与精准解法 |
| :--- | :--- | :--- |
| **Python (`pip` / `uv` / `conda`)** | `pip install` 报 `Missing dependencies for SOCKS support` | 因为你同时导出了 `all_proxy=socks5h://...`，而老版 `pip` 未装 `PySocks` 库。**解法**：临时 `unset all_proxy ALL_PROXY` 只保留 `http_proxy/https_proxy`，或安装 `pip install pysocks`；现代用户强烈建议换 `uv`，原生支持代理且速度极快。 |
| **Node.js (`npm` / `pnpm` / `yarn`)** | `npm install` 或 `node fetch()` 无视终端代理 | Node.js 原生 `undici`/`fetch` 默认不读 `https_proxy`。**解法**：npm 可用 `npm config set proxy http://127.0.0.1:7897`；跑 Node 脚本调海外 API 时，可在较新 Node 版本加 `--use-env-proxy` 或直接开系统 TUN。 |
| **Go (`go get` / `go mod tidy`)** | 依赖拉取超时或卡在 `sum.golang.org` | Go 工具链尊重 `HTTPS_PROXY`，但如果你同时配了国内 `GOPROXY=https://goproxy.cn,direct`，遇到私有或刚发布模块时仍可能回源失败；确保 `HTTPS_PROXY` 大写生效即可。 |
| **Rust (`cargo build`)** | `Updating crates.io index` 纹丝不动 | Cargo 底层用 `libcurl` / `git`，同时读取 `HTTPS_PROXY`；若使用 SSH 拉取私有 crate，需在 `~/.cargo/config.toml` 开启 `[net] git-fetch-with-cli = true` 复用你的 `~/.ssh/config` 代理配置。 |
| **Java (`Maven` / `Gradle`)** | JVM 进程完全无视 Shell 的 `http_proxy` | JVM 从来不认 POSIX 环境变量！必须通过 `-Dhttp.proxyHost=127.0.0.1 -Dhttp.proxyPort=7897 -Dhttps.proxyHost=127.0.0.1 -Dhttps.proxyPort=7897` 传入，或在 `~/.gradle/gradle.properties` 中写明，最省事的仍是直接开 TUN。 |

---

## 九、Linux 服务器与桌面长期运维：日志监控、流量防偷跑与备份方案

很多人在 Linux 上搭完代理之后就撒手不管了，直到某天收到机场邮件提醒“本月流量已用尽”，登上去一看才发现后台某个自动更新任务、或者 Docker 容器里的镜像拉取死循环，在半夜悄悄走了几百 GB 的海外高倍率节点。

想把 Linux 代理真正当成长期可靠的生产力基础设施来用，建议顺手立好三条运维规矩：

1. **限制 `journald` 日志体积，别让调试日志撑爆系统盘**：
   如果平时为了排障把 mihomo 或 sing-box 的 `log-level` 开成了 `debug`，高并发下载时一天就能写出几个 GB 的日志。排障结束务必改回 `warning` 或 `error`，并在 `/etc/systemd/journald.conf` 中设置 `SystemMaxUse=200M`，防止小容量 VPS 或树莓派 SD 卡被日志写满导致系统只读。
2. **用 `direct` 规则兜底国内镜像与大文件源**：
   Linux 开发者经常下载几十 GB 的 Docker 镜像、系统 ISO 或模型权重。哪怕你买了大流量套餐，也没必要让原本走国内直连就能跑满千兆的源站白白绕道海外节点。在你的自定义覆写规则最前面，把国内高校镜像站（如 `mirrors.tuna.tsinghua.edu.cn`、`mirrors.ustc.edu.cn`）、国内云厂商镜像仓库和公司内网域名全部显式指向 `DIRECT`，既省流量又提速。
3. **建立“主力 + 备用”双订阅防失联机制**：
   如果你经常在远程 Linux 服务器上做编译、部署或 AI 研发，一条主力线路偶尔维护或换入口是很正常的。比较稳妥的做法是把排名靠前、月付或年付门槛低的品牌搭配起来用：比如平时主力用 **[光年梯](/articles/guangnianti-review/)**（排名第 1，打折前基础 ¥18/月 120G 或首推限时年付小包 ¥89/年·每月 50G，优惠码 `GNT80`），同时在服务器 `/etc/mihomo/backup.yaml` 里备一份 **[极连云](/articles/jilianyun-review/)**（排名第 2，六家中唯一提供 ¥399/600G 不限时流量包的品牌，也有首推 ¥96/年·每月 60G 年付，优惠码 `JLY888`）。主力一旦异常，执行一条软链接切换命令重启服务，30 秒内工作流照常跑，完全不耽误上线进度。至于不同预算和月度流量跨度（例如 ¥15 起步的 [快狸](/articles/kuaili-review/) / [速界](/articles/sujie-review/)、极简 ¥25/100G 的 [边缘节点](/articles/bianyuanjiedian-review/)，以及最高给到 1.2T/月大流量上限的 [可信云](/articles/kexinyun-review/)），直接去 [机场品牌库](/brands/) 和 [多品牌横向对比页](/compare/) 拉一张表核对清楚再下单，永远比盲听群友一句“稳”靠谱得多。

---

## 十、桌面发行版差异实录：Ubuntu、Arch、Fedora、Debian 与 NixOS 踩坑备忘

同样是 Linux，不同发行版的包管理、桌面环境（Wayland vs X11）和网络管理器（NetworkManager vs systemd-networkd）脾气差别很大。很多新手照着 Ubuntu 教程在 Arch 或 Fedora 上敲命令，结果第一步就卡住。把五大主流发行版最容易撞墙的细节整理成一份实操备忘，以后换系统直接对号入座：

### 1. Ubuntu 22.04 / 24.04 LTS（GNOME 桌面 + Wayland）

- **系统代理开关位置**：GNOME 桌面在“设置 → 网络 → 网络代理”里接管 `gsettings` 系统代理。Clash Verge Rev 开启“系统代理”后会自动写入 GNOME 环境变量，Chrome、Firefox（需把代理设为“使用系统代理设置”）和大部分 Electron 应用都能直接生效；
- **Wayland 下的托盘图标消失问题**：Ubuntu 24.04 默认 GNOME 桌面有时候看不到右上角客户端托盘图标，装一个官方仓库自带的 `gnome-shell-extension-appindicator` 插件并注销重登即可恢复；
- **Snap 版软件与终端隔离**：Ubuntu 默认用 Snap 装的 Firefox 或某些 GUI 工具在沙盒里有时读不到本地环境变量，遇到 Snap 版浏览器不走系统代理，直接开启 Clash Verge Rev 的 **TUN 模式**（服务模式）是最省事的一键解法，不用跟 Snap 沙盒较劲。

### 2. Arch Linux / Manjaro / EndeavourOS（滚动发行版）

- **最舒服的安装姿势**：Arch 生态几乎不需要手动去 GitHub 下压缩包，AUR 里长期有社区维护的 `clash-verge-rev-bin`、`mihomo-bin`、`sing-box-bin`，一行 `yay -S clash-verge-rev-bin` 搞定依赖、桌面快捷方式与更新；
- **rolling update 后的内核联动**：Arch 滚动升级极快，偶尔遇到 `sing-box` 大版本自动升级把旧订阅里的废弃字段踢出局，建议在 `/etc/pacman.conf` 遇到大版本破坏性变更前先看一眼 Release Notes，或者同时在机器里留着 `mihomo` 作备用核心，几秒钟就能无缝切换；
- **无桌面极简窗口管理器（Hyprland / Sway / i3）**：用 Wayland 平铺管理器时，很多人干脆不装图形前端，直接 `systemctl --user enable --now mihomo`，在 Waybar 状态栏加一个小脚本按钮显示当前出口节点，既省内存又极客。

### 3. Fedora Workstation / Silverblue（强安全与 SELinux 环境）

- **原生 `.rpm` 包优先**：Clash Verge Rev 每次发版都会提供 `.rpm` 安装包，用 `sudo dnf install ./Clash.Verge_*.rpm` 安装会自动处理依赖与 SELinux 上下文，比手动解压二进制少踩一半坑；
- **防火墙 `firewalld` 放行局域网共享**：如果你把 Fedora 笔记本的代理共享给同 Wi-Fi 下的手机或 Switch（开了 `allow-lan: true`），别忘了 `sudo firewall-cmd --add-port=7897/tcp --add-port=7897/udp --permanent && sudo firewall-cmd --reload`，否则局域网其他设备连 7897 端口一律被 `firewalld` 静默丢弃。

### 4. Debian 12 (Bookworm) / 服务器与树莓派首选

- Debian 稳如磐石，但自带软件源里的版本偏旧。部署原生 `mihomo` 或 `sing-box` 时，建议直接用官方提供的二进制包或官方 APT 源，不要去装第三方过时仓库里的老版本；
- 树莓派（Raspberry Pi OS 64-bit）和国产 ARM 盒子（如香橙派、玩客云刷 Armbian）务必用 `uname -m` 确认架构是 `aarch64`（对应 `linux-arm64`）还是 `armv7l`（对应 `linux-armv7`），装错架构会直接报 `Exec format error`。另外树莓派如果插着 TF 卡跑 7×24 小时旁路由，一定记得把 `mihomo` 日志级别调到 `error` 并限制 `journald` 写入量，保护 TF 卡寿命。

### 5. 国内高校/企业局域网 Linux 机器的“双层代理”救急法

不少读者在实验室集群或公司研发内网 Linux 机器上，连出去访问国内网站本身就必须先经过单位的 HTTP 代理（比如 `http://10.10.1.5:8080`），这种环境下你直接跑机场节点会发现根本连不上机场中转入口。
这时候可以在 `mihomo` 的配置里利用 **`dialer-proxy`** 链式代理能力：先定义一个指向单位内网代理的 `type: http` 出站，再把机场节点的 `dialer-proxy` 指过去，就能让机场加密流量合法地穿过单位内网出口再奔向海外节点。前提当然是先确认符合单位的合规安全管理规定，不要触碰生产网络红线。

### 6. Linux 终端与浏览器协同排错的 4 条实用习惯

很多从 Windows 或 macOS 刚切到 Linux 桌面的开发者，一开始最不适应的是“为什么浏览器能打开 GitHub，终端里却报错；或者终端通了，Electron 写的 VS Code 和 Cursor 里的扩展市场却死活加载不出来”。把下面四条日常习惯养成，基本可以彻底告别 Linux 代理玄学：

- **统一本地端口记忆**：不管是桌面端的 Clash Verge Rev 还是后台跑的原生 `mihomo` / `sing-box`，尽量把全机所有工具的混合代理端口固定在同一个数字（比如统一用 `7897`），这样你在 `~/.zshrc`、`~/.ssh/config`、`docker.service` 和 IDE 设置里永远只需要记一个端口号，换客户端也不用全盘改配置；
- **Electron 类桌面软件（VS Code / Cursor / Discord / Telegram）优先靠 TUN 接管**：很多 Electron 应用在 Linux 下对环境变量的读取行为极不一致，与其在启动参数里一个个手动加 `--proxy-server="http://127.0.0.1:7897"`，不如直接把桌面客户端的 TUN 虚拟网卡模式常开，所有图形软件、浏览器与命令行工具一次性透明接管，再也不用在各个软件设置里翻代理选项；
- **善用 `ss -tulpn` 查端口，别靠猜**：每次感觉代理没生效，第一反应先在终端敲一句 `ss -tulpn | grep 7897`，只要看到 `LISTEN` 和对应的进程名（`verge-mihomo` 或 `sing-box`），就能立刻确认底层内核活着；如果输出为空，说明客户端压根没把监听端口拉起来，直接去翻 `journalctl` 或软件日志即可；
- **给多台 Linux 主机用同一套 Git 私有仓库同步自定义覆写规则**：如果你同时维护家里的 Ubuntu 台式机、实验室的 Debian 工作站和一台吃灰的树莓派，把自己的自定义分流覆写文件（不含真实机场订阅 Token！）放进一个私有仓库，每次新增一条国内直连域名或公司内网网段，一拉取全设备同步，维护成本直接归零。
- **公网云服务器（VPS）上切记不要乱放开 `allow-lan: true`**：很多新手在腾讯云、阿里云或海外 VPS 上装了 `mihomo` 帮自己拉 GitHub 镜像，顺手把配置里的 `allow-lan` 改成了 `true`，结果忘了防火墙里 7890/7897 端口对着公网 `0.0.0.0` 全开，不到半天就被全网扫描器扫出来当成免费开放代理狂刷几百 GB 流量！在任何带公网 IP 的 Linux 服务器上，务必同时守住两条底线：配置文件里 `allow-lan: false`、`bind-address: 127.0.0.1`，并且在云厂商安全组和本机 `ufw` / `firewalld` 里严禁放行本地代理端口和 9090 控制端口。
- **遇到高并发编译或批量下载突然变慢，先查文件描述符上限（`ulimit -n`）**：Linux 终端跑大型前端依赖安装、多线程爬虫或者同时拉几十个容器层时，代理核心瞬间会打开成千上万条并发连接；如果 `systemd` 服务里没配 `LimitNOFILE=65536`（默认往往只有 1024），你会看到日志里狂刷 `too many open files` 并伴随间歇性丢包。在 `/etc/systemd/system/mihomo.service` 的 `[Service]` 段补上一行 `LimitNOFILE=65536` 再重载服务，高并发稳定性立刻上一个台阶。
- **排查国内宽带 IPv6 导致的“半通不通”**：现在国内家庭宽带和高校校园网普遍默认下发原生 IPv6 地址，而部分机场节点或老旧配置模板只处理了 IPv4 出口，导致 Linux 访问同时带 AAAA 记录的海外网站（如 GitHub、Google 或 Cloudflare 站点）时，系统优先尝试直连 IPv6 却卡在超时等待十几秒才回退 IPv4。如果你发现每次打开网页都要先白等十秒才突然秒开，检查 `mihomo` 配置里的 `ipv6: false` 与 `dns.ipv6: false` 是否关闭，或者在 `sing-box` 路由里明确配置 `strategy: prefer_ipv4`，页面首字节响应通常会立刻干脆利落很多。

---

## 十一、写给 Linux 用户的最后几句大实话

在 Linux 世界里，代理工具从来不是什么“装完就玄学看运气”的黑盒。桌面端你想要开箱即用、和 Windows/macOS 保持完全一致的手感，直接上 **Clash Verge Rev**（`.deb` / `.rpm` 原生包优先于 AppImage）；服务器端、树莓派、软路由或低配开发机，老老实实拥抱原生 **`mihomo`** 或 **`sing-box`**，配合 `systemd` 托管、带合法性校验的定时订阅脚本、SSH 隧道管理的 Web 面板，以及干净克制的 `proxy_on/proxy_off` Shell 函数，整套体系轻到几乎感觉不到存在，却能在你需要拉代码、拉镜像、查文档的每一秒稳稳顶住。

如果你想继续深挖 mihomo 的 DNS FakeIP、Sniffer 域名嗅探和 MRS 二进制规则集优化，建议接着看 [Clash Meta / mihomo 内核使用教程](/articles/clash-meta-tutorial/)；如果更倾向全平台统一的 JSON 配置体系，直接转去阅读 [sing-box 客户端使用教程](/articles/sing-box-client-tutorial/)。
