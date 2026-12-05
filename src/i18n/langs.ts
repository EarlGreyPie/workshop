/*
 * 사이트 언어와 공통 문구.
 * 주소에 언어가 늘 들어간다(/ko/, /binote/en/ …). 한국어가 원본이다.
 */

export const LANGS = ['ko', 'en', 'ja', 'zh-TW', 'zh-Hans'] as const;
export type Lang = (typeof LANGS)[number];

/** 언어 고르기 칸에 보이는 이름. 언어마다 자기 말로 적는다. */
export const LANG_NAMES: Record<Lang, string> = {
  ko: '한국어',
  en: 'English',
  ja: '日本語',
  'zh-TW': '繁體中文',
  'zh-Hans': '简体中文',
};

/** 브라우저에 고른 언어를 기억하는 열쇠. 바탕 화면 스크립트와 같은 이름을 쓴다. */
export const LANG_STORAGE_KEY = 'workshop-lang';
export const THEME_STORAGE_KEY = 'workshop-theme';

export const REPO_URL = 'https://github.com/EarlGreyPie/workshop';
/** 연주 영상 채널(EarlGreyPie 확정 2026-12-05, 설계 2-3-3). 대문의 "ALPEN 유튜브" 칸과 아랫줄 "YouTube" 링크가 이 주소로 간다. */
export const YOUTUBE_URL = 'https://www.youtube.com/@alpenlark';

interface Common {
  siteName: string;
  /** 대문 소개글. 줄바꿈(\n)마다 한 줄로 보인다. */
  tagline: string;
  language: string;
  theme: string;
  themeLight: string;
  themeDark: string;
  themeSystem: string;
  menu: string;
  closeMenu: string;
  home: string;
  onThisPage: string;
  programs: string;
  footerNotice: string;
  footerGame: string;
  footerMadeBy: string;
  footerSource: string;
  footerLicenses: string;
  koreanOnly: string;
  skipToContent: string;
  notFoundTitle: string;
  notFoundBody: string;
}

export const COMMON: Record<Lang, Common> = {
  ko: {
    siteName: 'EarlGreyPie 공방',
    tagline: '방문해 주셔서 감사합니다.\n마비노기 모바일용 앱을 제작하고 있습니다.\n자세한 내용은 각 프로그램별 카드를 참고해 주세요.',
    language: '언어',
    theme: '밝기',
    themeLight: '밝게',
    themeDark: '어둡게',
    themeSystem: '시스템 따라',
    menu: '차례 열기',
    closeMenu: '차례 닫기',
    home: '공방 처음',
    onThisPage: '이 쪽 차례',
    programs: '프로그램',
    footerNotice: '넥슨·데브캣과 무관한 비공식 사용자 제작 도구입니다.',
    footerGame: '마비노기 모바일 © NEXON',
    footerMadeBy: '만든 사람 EarlGreyPie',
    footerSource: '사이트 원본',
    footerLicenses: '글꼴·아이콘 라이선스',
    koreanOnly: '',
    skipToContent: '본문으로 건너뛰기',
    notFoundTitle: '쪽을 찾지 못했습니다',
    notFoundBody: '주소가 바뀌었거나 아직 없는 쪽입니다.',
  },
  en: {
    siteName: 'EarlGreyPie Workshop',
    tagline: 'Thank you for visiting.\nI make apps for Mabinogi Mobile.\nSee each program\'s card for details.',
    language: 'Language',
    theme: 'Theme',
    themeLight: 'Light',
    themeDark: 'Dark',
    themeSystem: 'System',
    menu: 'Open contents',
    closeMenu: 'Close contents',
    home: 'Workshop home',
    onThisPage: 'On this page',
    programs: 'Programs',
    footerNotice: 'Unofficial fan-made tools. Not related to Nexon or devCAT.',
    footerGame: 'Mabinogi Mobile © NEXON',
    footerMadeBy: 'Made by EarlGreyPie',
    footerSource: 'Site source',
    footerLicenses: 'Font and icon licenses',
    koreanOnly: 'This page is available in Korean only.',
    skipToContent: 'Skip to content',
    notFoundTitle: 'Page not found',
    notFoundBody: 'The address may have changed, or the page does not exist yet.',
  },
  ja: {
    siteName: 'EarlGreyPie 工房',
    tagline: 'ご訪問ありがとうございます。\nマビノギモバイル用のアプリを制作しています。\n詳しくは各プログラムのカードをご覧ください。',
    language: '言語',
    theme: 'テーマ',
    themeLight: 'ライト',
    themeDark: 'ダーク',
    themeSystem: 'システムに合わせる',
    menu: '目次を開く',
    closeMenu: '目次を閉じる',
    home: '工房のトップ',
    onThisPage: 'このページの目次',
    programs: 'プログラム',
    footerNotice: 'ネクソン・デブキャットとは関係のない、非公式のユーザー制作ツールです。',
    footerGame: 'マビノギモバイル © NEXON',
    footerMadeBy: '制作 EarlGreyPie',
    footerSource: 'サイトのソース',
    footerLicenses: 'フォント・アイコンのライセンス',
    koreanOnly: 'このページは韓国語のみです。',
    skipToContent: '本文へスキップ',
    notFoundTitle: 'ページが見つかりません',
    notFoundBody: 'アドレスが変わったか、まだないページです。',
  },
  'zh-TW': {
    siteName: 'EarlGreyPie 工坊',
    tagline: '感謝您的造訪。\n我正在製作《瑪奇 Mobile》用的應用程式。\n詳細內容請參考各程式的卡片。',
    language: '語言',
    theme: '主題',
    themeLight: '淺色',
    themeDark: '深色',
    themeSystem: '跟隨系統',
    menu: '開啟目錄',
    closeMenu: '關閉目錄',
    home: '工坊首頁',
    onThisPage: '本頁目錄',
    programs: '程式',
    footerNotice: '與 Nexon、devCAT 無關的非官方使用者自製工具。',
    footerGame: '瑪奇 Mobile © NEXON',
    footerMadeBy: '製作 EarlGreyPie',
    footerSource: '網站原始碼',
    footerLicenses: '字型與圖示授權',
    koreanOnly: '此頁面僅提供韓文版。',
    skipToContent: '跳到內文',
    notFoundTitle: '找不到頁面',
    notFoundBody: '網址可能已變更，或此頁面尚未建立。',
  },
  'zh-Hans': {
    siteName: 'EarlGreyPie 工坊',
    tagline: '感谢您的访问。\n我正在制作《玛奇 Mobile》用的应用。\n详细内容请参考各程序的卡片。',
    language: '语言',
    theme: '主题',
    themeLight: '浅色',
    themeDark: '深色',
    themeSystem: '跟随系统',
    menu: '打开目录',
    closeMenu: '关闭目录',
    home: '工坊首页',
    onThisPage: '本页目录',
    programs: '程序',
    footerNotice: '与 Nexon、devCAT 无关的非官方用户自制工具。',
    footerGame: '玛奇 Mobile © NEXON',
    footerMadeBy: '制作 EarlGreyPie',
    footerSource: '网站源代码',
    footerLicenses: '字体与图标许可',
    koreanOnly: '此页面仅提供韩文版。',
    skipToContent: '跳到正文',
    notFoundTitle: '找不到页面',
    notFoundBody: '地址可能已更改，或此页面尚未建立。',
  },
};

/** 프로그램 이름. 바이노트·모비캣은 언어마다 공식 표기를 쓴다. */
export const PROGRAM_NAMES: Record<'mobicat' | 'binote' | 'basicScriptor', Record<Lang, string>> = {
  mobicat: { ko: '모비캣', en: 'MOBICAT', ja: 'MOBICAT', 'zh-TW': 'MOBICAT', 'zh-Hans': 'MOBICAT' },
  binote: { ko: '바이노트', en: 'BiNote', ja: 'バイノート', 'zh-TW': 'BiNote', 'zh-Hans': 'BiNote' },
  basicScriptor: {
    ko: '베이직 스크립터',
    en: 'Basic Scriptor',
    ja: 'Basic Scriptor',
    'zh-TW': 'Basic Scriptor',
    'zh-Hans': 'Basic Scriptor',
  },
};

export function isLang(value: string | undefined): value is Lang {
  return value !== undefined && (LANGS as readonly string[]).includes(value);
}
