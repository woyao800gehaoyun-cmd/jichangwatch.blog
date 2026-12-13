# GitHub + Cloudflare Pages 部署配置说明

## 1. 构建参数（Cloudflare Pages 控制台）

| 配置项 | 推荐值 |
| --- | --- |
| 框架预设 | `Astro` |
| 构建命令（Build command） | `npm run build` |
| 构建输出目录（Build output directory） | `dist` |
| 根目录（Root directory） | `/` |
| 生产分支（Production branch） | `main` |
| Node.js 版本环境变量 | `NODE_VERSION = 22`（或 `20` 以上） |

> 说明：`npm run build` 会先执行 `astro build` 生成静态页面与 Sitemap，随后自动执行 `npx pagefind --site dist` 生成中文全站搜索索引。

## 2. GitHub 仓库初始化与推送（由站点管理员在拥有权限的终端执行）

```powershell
git init
git branch -M main
git add .
git commit -m "feat: initial release of jichangwatch.blog v1.0"
git remote add origin https://github.com/<你的用户名>/<你的仓库名>.git
git push -u origin main
```

## 3. 正式域名绑定（jichangwatch.blog）

1. 在 Cloudflare Pages 项目中进入 **Custom domains（自定义域）**。
2. 添加 `jichangwatch.blog`（以及可选的 `www.jichangwatch.blog` 301 重定向至根域 `https://jichangwatch.blog/`）。
3. 确认 SSL/TLS 模式为 **Full (strict)**，并开启 Always Use HTTPS。
4. 如需自动推送 Bing IndexNow，可在 Cloudflare 域名的 **Caching → Configuration** 中开启 **Crawler Hints**。
