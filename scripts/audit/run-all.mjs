import { execSync } from 'node:child_process';

const commands = [
  'node scripts/audit/content-stats.mjs',
  'node scripts/audit/seo-audit.mjs',
  'node scripts/audit/link-audit.mjs',
];

for (const cmd of commands) {
  console.log(`\n>>> 运行: ${cmd}`);
  execSync(cmd, { stdio: 'inherit' });
}
console.log('\n全站自动化审计全部通过！');
