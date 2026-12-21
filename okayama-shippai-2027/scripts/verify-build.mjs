// ビルド結果の簡易チェック: 内部リンク切れ・画像リンク切れ・サンプル混入を調べます。
//   npm run verify      （本番ビルド後に実行。サンプルが混入していたら失敗します）
import { readdirSync, readFileSync, existsSync, statSync } from 'node:fs';
import { join, dirname } from 'node:path';

const base = (process.env.BASE_PATH || '/').replace(/\/?$/, '/');
const allowSamples = process.env.SHOW_SAMPLES === 'true';
const walk = (d) => readdirSync(d).flatMap((f) => { const p = join(d, f); return statSync(p).isDirectory() ? walk(p) : [p]; });
const files = walk('dist');
const htmls = files.filter((f) => f.endsWith('.html'));
let problems = 0;
const bad = (m) => { problems++; console.log('✗', m); };

for (const f of htmls) {
  const html = readFileSync(f, 'utf8');
  for (const m of html.matchAll(/(?:href|src)="([^"#?]+)(?:[#?][^"]*)?"/g)) {
    const u = m[1];
    if (/^(https?:|mailto:|tel:|data:)/.test(u) || !u.startsWith('/')) continue;
    if (!u.startsWith(base)) { bad(`${f}: ベースURL外のリンク ${u}`); continue; }
    const rel = u.slice(base.length);
    const cand = [join('dist', rel), join('dist', rel, 'index.html'), join('dist', rel + '.html')];
    if (!cand.some((c) => existsSync(c) && statSync(c).isFile())) bad(`${f}: リンク切れ ${u}`);
  }
  if (!allowSamples && /sample-|【サンプル】/.test(html)) bad(`${f}: サンプルデータが混入しています`);
}
if (!allowSamples && existsSync('dist/sitemap-0.xml') && /sample-/.test(readFileSync('dist/sitemap-0.xml', 'utf8'))) bad('sitemap にサンプルが混入しています');
console.log(problems ? `\n${problems} 件の問題があります` : `OK: ${htmls.length} ページ、内部リンク・画像リンク${allowSamples ? '' : '・サンプル除外'}を確認しました。`);
process.exit(problems ? 1 : 0);
