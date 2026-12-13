# Bing（Microsoft Edge 生态）与 Google 索引配置指南

正式域名：`https://jichangwatch.blog/`

## 1. 已在站点内就绪的索引基础设施

- `robots.txt`：`https://jichangwatch.blog/robots.txt`（允许全部正常内容页抓取，屏蔽 `/search/` 与 `/pagefind/`）
- Sitemap 索引：`https://jichangwatch.blog/sitemap-index.xml` 与 `https://jichangwatch.blog/sitemap-0.xml`
- RSS 订阅源：`https://jichangwatch.blog/rss.xml`
- 规范链接（Canonical）：全站自动指向 `https://jichangwatch.blog/.../`
- 元标签策略：正常内容页为 `index, follow`；站内搜索页 `/search/` 与 `/404/` 为 `noindex, follow`
- 结构化数据（JSON-LD）：`Organization`、`WebSite`、`BreadcrumbList`、`Article`、`FAQPage`、`HowTo`、`ItemList`

## 2. Bing Webmaster Tools 与 IndexNow 接入步骤

1. 登录 [Bing Webmaster Tools](https://www.bing.com/webmasters)，添加站点 `https://jichangwatch.blog/` 并通过 DNS TXT 记录或 HTML meta 标签完成所有权验证。
2. 在左侧 **Sitemaps** 提交：`https://jichangwatch.blog/sitemap-index.xml`。
3. **配置 IndexNow（请勿将真实 Key 提交到公开日志或明文泄露给无关方）**：
   - 生成一个 32 位十六进制随机字符串作为你的 IndexNow Key（例如通过 `node -e "console.log(require('crypto').randomBytes(16).toString('hex'))"`）。
   - 在 `public/<你的KEY>.txt` 创建文本文件，文件内容仅包含该 `<你的KEY>` 本身，随站点一并部署到 `https://jichangwatch.blog/<你的KEY>.txt`。
   - 部署成功后，通过环境变量运行项目内置脚本提交更新 URL：
     ```powershell
     $env:INDEXNOW_KEY="你的KEY"
     node scripts/seo/submit-indexnow.mjs
     ```
   - 如使用 Cloudflare，也可直接在 Cloudflare 控制台开启 **Crawler Hints（自动 IndexNow 推送）**。

## 3. Google Search Console 接入步骤

1. 登录 [Google Search Console](https://search.google.com/search-console)，添加域属性 `jichangwatch.blog` 并完成 DNS TXT 验证。
2. 在 **站点地图** 页面提交 `sitemap-index.xml`。
3. 使用 **网址检查** 工具抽检首页与核心支柱文章（如 `/articles/2026-jichang-tuijian-guide/`）的移动端渲染与结构化数据解析状态。
