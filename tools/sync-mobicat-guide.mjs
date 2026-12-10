#!/usr/bin/env node
/*
 * 모비캣 가이드북 글 베껴 오기.
 * 원본은 배포 저장소 MOBICAT_Releases 의 guide/ 이다. 사이트에서는 글을 고치지 않고, 원본을 고친 뒤 이것을 다시 돌린다.
 *
 *   node tools/sync-mobicat-guide.mjs <MOBICAT_Releases 폴더 또는 그 안의 guide 폴더>
 *
 * - guide/*.md      → src/content/mobicat-guide/   (이전에 베껴 온 md 는 먼저 지운다)
 * - guide/img/**    → public/mobicat/guide/img/
 * - 어디서 언제 베껴 왔는지 src/content/mobicat-guide/_source.json 에 남긴다(대문의 "고친 날").
 */
import { cpSync, existsSync, mkdirSync, readdirSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const arg = process.argv[2];
if (!arg) {
  console.error('쓰는 법: node tools/sync-mobicat-guide.mjs <MOBICAT_Releases 폴더 또는 guide 폴더>');
  process.exit(1);
}
let from = resolve(arg);
if (existsSync(join(from, 'guide')) && statSync(join(from, 'guide')).isDirectory()) from = join(from, 'guide');
const mdFiles = existsSync(from) ? readdirSync(from).filter((f) => f.toLowerCase().endsWith('.md')) : [];
if (mdFiles.length === 0) {
  console.error(`md 파일이 없습니다: ${from}`);
  process.exit(1);
}

const contentDir = join(root, 'src', 'content', 'mobicat-guide');
const imgDir = join(root, 'public', 'mobicat', 'guide', 'img');
mkdirSync(contentDir, { recursive: true });
for (const f of readdirSync(contentDir)) if (f.toLowerCase().endsWith('.md')) rmSync(join(contentDir, f));
for (const f of mdFiles) cpSync(join(from, f), join(contentDir, f));

if (existsSync(join(from, 'img'))) {
  rmSync(imgDir, { recursive: true, force: true });
  mkdirSync(dirname(imgDir), { recursive: true });
  cpSync(join(from, 'img'), imgDir, { recursive: true });
}

let commit = '';
try {
  commit = execFileSync('git', ['-C', from, 'log', '-1', '--format=%h %cs', '--', '.'], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }).trim();
} catch {
  // git 저장소가 아니면 비워 둔다.
}
const [hash = '', date = new Date().toISOString().slice(0, 10)] = commit.split(' ');
writeFileSync(
  join(contentDir, '_source.json'),
  JSON.stringify({ note: '원본은 배포 저장소 MOBICAT_Releases 의 guide/ 이다. 여기서 고치지 말 것.', commit: hash, date }, null, 2) + '\n',
);
console.log(`${mdFiles.length}개 장을 베껴 왔습니다 (${hash || '커밋 모름'} ${date}).`);
