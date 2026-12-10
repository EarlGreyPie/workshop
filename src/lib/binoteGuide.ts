/*
 * 바이노트 가이드북 쪽 만들기.
 *
 * - 본문: src/content/binote-guide/{언어}/{장}.md (scripts/sync-binote-guide.mjs 가 바이노트 저장소에서 가져온 것)
 * - 그 밖의 말: src/i18n/binote-guide.{언어}.yaml (사람이 직접 고치는 문구 파일)
 *
 * 빌드 때 문구 파일과 본문이 서로 맞는지 검사하고, 어긋나면 빌드를 멈춘다(공방은 GitHub Actions를 쓰지 않으므로
 * Cloudflare 빌드가 검사 자리다). 쪽 틀(.astro)에는 가이드 문구를 직접 적지 않는다.
 */
import GithubSlugger from 'github-slugger';
import { Marked, type Token, type Tokens } from 'marked';
import { parse as parseYaml } from 'yaml';
import { LANGS, type Lang } from '../i18n/langs';
import meta from '../content/binote-guide/meta.json';
import anchors from '../data/binote-guide-anchors.json';

// ---- 문구 파일 ----

export interface GuidePick {
  label: string;
  line: string;
  path: string[];
}
export interface GuideText {
  landing: { title: string; lead: string; description: string; picksTitle: string; allTitle: string };
  picks: GuidePick[];
  groups: { name: string; chapters: string[] }[];
  chapters: Record<string, { lead: string; summary: string; for: string }>;
  template: {
    docName: string;
    eyebrow: string;
    landingEyebrow: string;
    landingLink: string;
    nav: string;
    onThisChapter: string;
    onThisPage: string;
    prev: string;
    next: string;
    landingName: string;
    readingTime: string;
    basedOn: string;
    pathJoin: string;
    boxes: { tip: string; note: string; warning: string; caution: string };
    footer: string;
    footerSource: string;
    footerSourceLink: string;
  };
}

const yamlFiles = import.meta.glob<string>('../i18n/binote-guide.*.yaml', {
  query: '?raw',
  import: 'default',
  eager: true,
});
const mdFiles = import.meta.glob<string>('../content/binote-guide/*/*.md', {
  query: '?raw',
  import: 'default',
  eager: true,
});

export const CHAPTERS: string[] = meta.chapters;
const ANCHORS = anchors as Record<string, [string, number]>;

function fail(message: string): never {
  throw new Error(`[바이노트 가이드] ${message}`);
}

/** 문구 파일의 열쇠 모양(값은 빼고 열쇠와 목록 길이만). 다섯 언어가 같아야 한다. */
function shape(value: unknown, at = ''): string[] {
  // 장 순서(path)와 묶음의 장(chapters)은 말이 아니라 짜임이라 한국어 파일 것을 쓴다. 모양 비교에서 뺀다.
  if (/\.(path|chapters)$/.test(at)) return [];
  if (Array.isArray(value)) return [`${at}[${value.length}]`, ...value.flatMap((v, i) => shape(v, `${at}[${i}]`))];
  if (value && typeof value === 'object')
    return Object.entries(value).flatMap(([k, v]) => [`${at}.${k}`, ...shape(v, `${at}.${k}`)]);
  return [];
}

function placeholders(value: unknown, at = ''): string[] {
  if (typeof value === 'string') return [...value.matchAll(/\{(\w+)\}/g)].map((m) => `${at}{${m[1]}}`).sort();
  if (Array.isArray(value)) return value.flatMap((v, i) => placeholders(v, `${at}[${i}]`));
  if (value && typeof value === 'object') return Object.entries(value).flatMap(([k, v]) => placeholders(v, `${at}.${k}`));
  return [];
}

function loadText(): Record<Lang, GuideText> {
  const out = {} as Record<Lang, GuideText>;
  for (const lang of LANGS) {
    const file = `../i18n/binote-guide.${lang}.yaml`;
    const raw = yamlFiles[file];
    if (raw === undefined) fail(`문구 파일이 없습니다: src/i18n/binote-guide.${lang}.yaml`);
    try {
      out[lang] = parseYaml(raw) as GuideText;
    } catch (e) {
      fail(`src/i18n/binote-guide.${lang}.yaml 을 읽지 못했습니다: ${(e as Error).message}`);
    }
  }
  const ko = out.ko;
  // 장마다 항목이 있는가, 묶음이 모든 장을 한 번씩 담는가, 카드 순서의 장이 실제 장인가
  for (const slug of CHAPTERS) if (!ko.chapters?.[slug]) fail(`문구 파일 "chapters" 에 ${slug} 가 없습니다`);
  for (const slug of Object.keys(ko.chapters)) if (!CHAPTERS.includes(slug)) fail(`문구 파일 "chapters" 의 ${slug} 는 없는 장입니다`);
  const grouped = ko.groups.flatMap((g) => g.chapters);
  for (const slug of CHAPTERS)
    if (grouped.filter((s) => s === slug).length !== 1) fail(`장 ${slug} 는 "groups" 에 꼭 한 번 들어 있어야 합니다`);
  for (const slug of grouped) if (!CHAPTERS.includes(slug)) fail(`"groups" 의 ${slug} 는 없는 장입니다`);
  for (const pick of ko.picks)
    for (const step of pick.path) {
      const [slug, anchor] = step.split('#');
      if (!CHAPTERS.includes(slug)) fail(`카드 "${pick.label}" 의 순서 ${step}: 없는 장입니다`);
      if (anchor && (!ANCHORS[anchor] || ANCHORS[anchor][0] !== slug))
        fail(`카드 "${pick.label}" 의 순서 ${step}: #${anchor} 는 src/data/binote-guide-anchors.json 에 없는 절입니다`);
    }
  // 다섯 언어의 열쇠·자리 표시·순서 값이 같은가
  const koShape = shape(ko).join('\n');
  const koHoles = placeholders(ko).join('\n');
  for (const lang of LANGS) {
    const t = out[lang];
    if (shape(t).join('\n') !== koShape) {
      const a = new Set(shape(ko));
      const b = new Set(shape(t));
      const diff = [...[...a].filter((k) => !b.has(k)).map((k) => `빠짐 ${k}`), ...[...b].filter((k) => !a.has(k)).map((k) => `더 있음 ${k}`)];
      fail(`binote-guide.${lang}.yaml 의 열쇠가 한국어 파일과 다릅니다: ${diff.slice(0, 5).join(', ')}`);
    }
    if (placeholders(t).join('\n') !== koHoles) fail(`binote-guide.${lang}.yaml 의 {자리 표시}가 한국어 파일과 다릅니다`);
    // 장 순서와 묶음은 말이 아니라 짜임이라 한국어 파일을 따른다(한국어 파일만 고쳐도 다섯 언어에 같이 반영).
    t.picks.forEach((p, i) => (p.path = ko.picks[i].path));
    t.groups.forEach((g, i) => (g.chapters = ko.groups[i].chapters));
  }
  return out;
}

export const GUIDE_TEXT = loadText();

export function fill(template: string, values: Record<string, string | number>): string {
  return template.replace(/\{(\w+)\}/g, (all, key: string) => (key in values ? String(values[key]) : all));
}

// ---- 본문 ----

export interface Section {
  id: string;
  label: string;
}
export interface Chapter {
  slug: string;
  num: number;
  title: string;
  html: string;
  sections: Section[];
  minutes: number;
}

function frontMatter(raw: string): { data: Record<string, string>; body: string } {
  const m = /^---\n([\s\S]*?)\n---\n?/.exec(raw);
  if (!m) return { data: {}, body: raw };
  const data: Record<string, string> = {};
  for (const line of m[1].split('\n')) {
    const kv = /^(\w+):\s*(.*)$/.exec(line);
    if (kv) data[kv[1]] = kv[2].startsWith('"') ? JSON.parse(kv[2]) : kv[2];
  }
  return { data, body: raw.slice(m[0].length) };
}

/** 제목 글에서 꾸밈(굵게, 코드, 링크)을 뺀 글. GitHub가 이름표를 만들 때 쓰는 글과 같다. */
function plain(tokens: Token[] | undefined): string {
  return (tokens ?? [])
    .map((t) => {
      if ('tokens' in t && t.tokens && t.type !== 'codespan') return plain(t.tokens);
      if (t.type === 'codespan' || t.type === 'text' || t.type === 'escape') return (t as Tokens.Text).text;
      return 'raw' in t ? t.raw : '';
    })
    .join('');
}

const lexer = new Marked({ gfm: true });

function headings(md: string): Tokens.Heading[] {
  const out: Tokens.Heading[] = [];
  lexer.walkTokens(lexer.lexer(md), (t) => {
    if (t.type === 'heading') out.push(t as Tokens.Heading);
  });
  return out;
}

function escapeAttr(s: string): string {
  return s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
}

/** 읽는 시간(분). 한·중·일은 분당 500자, 영어는 분당 200낱말(설계 2-4). */
function readingMinutes(md: string, lang: Lang): number {
  const text = md.replace(/```[\s\S]*?```/g, '').replace(/[#>*|`\-[\]()!]/g, ' ');
  const amount = lang === 'en' ? text.split(/\s+/).filter(Boolean).length / 200 : text.replace(/\s/g, '').length / 500;
  return Math.max(1, Math.round(amount));
}

const ALERT = /^<p>\[!(TIP|NOTE|IMPORTANT|WARNING|CAUTION)\]\s*/;
const BOX_KIND: Record<string, keyof GuideText['template']['boxes']> = {
  TIP: 'tip',
  NOTE: 'note',
  IMPORTANT: 'note',
  WARNING: 'warning',
  CAUTION: 'caution',
};

export function chapterUrl(lang: Lang, slug?: string): string {
  return slug ? `/binote/${lang}/guide/${slug}/` : `/binote/${lang}/guide/`;
}

function buildLanguage(lang: Lang): Chapter[] {
  const info = meta.langs[lang as keyof typeof meta.langs];
  const t = GUIDE_TEXT[lang].template;
  const sources = CHAPTERS.map((slug) => {
    const raw = mdFiles[`../content/binote-guide/${lang}/${slug}.md`];
    if (raw === undefined) fail(`본문이 없습니다: src/content/binote-guide/${lang}/${slug}.md (가져오기 스크립트를 다시 돌리세요)`);
    const { data, body } = frontMatter(raw);
    return { slug, num: Number(data.num), title: data.title, heading: data.heading, body };
  });

  // 가이드북 한 파일 안의 GitHub 이름표 → 사이트 주소. 원본의 [..](#4-음-넣기) 같은 링크를 바꾸는 데 쓴다.
  const whole = new GithubSlugger();
  whole.slug(info.title);
  whole.slug(info.tocTitle);
  const linkMap = new Map<string, string>();
  const localIds = new Map<string, string[]>();
  for (const src of sources) {
    linkMap.set(whole.slug(src.heading), chapterUrl(lang, src.slug));
    const local = new GithubSlugger();
    const ids: string[] = [];
    for (const h of headings(src.body)) {
      const text = plain(h.tokens);
      const id = local.slug(text);
      ids.push(id);
      linkMap.set(whole.slug(text), `${chapterUrl(lang, src.slug)}#${id}`);
    }
    localIds.set(src.slug, ids);
  }
  const repoBase = `https://github.com/${meta.repo}/blob/${meta.ref}/${info.source}`;

  return sources.map((src) => {
    const ids = localIds.get(src.slug)!;
    const sections: Section[] = [];
    // 언어와 무관한 고정 이름표(대문 카드가 절로 보낼 때). n번째 작은 제목 앞에 붙는다.
    const fixed = new Map<number, string[]>();
    for (const [name, [slug, n]] of Object.entries(ANCHORS))
      if (slug === src.slug) fixed.set(n, [...(fixed.get(n) ?? []), name]);
    let h3 = 0;
    let headingIndex = 0;
    const missing: string[] = [];

    const md = new Marked({ gfm: true });
    md.use({
      renderer: {
        heading({ tokens, depth }) {
          const id = ids[headingIndex++];
          // 가이드북의 ##(장)이 쪽 제목이므로 ### 는 쪽의 h2, #### 는 h3 이다.
          const level = Math.min(6, depth - 1);
          let before = '';
          if (depth === 3) {
            h3++;
            sections.push({ id, label: plain(tokens) });
            before = (fixed.get(h3) ?? []).map((name) => `<span class="doc-anchor" id="${name}"></span>`).join('');
          }
          return `${before}<h${level} id="${escapeAttr(id)}">${this.parser.parseInline(tokens)}</h${level}>\n`;
        },
        list(token) {
          const tag = token.ordered ? 'ol' : 'ul';
          const start = token.ordered && token.start !== 1 && token.start !== '' ? ` start="${token.start}"` : '';
          const cls = token.ordered ? ' class="doc-steps"' : '';
          const style = token.ordered && start ? ` style="counter-reset: doc-step ${Number(token.start) - 1}"` : '';
          return `<${tag}${cls}${start}${style}>\n${token.items.map((item) => this.listitem(item)).join('')}</${tag}>\n`;
        },
        table(token) {
          const head = token.header.map((c) => plain(c.tokens));
          const wide = token.header.length > 4;
          const th = token.header.map((c) => `<th scope="col">${this.parser.parseInline(c.tokens)}</th>`).join('');
          const rows = token.rows
            .map(
              (row) =>
                `<tr>${row
                  .map((c, i) => {
                    let html = this.parser.parseInline(c.tokens);
                    let cls = '';
                    // 마지막 칸이 아닌 짧은 칸은 줄을 끊지 않고, 끝의 (괄호)는 다음 줄로 내린다 ("환희의 송가 / (피아노, 약 30초)")
                    if (i < row.length - 1) {
                      const tail = /^(.*\S)\s+(\([^()]*\))$/s.exec(html);
                      if (tail) html = `${tail[1]}<span class="doc-cell-note${tail[2].length <= 18 ? ' doc-nowrap' : ''}">${tail[2]}</span>`;
                      else if (plain(c.tokens).length <= 10) cls = ' class="doc-nowrap"';
                    }
                    return `<td data-label="${escapeAttr(head[i] ?? '')}"${cls}>${html}</td>`;
                  })
                  .join('')}</tr>`,
            )
            .join('\n');
          return `<div class="doc-table${wide ? ' doc-table-wide' : ''}"><table><thead><tr>${th}</tr></thead><tbody>\n${rows}\n</tbody></table></div>\n`;
        },
        blockquote({ tokens }) {
          const body = this.parser.parse(tokens);
          const m = ALERT.exec(body);
          if (!m) return `<blockquote class="doc-box doc-quote">${body}</blockquote>\n`;
          const kind = BOX_KIND[m[1]];
          return `<aside class="doc-box" data-kind="${kind}"><p class="doc-box-label">${t.boxes[kind]}</p><p>${body.slice(m[0].length)}</aside>\n`;
        },
        link({ href, title, tokens }) {
          let url = href;
          if (href.startsWith('#')) {
            const target = linkMap.get(decodeURIComponent(href.slice(1)));
            if (target) url = target;
            else missing.push(href);
          } else if (!/^[a-z]+:/i.test(href)) {
            url = new URL(href, repoBase).href;
          }
          const external = /^https?:/.test(url);
          const titleAttr = title ? ` title="${escapeAttr(title)}"` : '';
          return `<a href="${escapeAttr(url)}"${titleAttr}${external ? ' rel="noopener"' : ''}>${this.parser.parseInline(tokens)}</a>`;
        },
      },
    });
    const html = md.parse(src.body, { async: false }) as string;
    if (missing.length) console.warn(`[바이노트 가이드] ${lang}/${src.slug}: 찾지 못한 절 링크 ${missing.join(', ')}`);
    for (const [n, names] of fixed) if (n > h3) fail(`고정 이름표 ${names.join(', ')}: ${src.slug} 에 작은 제목이 ${n}개 없습니다`);
    return { slug: src.slug, num: src.num, title: src.title, html, sections, minutes: readingMinutes(src.body, lang) };
  });
}

const cache = new Map<Lang, Chapter[]>();
export function chaptersFor(lang: Lang): Chapter[] {
  if (!cache.has(lang)) cache.set(lang, buildLanguage(lang));
  return cache.get(lang)!;
}

/** 카드의 순서 한 칸(`entering-notes#tab`)을 주소로 */
export function pickHref(lang: Lang, step: string): string {
  const [slug, anchor] = step.split('#');
  return chapterUrl(lang, slug) + (anchor ? `#${anchor}` : '');
}

export const GUIDE_META = meta;
