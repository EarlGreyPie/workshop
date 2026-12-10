/*
 * 바이노트 가이드 쪽이 함께 쓰는 것: 장 목록, 차례, 장 번호, 대문 카드의 "장#절" 풀기.
 * 문구는 모두 src/i18n/binote-guide.{언어}.yaml 에서 읽는다(여기에 화면 문구를 적지 않는다).
 */
import { getCollection, render, type CollectionEntry } from 'astro:content';
import type { Lang } from '../i18n/langs';
import type { GuideNav } from '../layouts/Base.astro';
// @ts-expect-error 자바스크립트 모듈(빌드 설정에서도 같이 쓴다)
import { GUIDE_CHAPTERS, GUIDE_TEXT, fill } from './binote-guide-text.mjs';

export interface GuideText {
  대문: { 제목: string; 설명: string; lead: string; 고르기_제목: string; 전체차례_제목: string };
  하려는일: { 말: string; 한줄: string; 순서: string[] }[];
  묶음: { 이름: string; 장: string[] }[];
  장: Record<string, { lead: string; 요약: string }>;
  틀: Record<string, string> & { 상자: Record<string, string> };
}

export const CHAPTERS: string[] = GUIDE_CHAPTERS;
export const guideText = (lang: Lang): GuideText => GUIDE_TEXT[lang];
export { fill };

export const guideHome = (lang: Lang) => `/binote/${lang}/guide/`;
export const chapterUrl = (lang: Lang, slug: string) => `/binote/${lang}/guide/${slug}/`;

export interface Chapter {
  slug: string;
  entry: CollectionEntry<'binoteGuide'>;
  /** 이 장의 절(md에서는 ### 였던 작은 제목) */
  sections: { id: string; label: string }[];
}

/** 한 언어의 장을 번호 순서대로 */
export async function loadChapters(lang: Lang): Promise<Chapter[]> {
  const all = await getCollection('binoteGuide', (e) => e.id.startsWith(`${lang}/`));
  const bySlug = new Map(all.map((e) => [e.id.slice(lang.length + 1), e]));
  return Promise.all(
    CHAPTERS.map(async (slug) => {
      const entry = bySlug.get(slug);
      if (!entry) throw new Error(`[바이노트 가이드] ${lang}/${slug}.md 가 없습니다. scripts/sync-binote-guide.mjs 를 돌리세요.`);
      const { headings } = await render(entry);
      return { slug, entry, sections: headings.filter((h) => h.depth === 2).map((h) => ({ id: h.slug, label: h.text })) };
    }),
  );
}

export const chapterNumber = (lang: Lang, chapter: Chapter) =>
  fill(guideText(lang).틀.장번호, { 번호: chapter.entry.data.number });

/** 대문 카드 순서의 "slug" 또는 "slug#절번호" 를 주소와 이름으로 */
export function resolveStep(lang: Lang, chapters: Chapter[], item: string) {
  const [slug, n] = item.split('#');
  const chapter = chapters.find((c) => c.slug === slug)!;
  const base = { number: chapter.entry.data.number, title: chapter.entry.data.title };
  if (n === undefined) return { ...base, href: chapterUrl(lang, slug), section: undefined };
  const section = chapter.sections[Number(n) - 1];
  if (!section)
    throw new Error(`[바이노트 가이드 문구] ${lang} "${item}": ${slug} 장에는 절이 ${chapter.sections.length}개뿐입니다`);
  return { ...base, href: `${chapterUrl(lang, slug)}#${section.id}`, section: section.label };
}

/** 왼쪽 차례 */
export function guideNav(lang: Lang, chapters: Chapter[], current: string | null, introHref: string): GuideNav {
  const text = guideText(lang);
  return {
    label: text.틀.차례,
    links: [
      { href: guideHome(lang), label: text.틀.가이드처음, current: current === null },
      { href: introHref, label: text.틀.소개로 },
    ],
    groups: text.묶음.map((g) => ({
      name: g.이름,
      items: g.장.map((slug) => {
        const c = chapters.find((x) => x.slug === slug)!;
        return {
          href: chapterUrl(lang, slug),
          number: String(c.entry.data.number),
          label: c.entry.data.title,
          current: slug === current,
        };
      }),
    })),
  };
}

/** 묶음 이름 (장 머리말에 씀) */
export const groupOf = (lang: Lang, slug: string) => guideText(lang).묶음.find((g) => g.장.includes(slug))!.이름;
