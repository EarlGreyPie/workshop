/*
 * 모비캣 가이드북 장 목록: text.mjs 의 차례 묶음 + 베껴 온 md(src/content/mobicat-guide).
 * 차례에 없는 md 가 새로 오면 "부록" 묶음 끝에 붙인다(빠뜨리지 않게).
 */
import { GROUPS, TEXT, fill } from './text.mjs';
import { GUIDE_BASE } from './markdown.mjs';
import source from '../content/mobicat-guide/_source.json';

// 베껴 온 md 를 글 그대로 읽는다(Astro 콘텐츠 모음을 쓰지 않는 까닭: 그림 경로 img/… 를 Astro 가 src 안에서 찾다가 빌드가 멈춘다).
const files = import.meta.glob('../content/mobicat-guide/*.md', { query: '?raw', import: 'default', eager: true }) as Record<string, string>;

export interface GuideData {
  title?: string;
  lead?: string;
  for?: string;
  order?: number;
}
export interface GuideEntry {
  id: string;
  fileName: string;
  data: GuideData;
  body: string;
}

/** 원본 머리(front matter)는 `key: value` 한 줄씩만 읽는다(title · lead · for · order). */
function splitFrontMatter(raw: string): { data: GuideData; body: string } {
  const m = /^\uFEFF?---\r?\n([\s\S]*?)\r?\n---\r?\n?/.exec(raw);
  if (!m) return { data: {}, body: raw };
  const data: Record<string, string | number> = {};
  for (const line of m[1].split(/\r?\n/)) {
    const kv = /^([A-Za-z]+)\s*:\s*(.*)$/.exec(line);
    if (!kv) continue;
    let v = kv[2].trim();
    if (/^(['"]).*\1$/.test(v)) v = v.slice(1, -1);
    data[kv[1]] = kv[1] === 'order' && v !== '' && !Number.isNaN(Number(v)) ? Number(v) : v;
  }
  return { data: data as GuideData, body: raw.slice(m[0].length) };
}

function getEntries(): GuideEntry[] {
  return Object.entries(files)
    .map(([path, raw]) => {
      const fileName = path.split('/').pop() ?? path;
      return { id: fileName.replace(/\.md$/i, '').toLowerCase(), fileName, ...splitFrontMatter(raw) };
    })
    .filter((e) => !e.fileName.startsWith('_'));
}

export interface Chapter {
  slug: string;
  num: string;
  name: string;
  reader: string;
  summary: string;
  group: string;
  href: string;
  entry: GuideEntry;
}
export interface Group {
  name: string;
  chapters: Chapter[];
}

export { GUIDE_BASE };

/** 한글 본문 1분에 500자 남짓으로 셈한다. */
export function readingMinutes(body: string | undefined): number {
  const chars = (body ?? '').replace(/\s+/g, '').length;
  return Math.max(1, Math.round(chars / 500));
}

export async function loadGuide() {
  const entries = getEntries();
  const byId = new Map(entries.map((e) => [e.id, e]));
  const listed = new Set<string>();
  const groups: Group[] = GROUPS.map((g) => ({
    name: g.name,
    chapters: g.chapters.flatMap((c) => {
      const entry = byId.get(c.slug);
      if (!entry) return [];
      listed.add(c.slug);
      return [{ ...c, reader: entry.data.for ?? c.reader, group: g.name, href: `${GUIDE_BASE}${c.slug}/`, entry }];
    }),
  }));
  const extras = entries
    .filter((e) => e.id !== 'readme' && !listed.has(e.id))
    .sort((a, b) => (a.data.order ?? 999) - (b.data.order ?? 999) || a.id.localeCompare(b.id));
  const last = groups[groups.length - 1];
  for (const e of extras)
    last.chapters.push({ slug: e.id, num: '', name: e.data.title ?? e.id, reader: e.data.for ?? '', summary: e.data.lead ?? '', group: last.name, href: `${GUIDE_BASE}${e.id}/`, entry: e });
  const visible = groups.filter((g) => g.chapters.length > 0);
  const chapters = visible.flatMap((g) => g.chapters);

  // 기준 판: 원본 README 머리의 "0.9.19 화면을 기준" 또는 "1.0 화면 기준" 같은 말에서 읽는다.
  const readme = byId.get('readme');
  const version = /(\d+\.\d+(?:\.\d+)?)\s*화면(?:을)?\s*기준/.exec(readme?.body ?? '')?.[1] ?? '';
  return {
    groups: visible,
    chapters,
    baseVersion: version ? fill(TEXT.baseVersion, { v: version }) : '',
    copiedOn: source.date ? fill(TEXT.copiedOn, { date: source.date }) : '',
  };
}
