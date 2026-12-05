/* 대문(세 칸) 문구 */
import type { Lang } from './langs';

interface HubText {
  description: string;
  cards: {
    mobicat: { line: string; status: string };
    binote: { line: string; status: string };
    basicScriptor: { line: string; status: string };
  };
  about: string;
  download: string;
  guide: string;
  openApp: string;
  soon: string;
  video: { title: string; line: string; button: string };
}

export const HUB: Record<Lang, HubText> = {
  ko: {
    description: '모비캣, 바이노트, 베이직 스크립터를 소개하고 가이드를 모아 두는 EarlGreyPie 공방입니다.',
    cards: {
      mobicat: { line: '마비노기 모바일 PC판 AI 커넥트 도우미 (윈도우)', status: '0.9 베타' },
      binote: { line: '마비노기 모바일 MML 편집기 (설치 없이 브라우저에서)', status: '정식 + 베타' },
      basicScriptor: { line: '음원을 악보(MIDI)로 받아 적는 도구', status: '준비 중' },
    },
    about: '소개',
    download: '내려받기',
    guide: '가이드',
    openApp: '바로 쓰기',
    soon: '공개되면 여기에서 알립니다.',
    video: { title: '연주 영상', line: '이 도구들로 만든 마비노기 모바일 연주를 유튜브에서 볼 수 있습니다.', button: 'YouTube에서 보기' },
  },
  en: {
    description: 'EarlGreyPie Workshop: about MOBICAT, BiNote and Basic Scriptor, with their guides.',
    cards: {
      mobicat: { line: 'AI Connect helper for Mabinogi Mobile on PC (Windows)', status: '0.9 beta' },
      binote: { line: 'MML editor for Mabinogi Mobile (runs in your browser, no install)', status: 'Stable + beta' },
      basicScriptor: { line: 'Writes down audio as a score (MIDI)', status: 'Coming soon' },
    },
    about: 'About',
    download: 'Download',
    guide: 'Guide',
    openApp: 'Open app',
    soon: 'We will announce it here when it is released.',
    video: { title: 'Performance videos', line: 'Watch Mabinogi Mobile performances made with these tools on YouTube.', button: 'Watch on YouTube' },
  },
  ja: {
    description: 'MOBICAT、バイノート、Basic Scriptor の紹介とガイドをまとめた EarlGreyPie 工房です。',
    cards: {
      mobicat: { line: 'マビノギモバイルPC版のAIコネクト補助ツール (Windows)', status: '0.9 ベータ' },
      binote: { line: 'マビノギモバイル用MMLエディタ (インストール不要、ブラウザで)', status: '正式版 + ベータ' },
      basicScriptor: { line: '音源を楽譜(MIDI)に書き起こすツール', status: '準備中' },
    },
    about: '紹介',
    download: 'ダウンロード',
    guide: 'ガイド',
    openApp: 'アプリを開く',
    soon: '公開したら、ここでお知らせします。',
    video: { title: '演奏動画', line: 'これらのツールで作ったマビノギモバイルの演奏をYouTubeで見られます。', button: 'YouTubeで見る' },
  },
  'zh-TW': {
    description: 'EarlGreyPie 工坊：介紹 MOBICAT、BiNote、Basic Scriptor，並整理使用指南。',
    cards: {
      mobicat: { line: '《瑪奇 Mobile》PC 版 AI 連接輔助工具（Windows）', status: '0.9 測試版' },
      binote: { line: '《瑪奇 Mobile》MML 編輯器（免安裝，在瀏覽器使用）', status: '正式版 + 測試版' },
      basicScriptor: { line: '把音訊記成樂譜（MIDI）的工具', status: '準備中' },
    },
    about: '介紹',
    download: '下載',
    guide: '指南',
    openApp: '立即使用',
    soon: '公開後會在這裡通知。',
    video: { title: '演奏影片', line: '可以在 YouTube 觀看用這些工具製作的《瑪奇 Mobile》演奏。', button: '在 YouTube 觀看' },
  },
  'zh-Hans': {
    description: 'EarlGreyPie 工坊：介绍 MOBICAT、BiNote、Basic Scriptor，并整理使用指南。',
    cards: {
      mobicat: { line: '《玛奇 Mobile》PC 版 AI 连接辅助工具（Windows）', status: '0.9 测试版' },
      binote: { line: '《玛奇 Mobile》MML 编辑器（免安装，在浏览器中使用）', status: '正式版 + 测试版' },
      basicScriptor: { line: '把音频记成乐谱（MIDI）的工具', status: '准备中' },
    },
    about: '介绍',
    download: '下载',
    guide: '指南',
    openApp: '立即使用',
    soon: '公开后会在这里通知。',
    video: { title: '演奏视频', line: '可以在 YouTube 观看用这些工具制作的《玛奇 Mobile》演奏。', button: '在 YouTube 观看' },
  },
};
