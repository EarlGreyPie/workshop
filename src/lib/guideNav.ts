/* 바이노트 가이드 쪽의 왼쪽 차례(묶음 · 장)를 만든다. 대문과 장 쪽이 같이 쓴다. */
import type { DocNav } from '../layouts/Base.astro';
import type { Lang } from '../i18n/langs';
import { GUIDE_TEXT, chapterUrl, chaptersFor } from './binoteGuide';

export function guideNav(lang: Lang, current?: string): DocNav {
  const text = GUIDE_TEXT[lang];
  const chapters = new Map(chaptersFor(lang).map((c) => [c.slug, c]));
  return {
    label: text.template.nav,
    top: { href: chapterUrl(lang), label: text.template.landingLink, current: current === undefined },
    groups: text.groups.map((g) => ({
      name: g.name,
      links: g.chapters.map((slug) => {
        const c = chapters.get(slug)!;
        return { href: chapterUrl(lang, slug), label: c.title, num: String(c.num), current: slug === current };
      }),
    })),
  };
}
