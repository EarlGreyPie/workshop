# 모비캣 가이드북 (웹 쪽)

주소 `/mobicat/ko/guide/`(대문) · `/mobicat/ko/guide/{장}/`. 모비캣 프로젝트가 맡는다.

| 파일 | 내용 |
| --- | --- |
| `text.mjs` | **틀 글 한곳 모음**: 대문 문구, 하려는 일 일곱 갈래, 차례 묶음 · 장 이름 · 한 줄 요약 · 읽는 사람, 상자 이름표, 칩 · 아랫줄 말, 초안 띠(`GUIDE_DRAFT`). 문구는 여기만 고친다 |
| `markdown.mjs` | 원본 md → 웹 부품(상자 · 단추 칩 · 단계 · 표 접기 · 그림 · 그림 자리 · 장 링크). Sätteri 로 직접 그린다(사이트 공통 md 설정은 안 건드림) |
| `chapters.ts` | 베껴 온 md 와 `text.mjs` 차례를 합쳐 장 목록 · 이전/다음 · 기준 판을 만든다 |
| `GuideLayout.astro` · `guide.css` | 쪽 틀(왼쪽 장 차례, 오른쪽 "이 장에서", 그림 크게 보기)과 모양 |
| `../pages/mobicat/ko/guide/` | 대문(`index.astro`) · 장(`[slug].astro`) |
| `../content/mobicat-guide/` | 베껴 온 원본 md. **여기서 고치지 않는다** |

## 글 고치기

원본은 배포 저장소 `MOBICAT_Releases/guide/*.md`(그림은 `guide/img/`)다.

1. 배포 저장소에서 글을 고쳐 올린다.
2. 이 저장소에서 `node tools/sync-mobicat-guide.mjs <MOBICAT_Releases 폴더>` 를 돌린다. md 는 `src/content/mobicat-guide/`, 그림은 `public/mobicat/guide/img/` 로 간다.
3. 사이트 PR.

md 표기(공통 UI 규격 부록 "가이드 · 읽는 쪽" 9절):

- 파일 맨 위 머리(선택): `title:` · `lead:`(한 줄 결론) · `for:`(읽는 사람) · `order:` 를 한 줄씩. 없으면 `text.mjs` 의 장 이름 · 한 줄 요약 · 읽는 사람을 쓴다.
- 상자: `> [!TIP]` 쉽게 말하면 · `> [!NOTE]` 알아 두기 · `> [!WARNING]` 주의 · `> [!CAUTION]` 안 되는 것.
- 화면 단추 이름은 `` `저장하고 적용` ``(한글이 든 코드 → 칩), 주 동작은 `` **`방송 시작`** ``. 파일 · 경로 · 명령은 그대로 코드.
- 그림: `![설명](img/c08-01.png)` 다음 줄에 `*그림 설명*`. 아직 없는 그림은 `[그림 c08-01: 설명]` 한 줄(점선 "그림 자리"로 보임).
- 다른 장: `[7장](concert-host.md#곡-보관함)`.

차례에 없는 md 가 오면 "부록" 끝에 붙는다. 새 장을 차례 제자리에 두려면 `text.mjs` 의 `GROUPS` 에 한 줄 더한다.
지금 글은 0.9.19 초안(mobicat-dev PR #506 `user docs/`, a6a27cd)으로 채운 것이라 `GUIDE_DRAFT = true`(위에 초안 띠, 검색 제외). 1.0 글이 `guide/` 에 올라가면 베껴 오고 `false` 로 바꾼다.
