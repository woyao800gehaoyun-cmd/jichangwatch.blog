import fs from 'node:fs';
import path from 'node:path';

const DIST_DIR = path.resolve('dist');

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

function targetExists(href) {
  const clean = href.split('#')[0].split('?')[0];
  if (!clean || clean === '/') return fs.existsSync(path.join(DIST_DIR, 'index.html'));
  const rel = clean.replace(/^\//, '');
  const exact = path.join(DIST_DIR, rel);
  if (fs.existsSync(exact) && fs.statSync(exact).isFile()) return true;
  const dirIndex = path.join(DIST_DIR, rel, 'index.html');
  if (fs.existsSync(dirIndex)) return true;
  return false;
}

const htmlFiles = walkHtml(DIST_DIR);
const broken = [];
let totalInternal = 0;

for (const file of htmlFiles) {
  const rel = path.relative(DIST_DIR, file).replace(/\\/g, '/');
  const html = fs.readFileSync(file, 'utf8');
  const matches = [...html.matchAll(/href="(\/[^"]*)"/g)];
  for (const m of matches) {
    const href = m[1];
    if (href.startsWith('//') || href.includes('${')) continue;
    totalInternal++;
    if (!targetExists(href)) {
      broken.push({ from: rel, href });
    }
  }
}

console.log(`内链审计完成：检查 ${htmlFiles.length} 个页面中的 ${totalInternal} 条站内链接。`);
if (broken.length > 0) {
  console.error(`发现 ${broken.length} 条失效站内链接：`);
  for (const b of broken.slice(0, 50)) {
    console.error(`  - [${b.from}] -> ${b.href}`);
  }
  process.exit(1);
}
console.log('全部站内链接有效，0 死链！');
