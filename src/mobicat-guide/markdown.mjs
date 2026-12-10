/*
 * 모비캣 가이드북 md → 웹 부품. 공통 UI 규격 부록 "가이드 · 읽는 쪽"(guide-page.md) 9절 표기를 따른다.
 * 원본 md 는 GitHub 에서 그대로 읽혀야 하므로 원본은 고치지 않고, 여기서 바꿔 그린다.
 * 사이트 공통 md 설정(astro.config)은 건드리지 않고 가이드 쪽에서만 Sätteri(Astro 기본 md 처리기)로 직접 그린다.
 *
 *   > [!TIP] …            → 상자(쉽게 말하면 · 알아 두기 · 주의 · 안 되는 것)
 *   `저장하고 적용`        → 화면 단추 칩, **`방송 시작`** → 주 동작 칩. 파일 · 경로 · 명령(한글 없음)은 그대로 코드
 *   번호 목록              → 단계(번호 동그라미 + 이음선)
 *   표                     → 카드 안 표, 넷 칸까지는 600 아래에서 줄마다 카드로 접힘
 *   ![설명](img/x.png) + 다음 줄 *기울임* → 그림 + 설명 줄
 *   [그림 c08-01: …]       → 그림 자리(아직 그림이 없는 곳)
 *   [7장](concert-host.md#절) → /mobicat/ko/guide/concert-host/#절
 *   맨 위 "# 제목" 과 "[가이드북](README.md) · 비공식 …" 줄, <!-- 메모 --> → 웹에서는 뺀다
 */
import { hastToHtml, markdownToHast } from 'satteri';
import { TEXT, fill } from './text.mjs';

export const GUIDE_BASE = '/mobicat/ko/guide/';
const IMG_BASE = '/mobicat/guide/img/';

const ALERT = /^\s*\[!(TIP|NOTE|IMPORTANT|WARNING|CAUTION)\][ \t]*\n?/;
const BOX_CLASS = { TIP: 'g-box-easy', NOTE: 'g-box-note', IMPORTANT: 'g-box-note', WARNING: 'g-box-warn', CAUTION: 'g-box-stop' };
const SHOT = /^\[그림 ([A-Za-z0-9-]+):\s*([\s\S]+)\]$/;

const el = (tagName, properties, children) => ({ type: 'element', tagName, properties: properties ?? {}, children: children ?? [] });
const txt = (value) => ({ type: 'text', value });
const isEl = (n, tag) => n?.type === 'element' && (!tag || n.tagName === tag);
const isBlank = (n) => n?.type === 'text' && n.value.trim() === '';
const kids = (n) => (n.children ?? []).filter((c) => !isBlank(c));

export function textOf(node) {
  if (!node) return '';
  if (node.type === 'text') return node.value;
  return (node.children ?? []).map(textOf).join('');
}

/** 화면 단추 이름이면 true. 한글 등이 없거나(파일 · 명령 · 키) 경로 · 파일 이름 · 입력 양식이면 코드로 둔다. */
export function isScreenLabel(value) {
  if (/^[\x20-\x7e]*$/.test(value)) return false;
  if (/[\/\\|]/.test(value)) return false;
  if (/\.[A-Za-z0-9]{2,4}$/.test(value)) return false;
  return true;
}

/** md 링크 → 사이트 주소. README.md 는 가이드북 대문. 다른 링크는 그대로. */
export function guideHref(url) {
  const m = /^(?:\.\/)?([A-Za-z0-9_-]+)\.md(#.*)?$/.exec(url);
  if (!m) return null;
  const slug = m[1].toLowerCase();
  return (slug === 'readme' ? GUIDE_BASE : `${GUIDE_BASE}${slug}/`) + (m[2] ?? '');
}

/** GitHub 과 같은 절 이름표: 소문자, 글자 · 숫자 · 빈칸 · -_ 만 남기고 빈칸은 -. 겹치면 -1, -2. */
export function makeSlugger() {
  const seen = new Map();
  return (text) => {
    const base = text.trim().toLowerCase().replace(/[^\p{L}\p{M}\p{N}\s_-]/gu, '').replace(/\s/g, '-');
    const n = seen.get(base) ?? 0;
    seen.set(base, n + 1);
    return n === 0 ? base : `${base}-${n}`;
  };
}

const chip = (value, primary) => el('kbd', { className: primary ? ['g-k', 'g-k-primary'] : ['g-k'] }, [txt(value)]);

function walk(node, fn, parent = null) {
  const list = node.children;
  if (!list) return;
  for (let i = 0; i < list.length; i++) {
    const child = list[i];
    const replaced = fn(child, node, i);
    if (replaced === 'skip') continue;
    walk(list[i], fn, node);
  }
}

/**
 * 원본 md(머리 front matter 는 뺀 본문)를 HTML 로. 쪽 머리가 대신하는 맨 위 제목(mdTitle)과 절 목록(headings)도 돌려준다.
 * @param {string} body
 */
export function renderGuideMarkdown(body) {
  const tree = markdownToHast(body ?? '');
  const top = tree.children;

  // 1) 맨 위 제목 · "가이드북 · 비공식" 줄 · 메모 빼기
  let mdTitle = '';
  const firstEls = top.filter((n) => isEl(n)).slice(0, 3);
  const h1 = firstEls.find((n) => n.tagName === 'h1');
  if (h1) {
    mdTitle = textOf(h1).trim();
    top.splice(top.indexOf(h1), 1);
  }
  const notice = top.filter((n) => isEl(n)).slice(0, 3).find((n) => n.tagName === 'p' && isEl(kids(n)[0], 'a') && /readme\.md$/i.test(kids(n)[0].properties.href ?? '') && textOf(n).includes('비공식'));
  if (notice) top.splice(top.indexOf(notice), 1);
  for (let i = top.length - 1; i >= 0; i--) if (top[i].type === 'raw' && /^\s*<!--[\s\S]*-->\s*$/.test(top[i].value)) top.splice(i, 1);

  const slug = makeSlugger();
  const headings = [];
  let figureNo = 0;

  walk(tree, (node, parent, index) => {
    if (!isEl(node)) return;
    const tag = node.tagName;
    const p = node.properties;

    if (/^h[2-4]$/.test(tag)) {
      p.id = slug(textOf(node));
      headings.push({ depth: Number(tag[1]), slug: p.id, text: textOf(node).trim() });
      return;
    }
    if (tag === 'a' && typeof p.href === 'string') {
      const href = guideHref(p.href);
      if (href) p.href = href;
      return;
    }
    if (tag === 'img' && typeof p.src === 'string' && /^(?:\.\/)?img\//.test(p.src)) {
      p.src = IMG_BASE + p.src.replace(/^(?:\.\/)?img\//, '');
      return;
    }
    // 주 동작 칩 **`방송 시작`**, 단추 칩 `저장하고 적용` (pre 안 코드는 그대로)
    if (tag === 'strong' && kids(node).length === 1 && isEl(kids(node)[0], 'code') && isScreenLabel(textOf(node))) {
      parent.children[index] = chip(textOf(node), true);
      return 'skip';
    }
    if (tag === 'code' && parent.tagName !== 'pre' && isScreenLabel(textOf(node))) {
      parent.children[index] = chip(textOf(node), false);
      return 'skip';
    }
    // 상자
    if (tag === 'blockquote') {
      const first = kids(node)[0];
      const lead = isEl(first, 'p') ? first.children[0] : null;
      const m = lead?.type === 'text' ? ALERT.exec(lead.value) : null;
      if (m) {
        lead.value = lead.value.slice(m[0].length);
        if (lead.value === '') first.children.shift();
        if (kids(first).length === 0) node.children.splice(node.children.indexOf(first), 1);
        parent.children[index] = el('div', { className: ['g-box', BOX_CLASS[m[1]]], role: 'note' }, [el('p', { className: ['g-box-label'] }, [txt(TEXT.boxes[m[1]])]), ...node.children]);
      } else {
        parent.children[index] = el('div', { className: ['g-box', 'g-box-quote'] }, node.children);
      }
      return;
    }
    // 단계: 맨 위 단계의 번호 목록만(목록 안 목록은 보통 목록)
    if (tag === 'ol' && parent === tree) {
      p.className = ['g-steps'];
      const start = Number(p.start ?? 1);
      if (start !== 1) p.style = `counter-reset: g-step ${start - 1}`;
      return;
    }
    // 표
    if (tag === 'table' && !(parent.properties?.className ?? []).includes('g-table')) {
      const head = kids(node).find((c) => isEl(c, 'thead'));
      const headRow = head ? kids(head).find((c) => isEl(c, 'tr')) : null;
      const labels = headRow ? kids(headRow).map((c) => textOf(c).trim()) : [];
      if (labels.length > 0 && labels.length <= 4) {
        p.className = ['g-stack'];
        for (const body of kids(node).filter((c) => isEl(c, 'tbody')))
          for (const tr of kids(body).filter((c) => isEl(c, 'tr')))
            kids(tr).forEach((td, i) => {
              if (i > 0 && labels[i]) td.properties.dataL = labels[i];
            });
      }
      parent.children[index] = el('div', { className: ['g-table'] }, [node]);
      return;
    }
    // 그림 + 설명 줄, 그림 자리
    if (tag === 'p' && parent === tree) {
      const k = kids(node);
      if (isEl(k[0], 'img') && (k.length === 1 || (k.length === 2 && isEl(k[1], 'em')))) {
        figureNo += 1;
        const img = k[0];
        const caption = k[1] ? textOf(k[1]).trim() : (img.properties.alt ?? '');
        Object.assign(img.properties, { loading: 'lazy', decoding: 'async', dataZoom: '' });
        parent.children[index] = el('figure', { className: ['g-figure'] }, [img, el('figcaption', {}, [txt(`${fill(TEXT.figure, { n: figureNo })} ${caption}`.trim())])]);
        return;
      }
      const m = k.length === 1 && k[0].type === 'text' ? SHOT.exec(k[0].value.trim()) : null;
      if (m) {
        parent.children[index] = el('div', { className: ['g-shot-todo'] }, [el('span', { className: ['g-shot-todo-label'] }, [txt(`${TEXT.shotPlaceholder} · ${m[1]}`)]), txt(m[2])]);
        return 'skip';
      }
    }
  });

  return { html: hastToHtml(tree), headings, mdTitle };
}
