/*
 * 모비캣 가이드북 웹 쪽의 "틀 글" 한곳 모음.
 * 대문 문구 · 상자 이름 · 차례 묶음 · 장 한 줄 요약 · 하려는 일 일곱 갈래 · 아랫줄 말이 모두 여기 있다.
 * 문구를 고칠 때는 이 파일만 고치면 된다(쪽 파일 · 스크립트에는 글을 적지 않는다).
 * 장 본문은 여기 없다: 원본은 배포 저장소 MOBICAT_Releases 의 guide/*.md 이고, tools/sync-mobicat-guide.mjs 로 베껴 온다.
 */

/** 아직 초안 글(0.9.19 가이드북)로 채워 둔 동안 true. 위에 "초안" 띠를 띄우고 검색에 잡히지 않게 한다. */
export const GUIDE_DRAFT = true;

export const TEXT = {
  /** 브라우저 탭 · 위 줄 · 차례 맨 위에 쓰는 이름 */
  guideName: '모비캣 가이드북',
  description: '모비캣(MOBICAT) 사용 안내. 설치부터 연주회 방송까지 장마다 한 쪽.',
  draftNotice: '지금 보이는 글은 손보는 중인 초안입니다. 1.0 화면 기준 글로 곧 바뀝니다.',

  /* 대문 */
  homeKicker: '모비캣 가이드북',
  homeTitle: '필요한 장만 골라 읽는 모비캣 안내서',
  homeLead: '처음 설치부터 연주회 방송까지 장마다 한 쪽입니다. 하려는 일을 고르면 읽을 순서를 이어 드립니다.',
  pathsTitle: '무엇을 하러 오셨나요?',
  allTitle: '전체 차례',
  homeNoteTitle: '알아 두기',
  homeNote:
    '모비캣은 넥슨 · 데브캣과 관계없는 비공식 개인 제작 도구입니다. 게임 동작은 게임 점검으로 바뀔 수 있습니다.',

  /* 칩 · 머리말. {n} {v} {reader} 자리에 값이 들어간다. */
  baseVersion: '{v} 화면 기준',
  readingTime: '읽는 데 {n}분',
  chapterNumber: '{n}장',
  /** 쪽 머리말: 차례 묶음 · 장 번호(번호 없는 장은 묶음 이름만) */
  kicker: '{group} · {num}',
  reader: '읽는 사람 · {reader}',
  copiedOn: '고친 날 {date}',

  /* 차례 · 쪽 끝 */
  tocLabel: '가이드북 차례',
  tocHome: '가이드북 대문',
  tocBack: '모비캣 소개로',
  onThisChapter: '이 장에서',
  prev: '이전',
  next: '다음',
  footer: '모비캣은 넥슨 · 데브캣과 관계없는 비공식 개인 제작 도구입니다. 게임 이름 · 악기 이름 · 악보의 권리는 각 권리자에게 있습니다.',
  editSource: '이 장의 원본(GitHub)',

  /* 상자 넷: md 의 GitHub 알림 표기 → 이름표. 색만으로 가르지 않게 이름표를 꼭 적는다. */
  boxes: {
    TIP: '쉽게 말하면',
    NOTE: '알아 두기',
    IMPORTANT: '알아 두기',
    WARNING: '주의',
    CAUTION: '안 되는 것',
  },

  /* 그림 */
  figure: '그림 {n}.',
  shotPlaceholder: '그림 자리',
  zoomClose: '닫기',
};

/**
 * 차례 묶음과 장. 차례 순서 = 이 목록 순서.
 * slug = 원본 파일 이름(소문자, .md 뺌) = 주소. num 은 장 번호(없으면 빈칸, 한 장 순서는 ★).
 * name = 차례에 보이는 짧은 이름, summary = 전체 차례의 한 줄 요약(원본에 lead 가 없을 때 쪽 lead 로도 씀),
 * reader = 읽는 사람(원본 머리의 for 가 있으면 그것을 씀).
 */
export const GROUPS = [
  {
    name: '처음',
    chapters: [
      { slug: 'getting-started', num: '1', name: '시작하기', reader: '처음 쓰는 사람', summary: '설치 · 게임 쪽 준비 · 첫 실행 · 빠른 시작' },
      { slug: 'game-rules', num: '2', name: '먼저 알아 둘 게임 규칙', reader: '모두', summary: '용어, AI 커넥터로 되는 것과 안 되는 것' },
      { slug: 'tour', num: '3', name: '화면 둘러보기', reader: '처음 쓰는 사람', summary: '머리줄 · 네 탭 · 설정 · 트레이 · 도움말' },
    ],
  },
  {
    name: '연주',
    chapters: [
      { slug: 'music-solo', num: '4', name: '혼자 연주', reader: '연주하는 사람', summary: '지금 띠 · 내 악보 · 악기 교체 · 연주 순서 · 곡 길이 측정' },
      { slug: 'music-together', num: '5', name: '합주 · 세션', reader: '합주하는 사람', summary: '합주 알아보기 · 세션 카드 · 악기 자동 교체' },
      { slug: 'overlay', num: '6', name: '오버레이', reader: '모두', summary: '카드 목록 · 켜고 끄기 · 접기 · 배치 편집 · 단축키' },
    ],
  },
  {
    name: '연주회',
    chapters: [
      { slug: 'concert-quick', num: '★', name: '연주회 한 장 순서', reader: '주최자', summary: '며칠 전 · 리허설 · 당일 · 끝난 뒤에 누르는 것만' },
      { slug: 'concert-host', num: '7', name: '연주회 운영', reader: '주최자', summary: '단계 띠 · 받은 제출 · 곡 보관함 · 명부 · 자리 · 배포 · 내 제출' },
      { slug: 'broadcast', num: '8', name: '연주회 진행 · 방송', reader: '주최자 · 송출 담당', summary: '연주회 모드 · 현장 입력 · 방송 카드 · 곡 목록 카드 · 타임스탬프' },
      { slug: 'broadcast-control', num: '9', name: '방송 관리창 · 원격 제어', reader: '주최자 · 송출 담당', summary: '틀린 곡 고치기 · 곡 끼워 넣기 · 조정 중 · 현장형 · 원격 제어 · 데모' },
      { slug: 'audience', num: '10', name: '관객으로 보기', reader: '관객', summary: '공지 링크로 받기 · 관객 역할' },
    ],
  },
  {
    name: '그 밖',
    chapters: [
      { slug: 'life', num: '11', name: '생활', reader: '생활 기능을 쓰는 사람', summary: '가공 · 채집 · 제작 목록 · 재료표 · 생활 실행 · 루틴' },
      { slug: 'faq', num: '12', name: '자주 묻는 질문', reader: '모두', summary: '짧은 질문과 답' },
      { slug: 'troubleshooting', num: '13', name: '문제 해결 · 신고', reader: '모두', summary: '연결 안 됨 · 오버레이 · 업데이트 · 진단 묶음 · 신고' },
    ],
  },
  {
    name: '부록',
    chapters: [
      { slug: 'supported-environments', num: '', name: '지원 환경', reader: '모두', summary: 'Windows · 게임 · 화면 배율' },
      { slug: 'known-limits', num: '', name: '알려진 제한', reader: '모두', summary: '게임 CLI 가 할 수 없는 것 · 실험 기능' },
      { slug: 'terms', num: '', name: '이용 약관', reader: '모두', summary: '앱 폴더의 TERMS.txt 와 같은 글' },
    ],
  },
];

/** 대문의 "무엇을 하러 오셨나요?" 일곱 갈래. chapters 의 첫 장으로 간다. */
export const PATHS = [
  { title: '처음 설치했어요', line: '설치하고 게임과 잇기까지', chapters: ['getting-started', 'game-rules', 'tour'] },
  { title: '혼자 연주해요', line: '내 악보, 악기 교체, 연주 순서', chapters: ['music-solo', 'overlay'] },
  { title: '합주에 세션 · 코더로 나가요', line: '곡 내기, 참가 정보 보내기, 세션 카드', chapters: ['music-together', 'concert-host'] },
  { title: '연주회를 열어요', line: '며칠 전부터 끝난 뒤까지 누르는 것만', chapters: ['concert-quick', 'concert-host', 'broadcast', 'broadcast-control'] },
  { title: '방송 송출을 맡았어요', line: '방송 카드, 곡 목록, 관리창, 원격 제어', chapters: ['broadcast', 'broadcast-control'] },
  { title: '관객으로 봐요', line: '공지 링크 한 번이면 끝', chapters: ['audience'] },
  { title: '뭔가 안 돼요', line: '연결 안 됨, 오버레이 안 보임, 신고', chapters: ['troubleshooting', 'faq'] },
];

/** 원본 저장소(이 장의 원본 링크) */
export const SOURCE_REPO = 'https://github.com/EarlGreyPie/MOBICAT_Releases';
export const SOURCE_DIR = 'guide';

/** "{n}" 같은 자리 채우기 */
export function fill(template, values) {
  return template.replace(/\{(\w+)\}/g, (_, k) => (values[k] ?? ''));
}
