#!/usr/bin/env node
/*
 * 바이노트 가이드북 가져오기.
 *
 * 공개 저장소 EarlGreyPie/BiNote 의 가이드북(언어마다 md 파일 하나)을 가져와
 * 큰 제목(## N. …)마다 한 쪽으로 잘라 src/content/binote-guide/{언어}/{주소 이름}.md 로 넣는다.
 * 자른 파일은 직접 고치지 않는다. 글을 고치려면 바이노트 저장소의 가이드북을 고친 뒤 이 스크립트를 다시 돌린다.
 *
 * 쓰는 법
 *   node scripts/sync-binote-guide.mjs                 공개 저장소 beta 가지에서 가져오기
 *   node scripts/sync-binote-guide.mjs --ref v1.1.0    그 태그(또는 가지)에서 가져오기
 *   node scripts/sync-binote-guide.mjs --dir ../BiNote 내 컴퓨터에 받아 둔 저장소에서 가져오기
 *
 * 멈추는 경우: 다섯 언어의 큰 제목 · 작은 제목 수가 다를 때, 장 수가 주소 이름 목록과 다를 때.
 */
import { mkdir, readFile, rm, writeFile } from 'node:fs/promises';
import { dirname, join, posix, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import GithubSlugger from 'github-slugger';
import { stringify } from 'yaml';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const OUT = join(ROOT, 'src/content/binote-guide');
const REPO = 'EarlGreyPie/BiNote';
const { chapters: SLUGS } = JSON.parse(await readFile(join(ROOT, 'src/data/binote-guide-chapters.json'), 'utf8'));

/** 언어 → 저장소 안 파일 자리 */
const SOURCES = {
  ko: 'docs/가이드북.md',
  en: 'docs/guide/en.md',
  ja: 'docs/guide/ja.md',
  'zh-TW': 'docs/guide/zh-TW.md',
  'zh-Hans': 'docs/guide/zh-Hans.md',
};

/** 읽는 시간 셈: 한·중·일은 분당 글자 수(빈칸 빼고), 영어는 분당 낱말 수 */
const READ_RATE = { ko: 500, ja: 500, 'zh-TW': 500, 'zh-Hans': 500, en: 200 };

function parseArgs(argv) {
  const args = { ref: 'beta', dir: null };
  for (let i = 0; i < argv.length; i++) {
    if (argv[i] === '--ref') args.ref = argv[++i];
    else if (argv[i] === '--dir') args.dir = resolve(argv[++i]);
    else throw new Error(`모르는 인자: ${argv[i]}`);
  }
  return args;
}

async function fetchText(args, path) {
  if (args.dir) return readFile(join(args.dir, path), 'utf8');
  const url = `https://raw.githubusercontent.com/${REPO}/${encodeURIComponent(args.ref)}/${path
    .split('/')
    .map(encodeURIComponent)
    .join('/')}`;
  const res = await fetch(url);
  if (!res.ok) throw new Error(`${url} 를 받지 못했습니다 (${res.status})`);
  return res.text();
}

/** 줄마다 코드 울타리(```) 안인지 표시 */
function markFences(lines) {
  let inFence = false;
  return lines.map((line) => {
    const fence = /^\s*(```|~~~)/.test(line);
    const inside = inFence || fence;
    if (fence) inFence = !inFence;
    return inside;
  });
}

const HEADING = /^(#{1,6})\s+(.*?)\s*#*\s*$/;

/** GitHub가 제목에 다는 이름표와 같은 글을 얻기 위해 md 꾸밈을 벗긴다 */
function headingText(raw) {
  return raw
    .replace(/!\[([^\]]*)\]\([^)]*\)/g, '$1')
    .replace(/\[([^\]]*)\]\([^)]*\)/g, '$1')
    .replace(/`([^`]*)`/g, '$1')
    .replace(/(\*\*|__)(.*?)\1/g, '$2')
    .replace(/(\*|_)(.*?)\1/g, '$2');
}

function splitGuide(lang, text) {
  const lines = text.replace(/\r\n/g, '\n').split('\n');
  const fenced = markFences(lines);
  const fileSlugger = new GithubSlugger();
  /** 원본 이름표 → { chapter, local } */
  const anchors = new Map();
  const chapters = [];
  let current = null;
  let localSlugger = null;
  let h3 = 0;

  lines.forEach((line, i) => {
    const m = !fenced[i] && HEADING.exec(line);
    if (m) {
      const level = m[1].length;
      const text = headingText(m[2]);
      const anchor = fileSlugger.slug(text);
      if (level === 2) {
        const num = /^(\d+)\.\s+(.*)$/.exec(m[2]);
        if (num) {
          const index = Number(num[1]);
          const slug = SLUGS[index];
          if (!slug) throw new Error(`[${lang}] ${index}장의 주소 이름이 없습니다 (src/data/binote-guide-chapters.json)`);
          current = { index, slug, title: num[2].trim(), body: [] };
          chapters.push(current);
          localSlugger = new GithubSlugger();
          anchors.set(anchor, { chapter: slug, local: null });
        } else {
          // "차례" 같은 번호 없는 큰 제목: 쪽으로 만들지 않는다(대문의 전체 차례가 대신)
          current = null;
        }
        return;
      }
      if (level >= 3) h3 += level === 3 ? 1 : 0;
      if (current) {
        const local = localSlugger.slug(text);
        anchors.set(anchor, { chapter: current.slug, local });
        // 쪽 안에서는 한 단계씩 올린다: ### → ## (절), #### → ### (작은 절)
        current.body.push(`${'#'.repeat(level - 1)} ${m[2]}`);
        return;
      }
    }
    if (current) current.body.push(line);
  });

  return { chapters, anchors, h3 };
}

function rewriteLinks(body, { lang, anchors, sourcePath, ref }) {
  const base = posix.dirname(sourcePath);
  return body.replace(/\]\(([^)\s]+)(\s+"[^"]*")?\)/g, (all, href, title = '') => {
    if (/^[a-z]+:/i.test(href)) return all;
    if (href.startsWith('#')) {
      const target = anchors.get(decodeURIComponent(href.slice(1)));
      if (!target) {
        console.warn(`[${lang}] 찾지 못한 이름표: ${href}`);
        return all;
      }
      const page = `/binote/${lang}/guide/${target.chapter}/`;
      return `](${target.local ? `${page}#${target.local}` : page}${title})`;
    }
    // 저장소 안의 다른 파일: 공개 저장소의 그 판으로 잇는다. 파일 같지 않은 것은 손대지 않는다.
    const [path, hash] = href.split('#');
    if (!/\.[a-z0-9]+$/i.test(path)) {
      console.warn(`[${lang}] 파일이 아닌 링크(원본 확인): ${href}`);
      return all;
    }
    const full = posix.normalize(posix.join(base, decodeURIComponent(path)));
    const url = `https://github.com/${REPO}/blob/${encodeURIComponent(ref)}/${full
      .split('/')
      .map(encodeURIComponent)
      .join('/')}${hash ? `#${hash}` : ''}`;
    return `](${url}${title})`;
  });
}

function readMinutes(lang, body) {
  const plain = body
    .replace(/```[\s\S]*?```/g, '')
    .replace(/\]\([^)]*\)/g, ']')
    .replace(/[#>*_`|\-[\]]/g, ' ');
  const amount = lang === 'en' ? plain.split(/\s+/).filter(Boolean).length : plain.replace(/\s+/g, '').length;
  return Math.max(1, Math.round(amount / READ_RATE[lang]));
}

function cleanBody(lines) {
  const out = [...lines];
  // 장 사이 가름줄과 빈 줄은 뺀다
  while (out.length && /^\s*(---+)?\s*$/.test(out[out.length - 1])) out.pop();
  while (out.length && out[0].trim() === '') out.shift();
  return out.join('\n') + '\n';
}

async function main() {
  const args = parseArgs(process.argv.slice(2));
  const from = args.dir ? args.dir : `${REPO}@${args.ref}`;
  const pkg = JSON.parse(await fetchText(args, 'apps/web/package.json'));
  const version = pkg.version;
  const synced = new Date().toISOString().slice(0, 10);

  const results = {};
  for (const [lang, path] of Object.entries(SOURCES)) {
    const text = await fetchText(args, path);
    results[lang] = { path, ...splitGuide(lang, text) };
  }

  // 다섯 언어의 장 수 · 작은 제목 수가 같아야 한다
  const shape = (r) => `${r.chapters.length}장 / 작은 제목 ${r.h3}개`;
  const ko = shape(results.ko);
  for (const [lang, r] of Object.entries(results)) {
    if (shape(r) !== ko) throw new Error(`[${lang}] ${shape(r)} — 한국어(${ko})와 다릅니다. 번역이 맞춰진 뒤 다시 가져오세요.`);
    if (r.chapters.length !== SLUGS.length)
      throw new Error(`[${lang}] 장이 ${r.chapters.length}개인데 주소 이름은 ${SLUGS.length}개입니다.`);
    r.chapters.forEach((c, i) => {
      if (c.index !== i) throw new Error(`[${lang}] ${i}번째 장의 번호가 ${c.index}입니다.`);
    });
  }

  await rm(OUT, { recursive: true, force: true });
  for (const [lang, r] of Object.entries(results)) {
    await mkdir(join(OUT, lang), { recursive: true });
    for (const c of r.chapters) {
      const body = rewriteLinks(cleanBody(c.body), {
        lang,
        anchors: r.anchors,
        sourcePath: r.path,
        ref: args.ref,
      });
      const front = stringify({
        number: c.index,
        title: c.title,
        minutes: readMinutes(lang, body),
        version,
        source: `${REPO}/${r.path}@${args.dir ? 'local' : args.ref}`,
        synced,
      });
      const note = '<!-- 원본은 바이노트 저장소의 가이드북입니다. 여기서 직접 고치지 말고 scripts/sync-binote-guide.mjs 로 다시 가져오세요. -->';
      await writeFile(join(OUT, lang, `${c.slug}.md`), `---\n${front}---\n\n${note}\n\n${body}`);
    }
  }
  console.log(`가져옴: ${from} (바이노트 ${version}), ${Object.keys(results).length}개 언어 × ${SLUGS.length}장`);
}

main().catch((e) => {
  console.error(e.message ?? e);
  process.exit(1);
});
