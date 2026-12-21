// ビルド後の安全装置: 「公開(published: true)」のコンテンツが使っていない写真を dist から取り除きます。
// （下書き・非公開の写真が、うっかり public/images/ に残っていても本番に出ないようにするため）
import { readdirSync, readFileSync, rmSync, existsSync, statSync } from 'node:fs';
import { join } from 'node:path';

const showSamples = process.env.SHOW_SAMPLES === 'true';
const kinds = { speakers: 'src/content/speakers', booths: 'src/content/booths' };

function parse(md) {
  const m = md.match(/^---\n([\s\S]*?)\n---/);
  const fm = m ? m[1] : '';
  const get = (k) => (fm.match(new RegExp(`^${k}:\\s*(.*)$`, 'm')) || [])[1]?.trim().replace(/\s+#.*$/, '').replace(/^["']|["']$/g, '') ?? '';
  const gallery = [...((fm.match(/^gallery:\s*\[(.*)\]/m) || [])[1] || '').matchAll(/["']([^"']+)["']/g)].map((x) => x[1]);
  const block = fm.match(/^gallery:\s*\n((?:\s+-\s+.*\n?)+)/m);
  if (block) gallery.push(...[...block[1].matchAll(/-\s+["']?([^"'\n]+)["']?/g)].map((x) => x[1].trim()));
  return { published: get('published') === 'true', sample: get('sample') === 'true', image: get('image'), gallery };
}

let removed = 0;
for (const [kind, dir] of Object.entries(kinds)) {
  const keep = new Set();
  if (existsSync(dir)) {
    for (const f of readdirSync(dir).filter((f) => f.endsWith('.md'))) {
      const e = parse(readFileSync(join(dir, f), 'utf8'));
      if (e.published && (showSamples || !e.sample)) [e.image, ...e.gallery].filter(Boolean).forEach((x) => keep.add(x));
    }
  }
  const out = join('dist/images', kind);
  if (!existsSync(out)) continue;
  for (const f of readdirSync(out)) {
    if (!f.startsWith('.') && statSync(join(out, f)).isFile() && !keep.has(f)) { rmSync(join(out, f)); removed++; console.log(`  除外: images/${kind}/${f}（公開データから参照されていません）`); }
  }
}
console.log(`[prune] 未公開の写真を ${removed} 件、本番ビルドから除外しました。`);
