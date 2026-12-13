import fs from 'node:fs';
import path from 'node:path';

const EXPECTED = [
  { name: '光年梯', rank: 1, url: 'https://gnt001.gntvipaff.cc/#/?code=3Nq3FpHu', code: 'GNT80', domain: 'gntvipaff.cc' },
  { name: '极连云', rank: 2, url: 'https://haozevpn02.jlyvipaff.com/#/?code=6aTAi9bW', code: 'JLY888', domain: 'jlyvipaff.com' },
  { name: '快狸', rank: 3, url: 'https://aolaiyun01.kuailiaff.com/#/?code=AFR8PsiY', code: 'kl888', domain: 'kuailiaff.com' },
  { name: '速界', rank: 4, url: 'https://pygllc.speedworldaff.cc/#/?code=7s0EsI7w', code: 'sujie888', domain: 'speedworldaff.cc' },
  { name: '边缘节点', rank: 5, url: 'https://wep.edgenovaaff.com/#/?code=4wmwcLDL', code: 'xk808', domain: 'edgenovaaff.com' },
  { name: '可信云', rank: 6, url: 'https://everett7623.kosingaff.com//#/?code=4PQnpXx6', code: 'kxy80', domain: 'kosingaff.com' },
];

function walk(dir, out = []) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, e.name);
    if (e.isDirectory()) walk(full, out);
    else out.push(full);
  }
  return out;
}

const files = walk('src').filter((f) => !f.endsWith('_template.json') && !f.endsWith('README.md'));
const urlRegex = /https?:\/\/[^\s)"'`<>]+/g;

const badAffUrls = [];
const affCounts = Object.fromEntries(EXPECTED.map((e) => [e.name, 0]));
const promoCounts = Object.fromEntries(EXPECTED.map((e) => [e.code, 0]));
const exampleHits = [];
const oldBrandHits = [];

for (const f of files) {
  const txt = fs.readFileSync(f, 'utf8');
  const urls = txt.match(urlRegex) || [];
  for (const raw of urls) {
    const u = raw.replace(/[.,;]+$/, '');
    for (const exp of EXPECTED) {
      if (u.includes(exp.domain)) {
        if (u === exp.url) affCounts[exp.name]++;
        else badAffUrls.push({ file: f, found: u, expected: exp.url });
      }
    }
    if (u.includes('example.com')) exampleHits.push({ file: f, url: u });
  }
  for (const exp of EXPECTED) {
    const m = txt.match(new RegExp(exp.code, 'g'));
    if (m) promoCounts[exp.code] += m.length;
  }
  if (/暮光加速|飞猫云|微风网络|大佬云/.test(txt) && !f.endsWith('schema.ts')) {
    oldBrandHits.push(f);
  }
}

console.log('=== 1. 六大品牌跳转链接原样核验（src/ 全量扫描）===');
console.log('精确匹配次数:', affCounts);
console.log('优惠码出现次数:', promoCounts);
console.log('篡改/拼错/丢参链接数:', badAffUrls.length);
if (badAffUrls.length) console.log(badAffUrls);
console.log('占位 example.com 残留:', exampleHits.length);
if (exampleHits.length) console.log(exampleHits);
console.log('非本项目旧品牌残留:', oldBrandHits.length);
if (oldBrandHits.length) console.log(oldBrandHits);

// Verify brand JSON entries order & exact fields
console.log('\n=== 2. 品牌数据库 entries/*.json 顺序与链接核验 ===');
const entryFiles = fs.readdirSync('src/data/brands/entries').filter((f) => f.endsWith('.json'));
const loadedBrands = entryFiles
  .map((f) => JSON.parse(fs.readFileSync(path.join('src/data/brands/entries', f), 'utf8')))
  .sort((a, b) => (a.displayOrder ?? 99) - (b.displayOrder ?? 99));

let brandOrderOk = true;
for (let i = 0; i < EXPECTED.length; i++) {
  const exp = EXPECTED[i];
  const got = loadedBrands[i];
  const ok =
    got &&
    got.name === exp.name &&
    got.displayOrder === exp.rank &&
    got.registerUrl === exp.url &&
    got.promoCode === exp.code;
  if (!ok) brandOrderOk = false;
  console.log(`  第 ${exp.rank} 名 ${exp.name}: ${ok ? 'PASS' : 'FAIL'} (url=${got?.registerUrl}, code=${got?.promoCode})`);
}

// Verify all 46 articles
console.log('\n=== 3. 全站 46 篇文章深度与去 AI 化核验 ===');
const artDir = 'src/content/articles';
const arts = fs.readdirSync(artDir).filter((f) => f.endsWith('.md')).sort();
let reviewCount = 0;
let kwCount = 0;
const shortReviews = [];
const shortKw = [];
const badAi = [];
const aiPatterns = ['在当今数字化时代', '在当今互联网时代', '综上所述', '总而言之'];

for (const a of arts) {
  const raw = fs.readFileSync(path.join(artDir, a), 'utf8');
  const totalZh = (raw.match(/[\u4e00-\u9fa5]/g) || []).length;
  const isRev = a.endsWith('-review.md');
  if (isRev) {
    reviewCount++;
    if (totalZh < 4500) shortReviews.push({ a, totalZh });
  } else {
    kwCount++;
    if (totalZh < 8500) shortKw.push({ a, totalZh });
  }
  for (const p of aiPatterns) {
    if (raw.includes(p)) badAi.push({ a, p });
  }
}

console.log({ totalArticles: arts.length, reviewCount, kwCount, shortReviews, shortKw, aiClicheHits: badAi.length });
if (badAi.length) console.log(badAi);

if (badAffUrls.length > 0 || !brandOrderOk || shortReviews.length > 0 || shortKw.length > 0 || badAi.length > 0) {
  process.exit(1);
}
console.log('\n上线前全量链接与文章核验 100% 通过！');
