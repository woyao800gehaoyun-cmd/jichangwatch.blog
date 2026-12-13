/**
 * Bing / IndexNow URL 推送脚本
 * 用法（PowerShell）：
 *   $env:INDEXNOW_KEY="你的密钥"
 *   node scripts/seo/submit-indexnow.mjs
 */
import fs from 'node:fs';
import path from 'node:path';

const HOST = 'jichangwatch.blog';
const KEY = process.env.INDEXNOW_KEY;

if (!KEY) {
  console.error('错误：请先通过环境变量 INDEXNOW_KEY 设置密钥（不要将密钥硬编码提交至公开仓库）。');
  process.exit(1);
}

const sitemapPath = path.resolve('dist/sitemap-0.xml');
if (!fs.existsSync(sitemapPath)) {
  console.error('错误：未找到 dist/sitemap-0.xml，请先运行 npm run build。');
  process.exit(1);
}

const xml = fs.readFileSync(sitemapPath, 'utf8');
const urlList = [...xml.matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => m[1]);

const payload = {
  host: HOST,
  key: KEY,
  keyLocation: `https://${HOST}/${KEY}.txt`,
  urlList,
};

const res = await fetch('https://api.indexnow.org/indexnow', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json; charset=utf-8' },
  body: JSON.stringify(payload),
});

console.log(`IndexNow 推送完成：HTTP ${res.status}，提交 URL 数量：${urlList.length}`);
if (!res.ok) {
  console.error(await res.text());
  process.exit(1);
}
