# 机场观察（jichangwatch.blog）

> 2026机场推荐｜机场观察 — 看懂机场，选对线路。

基于 **Astro + TypeScript + Pagefind + Cloudflare Pages** 构建的中文机场观察、线路技术分析、代理协议百科与全平台客户端教程博客。

## 常用命令

```bash
npm install          # 安装依赖
npm run dev          # 本地开发预览
npm run check        # Astro / TypeScript 类型检查
npm run build        # 静态构建 + 自动生成 Pagefind 中文搜索索引
npm run preview      # 本地预览 dist 构建产物（含 Pagefind 搜索）
npm run audit:all    # 运行内容字数、SEO/Meta/JSON-LD、内链自动化审计
```

## 动态品牌数据库

- 品牌档案存放目录：`src/data/brands/entries/*.json`
- 模板与接入文档：`src/data/brands/_template.json`、`src/data/brands/README.md`
- 放入新品牌 JSON 后重新构建，即可自动生成品牌详情页 `/brands/<slug>/`，并同步更新首页、排行榜、品牌库筛选、横向对比工具与 Sitemap。

## 部署与搜索引擎索引

- Cloudflare Pages + GitHub 部署说明：`docs/CLOUDFLARE-PAGES-DEPLOY.md`
- Bing Webmaster Tools / IndexNow 与 Google Search Console 接入说明：`docs/BING-GOOGLE-INDEXING.md`
- 关键词映射表：`seo-keyword-map.csv`
