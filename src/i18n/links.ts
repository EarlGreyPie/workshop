/* 바깥 주소. 프로그램 파일은 공방에 올리지 않고 각 공개 저장소로 잇는다. */
import type { Lang } from './langs';

export const MOBICAT = {
  releases: 'https://github.com/EarlGreyPie/MOBICAT_Releases/releases/latest',
  repo: 'https://github.com/EarlGreyPie/MOBICAT_Releases',
  // 앱 `도움말 → 가이드북` 과 같은 곳(README 가이드북 절). 가이드북이 따로 올라가면 README 절의 링크만 바뀐다.
  guide: 'https://github.com/EarlGreyPie/MOBICAT_Releases#가이드북',
  // 대문 카드가 쓰는 옛 이름. 위키는 비어 있어 가이드북 절로 같이 보낸다.
  wiki: 'https://github.com/EarlGreyPie/MOBICAT_Releases#가이드북',
  issues: 'https://github.com/EarlGreyPie/MOBICAT_Releases/issues/new/choose',
  terms: 'https://github.com/EarlGreyPie/MOBICAT_Releases/blob/main/TERMS.md',
};

const BINOTE_REPO = 'https://github.com/EarlGreyPie/BiNote';

export const BINOTE = {
  app: 'https://binote.pages.dev',
  beta: 'https://beta.binote.pages.dev',
  repo: BINOTE_REPO,
  issues: `${BINOTE_REPO}/issues/new/choose`,
  betaIssue: `${BINOTE_REPO}/issues/new?template=beta.yml`,
  license: `${BINOTE_REPO}/blob/main/LICENSE`,
  /** 2단계에서 공방 안 가이드 쪽으로 바꾼다. 지금은 공개 저장소의 가이드북으로 잇는다. */
  guide: {
    ko: `${BINOTE_REPO}/blob/main/docs/${encodeURIComponent('가이드북')}.md`,
    en: `${BINOTE_REPO}/blob/main/docs/guide/en.md`,
    ja: `${BINOTE_REPO}/blob/main/docs/guide/ja.md`,
    'zh-TW': `${BINOTE_REPO}/blob/main/docs/guide/zh-TW.md`,
    'zh-Hans': `${BINOTE_REPO}/blob/main/docs/guide/zh-Hans.md`,
  } satisfies Record<Lang, string>,
};
