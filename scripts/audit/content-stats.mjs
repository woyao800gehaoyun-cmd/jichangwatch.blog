import fs from 'node:fs';
import path from 'node:path';

const ARTICLES_DIR = path.resolve('src/content/articles');
const files = fs.readdirSync(ARTICLES_DIR).filter((f) => f.endsWith('.md')).sort();

let totalZh = 0;
let pillarCount = 0;
const stats = [];

for (const file of files) {
  const raw = fs.readFileSync(path.join(ARTICLES_DIR, file), 'utf8');
  const body = raw.replace(/^---[\s\S]*?---/, '');
  const isPillar = /isPillar:\s*true/.test(raw);
  if (isPillar) pillarCount++;
  const zh = (body.match(/[\u4e00-\u9fa5]/g) || []).length;
  totalZh += zh;
  stats.push({ file, zh, isPillar });
}

stats.sort((a, b) => b.zh - a.zh);
console.log(`内容统计：共 ${files.length} 篇文章（支柱文章 ${pillarCount} 篇），正文累计中文字符 ${totalZh.toLocaleString('zh-CN')} 字，篇均 ${Math.round(totalZh / Math.max(1, files.length))} 字。`);
console.log('字数前 10 篇：');
for (const s of stats.slice(0, 10)) {
  console.log(`  - ${s.file}: ${s.zh} 字${s.isPillar ? ' [支柱]' : ''}`);
}
console.log('字数最少 5 篇：');
for (const s of stats.slice(-5)) {
  console.log(`  - ${s.file}: ${s.zh} 字${s.isPillar ? ' [支柱]' : ''}`);
}
