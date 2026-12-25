import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const common = {
  slug: z.string().regex(/^[a-z0-9-]+$/, 'slugは半角英小文字・数字・ハイフンのみ'),
  image: z.string().default(''),
  /** 個別ページ用OGP画像（public/ 配下のパス）。空なら共通OGP */
  ogImage: z.string().default(''),
  tags: z.array(z.string()).default([]),
  summary: z.string().default(''),
  message: z.string().default(''),
  website: z.string().default(''),
  instagram: z.string().default(''),
  x: z.string().default(''),
  gallery: z.array(z.string()).default([]),
  /** 個別ページに載せる動画（YouTube / Instagram）。type・id・title は必須、note と start（秒）は任意 */
  videos: z.array(z.object({
    type: z.enum(['youtube', 'instagram']),
    id: z.string(),
    title: z.string(),
    note: z.string().optional(),
    start: z.number().optional(),
  })).default([]),
  featured: z.boolean().default(false),
  published: z.boolean().default(false),
  order: z.number().default(999),
  /** サンプルデータ。本番ビルドでは必ず除外されます */
  sample: z.boolean().default(false),
};

const speakers = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/speakers' }),
  schema: z.object({
    ...common,
    name: z.string(),
    kana: z.string().default(''),
    category: z.enum(['adult', 'student']),
    organization: z.string().default(''),
    position: z.string().default(''),
    title: z.string(),
    profile: z.string().default(''),
  }),
});

const booths = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/booths' }),
  schema: z.object({
    ...common,
    title: z.string(),
    organization: z.string().default(''),
    members: z.string().default(''),
    category: z.string().default('その他'),
    failure: z.string().default(''),
    experience: z.string().default(''),
  }),
});

export const collections = { speakers, booths };
