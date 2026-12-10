/*
 * 바이노트 가이드 문구 파일(src/i18n/binote-guide.{언어}.yaml) 읽기와 검사.
 * 사이트 만들기(astro build) 때 읽으므로, 어긋나면 만들기가 멈추고 어디가 틀렸는지 알려 준다.
 * (공방 저장소는 GitHub Actions를 쓰지 않아 Cloudflare 만들기가 검사 자리다.)
 */
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { parse } from 'yaml';

export const GUIDE_LANGS = ['ko', 'en', 'ja', 'zh-TW', 'zh-Hans'];

// 빌드 뒤 이 모듈이 다른 자리로 묶여도 찾을 수 있게, 저장소 뿌리(빌드를 돌리는 자리) 기준으로 읽는다.
const root = join(process.cwd(), 'src');
const { chapters: CHAPTERS } = JSON.parse(readFileSync(join(root, 'data/binote-guide-chapters.json'), 'utf8'));
/** 장 번호 순서대로 주소 이름 */
export const GUIDE_CHAPTERS = CHAPTERS;

function fail(message) {
  throw new Error(`[바이노트 가이드 문구] ${message}`);
}

/** 열쇠 모양: 객체는 열쇠 이름, 목록은 길이와 칸마다 모양 */
function shapeOf(value, path, out) {
  if (Array.isArray(value)) {
    out.push(`${path}[${value.length}]`);
    value.forEach((v, i) => {
      // 장 이름 목록(순서·장)은 언어마다 같아야 하므로 값까지 본다
      if (typeof v === 'string' && /(순서|장)$/.test(path)) out.push(`${path}[${i}]=${v}`);
      else shapeOf(v, `${path}[${i}]`, out);
    });
  } else if (value && typeof value === 'object') {
    for (const k of Object.keys(value)) shapeOf(value[k], path ? `${path}.${k}` : k, out);
  } else {
    if (typeof value !== 'string' || value.trim() === '') fail(`${path} 이(가) 비었거나 글이 아닙니다`);
    out.push(path);
  }
  return out;
}

function placeholders(value) {
  return (value.match(/\{[^}]+\}/g) ?? []).sort().join(',');
}

function readLang(lang) {
  const file = join(root, `i18n/binote-guide.${lang}.yaml`);
  try {
    return parse(readFileSync(file, 'utf8'));
  } catch (e) {
    fail(`${lang} 파일을 읽지 못했습니다: ${e.message}`);
  }
}

function checkKo(text) {
  const known = new Set(CHAPTERS);
  const ref = (item, where) => {
    const [slug, n] = String(item).split('#');
    if (!known.has(slug)) fail(`${where} 의 "${item}" 은(는) 없는 장입니다. 쓸 수 있는 이름: ${CHAPTERS.join(', ')}`);
    if (n !== undefined && !/^[1-9]\d*$/.test(n)) fail(`${where} 의 "${item}": # 뒤에는 절 번호(1부터)를 적습니다`);
  };
  text.하려는일.forEach((card, i) => card.순서.forEach((item) => ref(item, `하려는일 ${i + 1}번째 카드 순서`)));
  const seen = new Map();
  text.묶음.forEach((group) =>
    group.장.forEach((slug) => {
      ref(slug, `묶음 "${group.이름}"`);
      if (seen.has(slug)) fail(`${slug} 장이 묶음 "${seen.get(slug)}" 와 "${group.이름}" 에 두 번 들었습니다`);
      seen.set(slug, group.이름);
    }),
  );
  for (const slug of CHAPTERS) {
    if (!seen.has(slug)) fail(`${slug} 장이 어느 묶음에도 없습니다`);
    if (!text.장?.[slug]) fail(`장.${slug} 항목(lead, 요약)이 없습니다`);
  }
  for (const slug of Object.keys(text.장)) if (!known.has(slug)) fail(`장.${slug} 는 없는 장입니다`);
}

function load() {
  const all = Object.fromEntries(GUIDE_LANGS.map((l) => [l, readLang(l)]));
  checkKo(all.ko);
  const koShape = shapeOf(all.ko, '', []);
  for (const lang of GUIDE_LANGS.slice(1)) {
    const shape = shapeOf(all[lang], '', []);
    const missing = koShape.filter((k) => !shape.includes(k));
    const extra = shape.filter((k) => !koShape.includes(k));
    if (missing.length || extra.length)
      fail(
        `${lang} 파일의 열쇠가 한국어와 다릅니다.` +
          (missing.length ? ` 한국어에만 있음: ${missing.slice(0, 8).join(' / ')}` : '') +
          (extra.length ? ` ${lang}에만 있음: ${extra.slice(0, 8).join(' / ')}` : ''),
      );
    // 채우는 자리({분} 등)도 같아야 한다
    const walk = (a, b, path) => {
      if (typeof a === 'string') {
        if (placeholders(a) !== placeholders(b)) fail(`${lang} ${path}: 채우는 자리가 한국어(${placeholders(a)})와 다릅니다`);
      } else if (a && typeof a === 'object') for (const k of Object.keys(a)) walk(a[k], b[k], `${path}.${k}`);
    };
    walk(all.ko, all[lang], '');
  }
  return all;
}

/** 언어 → 문구 (만들 때 한 번 읽는다) */
export const GUIDE_TEXT = load();

/** "{분}분" 같은 자리 채우기 */
export function fill(template, values) {
  return template.replace(/\{([^}]+)\}/g, (all, key) => (key in values ? String(values[key]) : all));
}
