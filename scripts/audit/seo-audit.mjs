import fs from 'node:fs';
import path from 'node:path';

const DIST_DIR = path.resolve('dist');
const SITE_URL = 'https://jichangwatch.blog';

function walkHtml(dir) {
  const out = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      if (entry.name === 'pagefind' || entry.name === '_astro') continue;
      out.push(...walkHtml(full));
    } else if (entry.name.endsWith('.html')) {
      out.push(full);
    }
  }
  return out;
}

const htmlFiles = walkHtml(DIST_DIR);
const titles = new Map();
const descriptions = new Map();
const errors = [];
let jsonLdCount = 0;

for (const file of htmlFiles) {
  const rel = path.relative(DIST_DIR, file).replace(/\\/g, '/');
  const html = fs.readFileSync(file, 'utf8');
  const isNoindexAllowed = rel === 'search/index.html' || rel === '404.html' || rel === '404/index.html';

  const titleMatch = html.match(/<title>([^<]+)<\/title>/i);
  const descMatch = html.match(/<meta\s+name="description"\s+content="([^"]*)"/i);
  const canonicalMatch = html.match(/<link\s+rel="canonical"\s+href="([^"]*)"/i);
  const robotsMatch = html.match(/<meta\s+name="robots"\s+content="([^"]*)"/i);
  const h1Matches = [...html.matchAll(/<h1\b[^>]*>([\s\S]*?)<\/h1>/gi)];
  const ldMatches = [...html.matchAll(/<script\s+type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/gi)];

  if (!titleMatch || !titleMatch[1].trim()) {
    errors.push(`[${rel}] 缺少 <title>`);
  } else {
    const t = titleMatch[1].trim();
    if (titles.has(t)) errors.push(`[${rel}] 重复 <title>: "${t}" (与 ${titles.get(t)} 重复)`);
    else titles.set(t, rel);
  }

  if (!descMatch || !descMatch[1].trim()) {
    errors.push(`[${rel}] 缺少 meta description`);
  } else {
    const d = descMatch[1].trim();
    if (descriptions.has(d)) errors.push(`[${rel}] 重复 meta description (与 ${descriptions.get(d)} 重复)`);
    else descriptions.set(d, rel);
  }

  if (!canonicalMatch || !canonicalMatch[1].startsWith(SITE_URL)) {
    errors.push(`[${rel}] Canonical 缺失或未指向 ${SITE_URL}`);
  }

  if (!robotsMatch) {
    errors.push(`[${rel}] 缺少 robots meta`);
  } else if (!isNoindexAllowed && robotsMatch[1].includes('noindex')) {
    errors.push(`[${rel}] 正常页面残留 noindex`);
  }

  if (h1Matches.length !== 1) {
    errors.push(`[${rel}] H1 数量应为 1，实际为 ${h1Matches.length}`);
  }

  for (const m of ldMatches) {
    try {
      JSON.parse(m[1]);
      jsonLdCount++;
    } catch (e) {
      errors.push(`[${rel}] JSON-LD 解析失败: ${e.message}`);
    }
  }
}

// Check sitemap, robots, rss, pagefind
for (const required of ['index.html', 'robots.txt', 'sitemap-index.xml', 'sitemap-0.xml', 'rss.xml', 'pagefind/pagefind.js']) {
  if (!fs.existsSync(path.join(DIST_DIR, required))) {
    errors.push(`缺少关键构建产物: dist/${required}`);
  }
}

console.log(`SEO 审计完成：扫描 ${htmlFiles.length} 个 HTML 页面，校验 ${jsonLdCount} 段 JSON-LD。`);
if (errors.length > 0) {
  console.error(`发现 ${errors.length} 个问题：`);
  for (const e of errors) console.error('  -', e);
  process.exit(1);
}
console.log('全部 SEO / Meta / Canonical / H1 / JSON-LD / Sitemap / Pagefind 检查通过！');
