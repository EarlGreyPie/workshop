# EarlGreyPie 공방

모비캣 · 바이노트 · 베이직 스크립터를 소개하고 가이드를 모아 두는 사이트입니다.

**주소: [earlgreypie.pages.dev](https://earlgreypie.pages.dev)**

넥슨·데브캣과 무관한 비공식 사용자 제작 도구입니다. 만든 사람 EarlGreyPie.

## 쪽 구조

| 주소 | 내용 |
| --- | --- |
| `/` | 기억된 언어, 없으면 브라우저 언어의 대문으로 보냄 |
| `/{언어}/` | 대문 (ko, en, ja, zh-TW, zh-Hans) |
| `/binote/{언어}/` | 바이노트 소개 (5개 언어). 앱은 `binote.pages.dev`에 그대로 두고 링크만 건다 |
| `/binote/{언어}/guide/` | 바이노트 가이드북 대문(하려는 일 고르기 + 전체 차례) |
| `/binote/{언어}/guide/{장}/` | 가이드북 한 장. 장 주소 이름은 `src/data/binote-guide-chapters.json` |
| `/mobicat/ko/` | 모비캣 소개 (한국어). 설치 파일은 올리지 않고 배포 페이지로 잇는다 |
| `/basic-scriptor/ko/` | 베이직 스크립터 "준비 중" |

어떤 프로그램에 그 언어 쪽이 없으면 한국어 쪽을 보여 주고, 고른 언어로 "이 쪽은 한국어만 있습니다" 한 줄을 띄운다.

## 폴더와 맡는 곳

| 경로 | 내용 | 맡는 곳 |
| --- | --- | --- |
| `src/layouts/`, `src/styles/`, `src/components/` | 공통 틀 (위 줄, 왼쪽 차례, 아랫줄) | 바이노트 프로젝트 |
| `src/pages/[lang]/`, `src/i18n/hub.ts`, `src/data/hero.json` | 대문 | 바이노트 프로젝트 |
| `src/pages/binote/`, `src/i18n/binote.ts`, `public/binote/` | 바이노트 | 바이노트 프로젝트 |
| `src/i18n/binote-guide.*.yaml`, `src/content/binote-guide/`, `scripts/sync-binote-guide.mjs` | 바이노트 가이드북 | 바이노트 프로젝트 |
| `src/pages/mobicat/`, `public/mobicat/` | 모비캣 | 모비캣 프로젝트 |
| `src/pages/basic-scriptor/` | 베이직 스크립터 | 베이직 스크립터가 공개될 때 |

프로그램마다 자기 폴더만 고친다. 밝은 테마의 바탕은 쪽 종류로 나눈다: 대문 · 프로그램 소개는 회색 판(기본), 가이드 본문 · 가이드 목록은 `Base`에 `surface="read"`를 주어 아이보리 판으로 둔다. 어두운 테마는 하나다. 모양은 공통 UI 규격 2판을 따른다. `src/styles/tokens.css`는 모비캣에서 받은 파일을 그대로 복사한 것이라 직접 고치지 않는다.

## 대문 그림

대문 맨 위 소개 칸에만 그림을 깐다. 그림은 `public/hero/{이름}-{폭}.webp`(WebP, 두 벌)로 넣고, `src/data/hero.json`에 적는다.

- `images`: 그림마다 폭 목록, 초점 자리(`focus` 큰 화면, `focusPhone` 폰, 가로·세로 %), 글 놓는 쪽(`copySide`: `left` 또는 `right`).
- `months`: 달(1-12)마다 쓸 그림 이름. 3-5월 봄, 6-8월 여름, 9-11월 가을, 12-2월 겨울. 아직 없는 철은 가을 그림으로 채워 두었으니, 그림이 생기면 그 달들의 이름만 바꾼다.
- 고르는 때는 방문한 사람 기기의 오늘 달이다. 스크립트가 꺼져 있으면 `default` 그림이 보인다.

## 가이드 올리기

| 종류 | 올리는 곳 | 비고 |
| --- | --- | --- |
| HTML 가이드 | `public/{프로그램}/tour/` | 그대로 실린다 |
| HTML 슬라이드 | `public/{프로그램}/decks/{이름}/index.html` | 그대로 실린다. PPT는 HTML로 바꿔 올린다 |
| 글 가이드 | `src/content/{프로그램}-guide/` 에 마크다운으로 | 바이노트 가이드북은 공개 저장소에서 가져온다(아래) |

파일 하나는 25MiB를 넘을 수 없다(Cloudflare Pages).

## 바이노트 가이드북

가이드 쪽의 말은 두 곳에만 있다.

| 무엇 | 어디 | 고치는 법 |
| --- | --- | --- |
| 본문 | 바이노트 저장소 `docs/가이드북.md`(번역은 `docs/guide/*.md`) | 바이노트 저장소에서 고친 뒤 아래 가져오기 |
| 그 밖의 모든 말(대문 카드, 차례 묶음, 장마다 한 줄 결론·요약, 이전·다음 같은 단추 글) | `src/i18n/binote-guide.ko.yaml` | 이 파일을 GitHub에서 연필 단추로 고쳐 커밋하면 다시 올라간다 |

- 다른 언어 문구(`binote-guide.en.yaml` 등)는 한국어 파일을 따라 맞춘다. 열쇠가 어긋나거나 없는 장 이름을 적으면 만들기(`pnpm build`)가 멈추고 어디가 틀렸는지 알려 준다.
- 가져오기: `pnpm sync:binote-guide -- --ref v1.1.0`(태그나 가지, 빼면 `beta`) 또는 `-- --dir ../BiNote`. 공개 저장소의 가이드북을 큰 제목마다 잘라 `src/content/binote-guide/{언어}/{장}.md` 로 넣는다. 자른 파일은 직접 고치지 않는다. 다섯 언어의 제목 수가 다르면 멈춘다.
- 본문 모양: 번호 목록은 단계 목록, `> [!TIP]` · `[!NOTE]` · `[!WARNING]` · `[!CAUTION]` 은 쉽게 말하면 · 알아 두기 · 주의 · 안 되는 것 상자, 칸 넷 이하 표는 폰에서 카드로 접힌다(`src/lib/rehype-binote-guide.mjs`). 이 모양들은 `site.css` 의 "가이드 · 읽는 쪽 (공용)" 에 프로그램 이름 없이 있어 다른 프로그램 가이드도 쓴다.

## 공개 쪽 점검

- 만든 사람 표기는 "EarlGreyPie"만 쓴다.
- 다른 사람이 만든 사운드팩의 이름·링크와 `.dls` · `.sf2` 파일은 넣지 않는다.
- 게임 화면 사진에는 다른 사람 캐릭터 이름·작곡가 이름이 보이지 않게 한다.
- 설치 파일(모비캣 exe 등)은 올리지 않고 배포 페이지로 잇는다.
- 방문 기록 수집 도구는 넣지 않는다.

## 만들기

Node 22.23.4 이상, pnpm 10.28.0.

```sh
pnpm install
pnpm dev      # http://localhost:4321
pnpm build    # 배포용 빌드 (dist)
```

GitHub Actions는 쓰지 않는다. 빌드와 PR 미리 보기는 Cloudflare Pages가 맡는다(빌드 명령 `pnpm build`, 결과 폴더 `dist`, 환경 변수 `NODE_VERSION=22`, 제품 가지 `main`).

## 라이선스

- 사이트 틀 코드: [MIT](LICENSE).
- 가이드 글과 그림: © EarlGreyPie. 각 프로그램의 이용 안내를 따른다. 대문 그림도 EarlGreyPie 것이다.
- 바이노트 소개 글은 바이노트 저장소(GPL-3.0-only)의 README에서 옮겼다.
- 글꼴 Pretendard GOV · Pretendard JP(일본어) · Noto Sans TC/SC(중국어) (모두 OFL 1.1), 아이콘 Lucide(ISC): [`public/licenses/third-party.txt`](public/licenses/third-party.txt).
