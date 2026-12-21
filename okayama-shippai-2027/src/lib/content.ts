import { getCollection } from 'astro:content';

/**
 * サンプルデータを表示するか。
 *  - `npm run dev`（ローカルのプレビュー）: 表示
 *  - `npm run build`（本番ビルド）: 非表示（除外）
 *  - `npm run build:preview`（SHOW_SAMPLES=true）: 確認用に表示
 */
const showSamples = import.meta.env.DEV || process.env.SHOW_SAMPLES === 'true';

const visible = <T extends { data: { published: boolean; sample: boolean } }>(e: T) =>
  e.data.published && (showSamples || !e.data.sample);

const byOrder = <T extends { data: { order: number } }>(a: T, b: T) => a.data.order - b.data.order;

export async function getSpeakers() {
  return (await getCollection('speakers')).filter(visible).sort(byOrder);
}
export async function getBooths() {
  return (await getCollection('booths')).filter(visible).sort(byOrder);
}
export const isSample = (e: { data: { sample: boolean } }) => e.data.sample;
