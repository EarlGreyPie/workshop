#!/usr/bin/env node
/*
 * 바이노트 가이드북 가져오기.
 *
 * 바이노트 공개 저장소(EarlGreyPie/BiNote)의 가이드북 다섯 파일을 받아 큰 제목(##)마다 한 쪽으로 잘라
 * src/content/binote-guide/{언어}/{주소 이름}.md 로 넣는다. 가이드북 원본은 바이노트 저장소에 있고,
 * 여기 생긴 파일은 직접 고치지 않는다(고치면 다음 가져오기 때 덮인다).
 *
 * 쓰는 법:
 *   node scripts/sync-binote-guide.mjs --ref beta --label 1.1      (1.1.0 전 만드는 동안: 베타 가지)
 *   node scripts/sync-binote-guide.mjs --ref v1.1.0 --label 1.1    (정식판 공개 날: 그 판의 태그)
 *   node scripts/sync-binote-guide.mjs --from ../mmlce_dev --label 1.1   (내 컴퓨터에 받아 둔 저장소에서)
 *
 * 상대 링크와 #장·절 링크는 그대로 두고, 사이트가 그릴 때 바꾼다(src/lib/binoteGuide.ts).
 *
 * 다섯 언어의 큰·작은 제목 수가 다르거나 장 수가 주소 이름 수와 다르면 아무것도 쓰지 않고 멈춘다.
 */
import { mkdir, readFile, rm, writeFile } from 'node:fs/promises';
import { join, resolve } from 'node:path';

const REPO = 'EarlGreyPie/BiNote';
const ROOT = resolve(import.meta.dirname, '..');
const OUT = join(ROOT, 'src/content/binote-guide');

/** 가이드북 0-16장의 주소 이름. 다섯 언어가 같은 이름을 쓴다(설계 2-1). 차례에 장이 늘면 여기에 더한다. */
export const CHAPTER_SLUGS = [
  'quick-start',
  'getting-started',
  'game-rules',
  'screen-tour',
  'entering-notes',
  'editing-notes',
  'tempo-meter-markers',
  'volume',
  'reference',
  'export-mml',
  'import-midi',
  'saving',
  'settings',
  'shortcuts',
  'ipad-phone',
  'faq',
  'report',
];

const SOURCES = {
  ko: 'docs/가이드북.md',
  en: 'docs/guide/en.md',
  ja: 'docs/guide/ja.md',
  'zh-TW': 'docs/guide/zh-TW.md',
  'zh-Hans': 'docs/guide/zh-Hans.md',
};

function args() {
  const out = { ref: 'beta', label: '1.1', from: null };
  const argv = process.argv.slice(2);
  for (let i = 0; i < argv.length; i++) {
    const key = argv[i].replace(/^--/, '');
    if (!(key in out)) throw new Error(`모르는 인자: ${argv[i]}`);
    out[key] = argv[++i];
  }
  return out;
}

async function load(path, { ref, from }) {
  if (from) return readFile(join(resolve(from), path), 'utf8');
  const url = `https://raw.githubusercontent.com/${REPO}/${encodeURIComponent(ref)}/${path.split('/').map(encodeURIComponent).join('/')}`;
  const res = await fetch(url);
  if (!res.ok) throw new Error(`${url} 받기 실패: ${res.status}`);
  return res.text();
}

/** 코드 울타리(```) 안은 제목으로 보지 않는다. */
function splitLines(text) {
  const lines = text.replace(/\r\n/g, '\n').split('\n');
  let fence = false;
  return lines.map((line) => {
    if (/^\s*(```|~~~)/.test(line)) fence = !fence;
    return { line, heading: fence ? 0 : (/^(#{1,6}) /.exec(line)?.[1].length ?? 0) };
  });
}

async function main() {
  const opt = args();
  const ref = opt.ref;
  const parsed = {};
  for (const [lang, path] of Object.entries(SOURCES)) {
    const text = await load(path, opt);
    const lines = splitLines(text);
    const h1 = lines.find((l) => l.heading === 1)?.line.replace(/^# /, '') ?? '';
    const h2Index = lines.flatMap((l, i) => (l.heading === 2 ? [i] : []));
    // 첫 큰 제목은 "차례". 쪽으로 만들지 않는다(대문의 전체 차례가 대신한다).
    const [tocIndex, ...chapterIndex] = h2Index;
    const tocTitle = lines[tocIndex].line.replace(/^## /, '');
    const chapters = chapterIndex.map((start, n) => {
      const end = chapterIndex[n + 1] ?? lines.length;
      const head = lines[start].line.replace(/^## /, '');
      const m = /^(\d+)\.\s+(.*)$/.exec(head);
      if (!m) throw new Error(`${lang}: 장 제목에 번호가 없습니다: ${head}`);
      const body = lines
        .slice(start + 1, end)
        .map((l) => l.line)
        .join('\n')
        // 장 사이 가름줄(---)과 앞뒤 빈 줄은 뺀다.
        .replace(/\n+(---\s*)?\n*$/, '\n')
        .replace(/^\n+/, '');
      return { num: Number(m[1]), title: m[2], head, body, h3: lines.slice(start, end).filter((l) => l.heading === 3).length };
    });
    parsed[lang] = { h1, tocTitle, chapters, h2: h2Index.length, h3: lines.filter((l) => l.heading === 3).length };
  }

  // 점검: 다섯 언어의 제목 수가 같고, 장 수가 주소 이름 수와 같아야 한다.
  const ko = parsed.ko;
  for (const [lang, p] of Object.entries(parsed)) {
    if (p.h2 !== ko.h2 || p.h3 !== ko.h3)
      throw new Error(`${lang}: 제목 수가 한국어와 다릅니다 (## ${p.h2}/${ko.h2}, ### ${p.h3}/${ko.h3})`);
    p.chapters.forEach((c, i) => {
      if (c.num !== i) throw new Error(`${lang}: ${i}번째 장의 번호가 ${c.num} 입니다`);
      if (c.h3 !== ko.chapters[i].h3) throw new Error(`${lang}: ${i}장 작은 제목 수가 한국어와 다릅니다`);
    });
  }
  if (ko.chapters.length !== CHAPTER_SLUGS.length)
    throw new Error(`장이 ${ko.chapters.length}개인데 주소 이름은 ${CHAPTER_SLUGS.length}개입니다. CHAPTER_SLUGS 를 고치세요.`);

  const synced = new Date().toISOString().slice(0, 10);
  await rm(OUT, { recursive: true, force: true });
  for (const [lang, p] of Object.entries(parsed)) {
    await mkdir(join(OUT, lang), { recursive: true });
    for (const [i, c] of p.chapters.entries()) {
      const front = [
        '---',
        `# 원본은 바이노트 저장소 ${SOURCES[lang]} (${ref}). 여기서 고치지 말고 scripts/sync-binote-guide.mjs 로 다시 가져오세요.`,
        `num: ${c.num}`,
        `title: ${JSON.stringify(c.title)}`,
        `heading: ${JSON.stringify(c.head)}`,
        '---',
        '',
      ].join('\n');
      await writeFile(join(OUT, lang, `${CHAPTER_SLUGS[i]}.md`), front + c.body);
    }
  }
  const meta = {
    note: '바이노트 가이드북 가져오기 기록. scripts/sync-binote-guide.mjs 가 쓴다.',
    repo: REPO,
    ref,
    label: opt.label,
    synced,
    chapters: CHAPTER_SLUGS,
    langs: Object.fromEntries(Object.entries(parsed).map(([lang, p]) => [lang, { title: p.h1, tocTitle: p.tocTitle, source: SOURCES[lang] }])),
  };
  await writeFile(join(OUT, 'meta.json'), JSON.stringify(meta, null, 2) + '\n');
  console.log(`가져옴: ${REPO}@${ref} · ${Object.keys(parsed).length}개 언어 · ${CHAPTER_SLUGS.length}장 · ${synced}`);
}

main().catch((e) => {
  console.error(e.message);
  process.exit(1);
});
