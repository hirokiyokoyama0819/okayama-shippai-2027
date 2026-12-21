// 写真の軽量化: public/images/speakers と booths の jpg/png を、長辺1600pxのWebPに変換します。
// 元の画像は drafts/originals/ に移動します（drafts/ は公開リポジトリに上がりません）。
//   npm run optimize-images
import sharp from 'sharp';
import { readdirSync, mkdirSync, renameSync, existsSync } from 'node:fs';
import { join, parse } from 'node:path';

for (const kind of ['speakers', 'booths']) {
  const dir = join('public/images', kind);
  if (!existsSync(dir)) continue;
  for (const f of readdirSync(dir)) {
    const { name, ext } = parse(f);
    if (!/\.(jpe?g|png)$/i.test(ext)) continue;
    const out = join(dir, `${name}.webp`);
    await sharp(join(dir, f)).rotate().resize({ width: 1600, height: 1600, fit: 'inside', withoutEnlargement: true }).webp({ quality: 82 }).toFile(out);
    mkdirSync(join('drafts/originals', kind), { recursive: true });
    renameSync(join(dir, f), join('drafts/originals', kind, f));
    console.log(`変換: ${f} → ${name}.webp（元画像は drafts/originals/${kind}/ へ）`);
  }
}
