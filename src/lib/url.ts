/** BASE_URL（公開パス）に対応したリンク生成。GitHub Pages のリポジトリ名付きURLでも壊れません。 */
const base = import.meta.env.BASE_URL.endsWith('/') ? import.meta.env.BASE_URL : import.meta.env.BASE_URL + '/';

/** href('speakers/') → "/speakers/"（または "/repo/speakers/"） */
export function href(path = ''): string {
  return base + path.replace(/^\//, '');
}

/** 完全なURL（OGP・canonical用） */
export function absUrl(path = ''): string {
  const site = (import.meta.env.SITE || 'http://localhost:4321').replace(/\/$/, '');
  return site + href(path);
}
