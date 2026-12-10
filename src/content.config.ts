/*
 * 사이트 콘텐츠 모음.
 * binoteGuide: 바이노트 가이드북을 장마다 자른 것(scripts/sync-binote-guide.mjs 가 만든다. 직접 고치지 않는다).
 */
import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const binoteGuide = defineCollection({
  // id = "{언어}/{주소 이름}" (zh-TW 처럼 대문자가 든 언어 이름을 그대로 둔다)
  loader: glob({
    pattern: '*/*.md',
    base: './src/content/binote-guide',
    generateId: ({ entry }) => entry.replace(/\.md$/, ''),
  }),
  schema: z.object({
    number: z.number().int().min(0),
    title: z.string(),
    minutes: z.number().int().min(1),
    version: z.string(),
    source: z.string(),
    // YAML이 날짜로 읽어도 "2026-12-10" 글로 맞춘다
    synced: z.union([z.string(), z.date()]).transform((v) => (typeof v === 'string' ? v : v.toISOString().slice(0, 10))),
  }),
});

export const collections = { binoteGuide };
