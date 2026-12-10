/*
 * 가이드북 md를 공용 읽는 쪽 모양으로 바꾸는 rehype 플러그인 (공통 UI 규격 부록 초안 "가이드 · 읽는 쪽" 5절).
 *   - GitHub 알림 표기 > [!TIP] [!NOTE] [!IMPORTANT] [!WARNING] [!CAUTION] → 상자 넷(이름표는 글로)
 *   - 본문 바로 아래 번호 목록 → 단계 목록(.steps)
 *   - 표 → 카드 판에 담고, 칸이 넷 이하면 600 아래에서 줄마다 카드로 접히게 칸마다 머리칸 이름을 단다
 * 그 밖(굵은 글, `코드`)은 md 그대로 둔다. 바이노트는 단추 이름을 굵은 글로 적는다.
 */
import { GUIDE_LANGS, GUIDE_TEXT } from './binote-guide-text.mjs';

const KINDS = {
  TIP: ['tip', '쉽게말하면'],
  NOTE: ['note', '알아두기'],
  IMPORTANT: ['note', '알아두기'],
  WARNING: ['warning', '주의'],
  CAUTION: ['caution', '안되는것'],
};

const el = (tagName, properties, children) => ({ type: 'element', tagName, properties, children });
const isEl = (node, tag) => node && node.type === 'element' && (tag === undefined || node.tagName === tag);

function textOf(node) {
  if (node.type === 'text') return node.value;
  return (node.children ?? []).map(textOf).join('');
}

function langOf(file) {
  const path = (file?.path ?? '').replace(/\\/g, '/');
  const m = /binote-guide\/([^/]+)\//.exec(path);
  return m && GUIDE_LANGS.includes(m[1]) ? m[1] : 'ko';
}

function callout(node, lang) {
  const first = node.children.find((c) => isEl(c));
  if (!isEl(first, 'p')) return null;
  const head = first.children[0];
  if (!head || head.type !== 'text') return null;
  const m = /^\s*\[!(TIP|NOTE|IMPORTANT|WARNING|CAUTION)\]\s*/.exec(head.value);
  if (!m) return null;
  const [kind, key] = KINDS[m[1]];
  head.value = head.value.slice(m[0].length);
  if (head.value === '') first.children.shift();
  while (isEl(first.children[0], 'br')) first.children.shift();
  const children = node.children.filter((c) => c !== first || first.children.length > 0);
  return el('aside', { className: ['callout', `callout-${kind}`] }, [
    el('p', { className: ['callout-label'] }, [{ type: 'text', value: GUIDE_TEXT[lang].틀.상자[key] }]),
    ...children,
  ]);
}

function table(node) {
  const rows = [];
  const walk = (n) => {
    if (isEl(n, 'tr')) rows.push(n);
    else (n.children ?? []).forEach(walk);
  };
  walk(node);
  const headRow = rows.find((r) => r.children.some((c) => isEl(c, 'th')));
  const heads = headRow ? headRow.children.filter((c) => isEl(c)).map((c) => textOf(c).trim()) : [];
  const fold = heads.length > 1 && heads.length <= 4;
  if (fold) {
    for (const r of rows) {
      if (r === headRow) continue;
      r.children
        .filter((c) => isEl(c))
        .forEach((cell, i) => {
          cell.properties = { ...cell.properties, dataLabel: heads[i] ?? '' };
        });
    }
  }
  return el('div', { className: fold ? ['table-wrap', 'table-fold'] : ['table-wrap'] }, [node]);
}

export default function rehypeBinoteGuide() {
  return (tree, file) => {
    const lang = langOf(file);
    const visit = (parent, depth) => {
      parent.children = parent.children.map((child) => {
        if (!isEl(child)) return child;
        if (child.tagName === 'blockquote') {
          const box = callout(child, lang);
          if (box) {
            visit(box, depth + 1);
            return box;
          }
        }
        if (child.tagName === 'table') return table(child);
        if (child.tagName === 'ol' && depth === 0) {
          const cls = child.properties.className ?? [];
          child.properties.className = [...cls, 'steps'];
        }
        if (child.children) visit(child, depth + 1);
        return child;
      });
    };
    visit(tree, 0);
  };
}
