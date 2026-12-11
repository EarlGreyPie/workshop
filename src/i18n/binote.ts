/*
 * 바이노트 소개 쪽 문구. BiNote 공개 저장소의 README(5개 언어)에서 옮겼다.
 * 링크가 든 문장은 HTML 조각이다. 여기 글은 우리가 쓴 것만 넣는다(바깥 입력 없음).
 */
import type { Lang } from './langs';
import { BINOTE } from './links';

export interface BinoteText {
  title: string;
  description: string;
  intro: string[];
  facts: { label: string; value: string }[];
  openApp: string;
  openBeta: string;
  /** 앱 단추 아래 한 줄: 정식·베타 저장 공간이 따로임 */
  storeNote: string;
  repo: string;
  unofficial: string;
  sections: {
    beforeStart: string;
    guide: string;
    beta: string;
    compat: string;
    contact: string;
    credits: string;
  };
  beforeStart: string[];
  guide: string[];
  guideButton: string;
  beta: string[];
  compat: string[];
  contact: string[];
  credits: { label: string; value: string }[];
  creditsNote: string[];
}

const a = (href: string, text: string) => `<a href="${href}">${text}</a>`;

export const BINOTE_TEXT: Record<Lang, BinoteText> = {
  ko: {
    title: '바이노트',
    description: '바이노트(BiNote)는 설치 없이 브라우저에서 쓰는 마비노기 모바일 MML 악보 편집기입니다.',
    intro: [
      '마비노기 모바일용 MML 악보 편집기입니다. MML을 피아노롤, 타브로 작성할 수 있습니다.',
      '화음별로 트랙으로 작성 가능하고, 여러 사운드팩으로 들어 보고, 게임 한도(글자 수·화음 수)에 맞게 최적화·분할하는 MML 편집도구입니다.',
    ],
    facts: [
      { label: '형태', value: '웹 앱 + PWA (Windows, iPad, 안드로이드)' },
      { label: '입력', value: '피아노 롤, 타브' },
      { label: '도구', value: '키보드, 마우스, 터치' },
      { label: '언어', value: '한국어 · English · 日本語 · 繁體中文 · 简体中文' },
      { label: '만든 사람', value: 'EarlGreyPie' },
    ],
    openApp: '정식 버전',
    openBeta: '베타 버전',
    storeNote: '정식 버전과 베타 버전은 저장 공간이 따로라, 곡은 .mme 파일로 저장해서 옮겨 주세요.',
    repo: 'GitHub 저장소',
    unofficial:
      '넥슨·마비노기 모바일과 관계없는 <strong>비공식 개인 팬 제작 도구</strong>입니다. 게임 이름·악기 이름·소리의 권리는 넥슨에 있습니다.',
    sections: {
      beforeStart: '쓰기 전에',
      guide: '가이드',
      beta: '베타 프로그램',
      compat: '호환성 안내',
      contact: '문의',
      credits: '만든 사람과 라이선스',
    },
    beforeStart: [
      '<strong>사운드팩</strong>: 악보 편집은 사운드팩 없이도 됩니다. 소리를 들으려면 마비노기 사운드팩(.dls)을 따로 구해 앱에 올려 주세요. 사운드팩은 넥슨 자산이라 바이노트에 들어 있지 않고, 이 사이트에서도 배포하지 않습니다.',
      `<strong>기본 소리 BINOTE BASIC</strong>: 사운드팩이 없을 때 쓰는 무료 기본 소리입니다(게임 소리 아님, 앱 안에서는 베타 버전부터). 3MLE 등 다른 프로그램에서 쓸 수 있게 ${a(BINOTE.basicSound.dls, 'DLS판')}과 ${a(BINOTE.basicSound.sf3, 'sf3판')}도 따로 받을 수 있습니다. ${a(BINOTE.basicSound.license, 'CC BY 4.0')}이라 출처만 적으면 자유롭게 쓸 수 있습니다(피아노 Salamander Grand Piano · Alexander Holm · CC BY 3.0, 기타 Martin HD28 · Jeff Learman · CC0, 나머지 EarlGreyPie).`,
      '<strong>저장</strong>: 곡·사운드팩 파일을 서버에 올리지 않습니다. 이 기기의 브라우저 안에만 저장됩니다. 앱에 분석·광고 스크립트를 넣지 않았습니다. 브라우저 정리로 지워질 수 있으니 오래 둘 곡은 프로젝트(.mme) 파일로 저장해 두세요.',
      `<strong>번역</strong>: 한국어 외 번역은 사람이 다 검수하지 못했습니다. 틀리거나 어색한 문구는 ${a(BINOTE.issues, '이슈')}의 "번역 신고"로 알려 주세요.`,
    ],
    guide: [
      '가이드북에 화면, 음 넣기, MML로 내보내기, 저장 형식, 단축키를 정리해 두었습니다.',
      '지금은 GitHub 저장소의 가이드북으로 연결됩니다. 공방에서 장마다 나눠 읽는 가이드는 준비 중입니다.',
    ],
    guideButton: '가이드북 읽기',
    beta: [
      '바이노트는 새 기능을 시험하기 위해 베타 페이지를 따로 운영합니다. 새 기능은 베타에서 일정 기간 시험한 뒤 정식 페이지에 반영됩니다.',
      '베타에는 시험 중인 기능이 들어 있어 불안정할 수 있습니다. 중요한 곡은 프로젝트(.mme) 파일로 저장해 두세요.',
      '베타와 정식 페이지는 저장 공간이 따로입니다. 곡과 사운드팩은 서로 보이지 않으니, 옮길 때는 파일로 저장한 뒤 다시 열어 주세요.',
      `베타에서 문제를 발견하시면 ${a(BINOTE.betaIssue, '베타 문제 신고')}에 올려 주세요.`,
    ],
    compat: [
      '마비노기(PC)로 옮길 때는 일부 악보(잇단음표)에서 문제가 생길 수 있습니다. 마비노기용 복잡한 악보에는 추천하지 않습니다.',
      '마비노기 모바일은 정수 틱 계산인 마비노기와 달리 분수 길이를 받으며, 바이노트는 분수 계산 방식으로 설계되었습니다. 그래서 정수 틱을 쓰는 도구에서는 일부 코드에서 오류가 날 수 있습니다.',
    ],
    contact: [
      `문제와 번역은 ${a(BINOTE.issues, 'GitHub 이슈')}로 올려 주세요. 설정 맨 아래의 판 정보를 같이 적어 주시면 좋습니다. 사운드팩 파일은 첨부하지 마세요.`,
      '기능 제안도 이슈로 받습니다. 코드 PR은 지금은 받지 않습니다.',
    ],
    credits: [
      { label: '기획 · 게임 실측 · QA', value: 'EarlGreyPie' },
      { label: '코드 작성', value: 'Claude' },
      { label: '코드 점검', value: 'GPT' },
    ],
    creditsNote: [
      '기존 편집도구인 3MLE, 마비꼬(mmlTools)의 코드는 사용하지 않고, 동작과 기능만 개발할 때 참고했습니다.',
      `바이노트는 ${a(BINOTE.license, 'GNU GPL v3')}(GPL-3.0-only)로 공개합니다. 사운드팩·악기 이름 등 게임 자산의 권리는 넥슨에 있습니다.`,
    ],
  },
  en: {
    title: 'BiNote',
    description: 'BiNote is an MML score editor for Mabinogi Mobile that runs in your browser with no install.',
    intro: [
      'BiNote is an MML score editor for Mabinogi Mobile. You write MML on a piano roll or a tab view.',
      'Each chord voice is its own track. You can listen with several soundpacks, and optimize or split the MML to fit the game limits (characters and chords per score).',
    ],
    facts: [
      { label: 'Form', value: 'Web app + PWA (Windows, iPad, Android)' },
      { label: 'Input', value: 'Piano roll, tab' },
      { label: 'Tools', value: 'Keyboard, mouse, touch' },
      { label: 'Languages', value: '한국어 · English · 日本語 · 繁體中文 · 简体中文' },
      { label: 'Made by', value: 'EarlGreyPie' },
    ],
    openApp: 'Stable',
    openBeta: 'Beta',
    storeNote: 'Stable and beta keep separate storage. To move a song, save it as a .mme file and open it on the other one.',
    repo: 'GitHub repository',
    unofficial:
      'This is an <strong>unofficial, personal fan-made tool</strong>. It is not related to Nexon or Mabinogi Mobile. The rights to the game name, instrument names and sounds belong to Nexon.',
    sections: {
      beforeStart: 'Before you start',
      guide: 'Guide',
      beta: 'Beta program',
      compat: 'Compatibility',
      contact: 'Questions',
      credits: 'Credits and license',
    },
    beforeStart: [
      '<strong>Soundpack</strong>: You can edit scores without a soundpack. To hear sound, get a Mabinogi soundpack (.dls) yourself and load it in the app. Soundpacks are Nexon assets, so BiNote does not include them and this site does not distribute them.',
      `<strong>Basic sound BINOTE BASIC</strong>: a free basic sound used when you have no soundpack (not the game's sound; in the app from the beta version on). For 3MLE and other programs you can also download the ${a(BINOTE.basicSound.dls, 'DLS file')} and the ${a(BINOTE.basicSound.sf3, 'sf3 file')}. It is ${a(BINOTE.basicSound.license, 'CC BY 4.0')}: free to use with credit (piano Salamander Grand Piano · Alexander Holm · CC BY 3.0, guitar Martin HD28 · Jeff Learman · CC0, the rest EarlGreyPie).`,
      '<strong>Storage</strong>: Songs and soundpack files are not uploaded to any server. They stay in the browser on your device. The app has no analytics or ad scripts. Browser cleanup can delete them, so save songs you want to keep as a project (.mme) file.',
      `<strong>Translation</strong>: Translations other than Korean are not fully reviewed by people. Please report wrong or awkward text with "Translation report" in the ${a(BINOTE.issues, 'issues')}.`,
    ],
    guide: [
      'The guidebook covers the screen, entering notes, exporting MML, file formats and shortcuts.',
      'For now this links to the guidebook in the GitHub repository. A guide you can read chapter by chapter in the Workshop is coming.',
    ],
    guideButton: 'Read the guidebook',
    beta: [
      'BiNote runs a separate beta page to test new features. New features are tested on the beta page for a while before they reach the main page.',
      'The beta page has features still being tested, so it may be unstable. Save important songs as project (.mme) files.',
      'The beta page and the main page have separate storage. To move songs and soundpacks, save to a file and open it again on the other page.',
      `If you find a problem on the beta page, please report it with ${a(BINOTE.betaIssue, 'Beta bug report')}.`,
    ],
    compat: [
      'Some scores (tuplets) may not carry over correctly to Mabinogi (PC). We do not recommend BiNote for complex scores made for Mabinogi (PC).',
      'Mabinogi uses whole-number ticks. Mabinogi Mobile also accepts fractional lengths, and BiNote is designed around fractions. Because of this, some MML may give errors in tools that use whole-number ticks.',
    ],
    contact: [
      `Please report problems and translation errors in the ${a(BINOTE.issues, 'GitHub issues')}. Include the version shown at the bottom of Settings. Do not attach soundpack files.`,
      'Feature ideas are also welcome as issues. Code pull requests are not accepted for now.',
    ],
    credits: [
      { label: 'Planning · in-game measurement · QA', value: 'EarlGreyPie' },
      { label: 'Code', value: 'Claude' },
      { label: 'Code review', value: 'GPT' },
    ],
    creditsNote: [
      'BiNote does not use code from the existing editors 3MLE or MabiIcco (mmlTools). Only their behavior and features were used as a reference.',
      `BiNote is released under the ${a(BINOTE.license, 'GNU GPL v3')} (GPL-3.0-only). The rights to game assets such as soundpacks and instrument names belong to Nexon.`,
    ],
  },
  ja: {
    title: 'バイノート',
    description: 'バイノート(BiNote)は、インストール不要でブラウザで使えるマビノギモバイル用MML楽譜エディタです。',
    intro: [
      'BiNoteは、マビノギモバイル用のMML楽譜エディタです。ピアノロールとタブ譜でMMLを作成できます。',
      '和音ごとにトラックを分けて書き、複数のサウンドパックで試聴し、ゲームの制限(文字数・和音数)に合わせて最適化・分割できます。',
    ],
    facts: [
      { label: '形式', value: 'Webアプリ + PWA (Windows、iPad、Android)' },
      { label: '入力', value: 'ピアノロール、タブ譜' },
      { label: '操作', value: 'キーボード、マウス、タッチ' },
      { label: '言語', value: '한국어・English・日本語・繁體中文・简体中文' },
      { label: '制作', value: 'EarlGreyPie' },
    ],
    openApp: '正式版',
    openBeta: 'ベータ版',
    storeNote: '正式版とベータ版は保存領域が別です。曲は .mme ファイルに保存して移してください。',
    repo: 'GitHub リポジトリ',
    unofficial:
      'ネクソンおよびマビノギモバイルとは関係のない、<strong>非公式の個人ファン制作ツール</strong>です。ゲーム名・楽器名・音の権利はネクソンにあります。',
    sections: {
      beforeStart: '使う前に',
      guide: 'ガイド',
      beta: 'ベータプログラム',
      compat: '互換性について',
      contact: 'お問い合わせ',
      credits: '制作とライセンス',
    },
    beforeStart: [
      '<strong>サウンドパック</strong>: 楽譜の編集はサウンドパックがなくてもできます。音を聴くには、マビノギのサウンドパック(.dls)をご自身で用意してアプリに読み込んでください。サウンドパックはネクソンの資産のため、BiNoteには含まれておらず、このサイトでも配布していません。',
      `<strong>基本の音 BINOTE BASIC</strong>: サウンドパックがないときに使う無料の基本の音です（ゲームの音ではありません。アプリ内ではベータ版から）。3MLE などほかのプログラム用に ${a(BINOTE.basicSound.dls, 'DLS 版')}と ${a(BINOTE.basicSound.sf3, 'sf3 版')}も別にダウンロードできます。${a(BINOTE.basicSound.license, 'CC BY 4.0')} なので、出典を書けば自由に使えます（ピアノ Salamander Grand Piano・Alexander Holm・CC BY 3.0、ギター Martin HD28・Jeff Learman・CC0、ほかは EarlGreyPie）。`,
      '<strong>保存</strong>: 曲やサウンドパックのファイルをサーバーに送信しません。お使いの端末のブラウザ内にのみ保存されます。アプリに解析・広告スクリプトは入っていません。ブラウザのデータ削除で消えることがあるため、長く残したい曲はプロジェクト(.mme)ファイルとして保存してください。',
      `<strong>翻訳</strong>: 韓国語以外の翻訳は、人がすべてを確認できていません。誤りや不自然な表現は、${a(BINOTE.issues, 'Issue')}の「翻訳の報告」からお知らせください。`,
    ],
    guide: [
      'ガイドブックに、画面、音の入力、MMLの書き出し、保存形式、ショートカットをまとめています。',
      '今はGitHubリポジトリのガイドブックにつながります。工房で章ごとに読めるガイドは準備中です。',
    ],
    guideButton: 'ガイドブックを読む',
    beta: [
      'BiNoteは新機能を試すために、ベータページを別に運営しています。新しい機能は、ベータページで一定期間試してから正式ページに反映されます。',
      'ベータページには試験中の機能が入っているため、不安定なことがあります。大切な曲はプロジェクト(.mme)ファイルで保存しておいてください。',
      'ベータページと正式ページは保存場所が別です。曲とサウンドパックを移すときは、ファイルで保存してからもう一方で開き直してください。',
      `ベータページで問題を見つけたら、${a(BINOTE.betaIssue, 'ベータの不具合報告')}でお知らせください。`,
    ],
    compat: [
      '一部の楽譜(連符)は、マビノギ(PC版)で正しく再現されないことがあります。マビノギ(PC版)用の複雑な楽譜には、BiNoteの使用をおすすめしません。',
      'マビノギは整数のティックで長さを計算します。マビノギモバイルは分数の長さも受け付け、BiNoteは分数を基準に設計されています。そのため、整数ティックを使うツールでは、一部のMMLでエラーが起きることがあります。',
    ],
    contact: [
      `不具合や翻訳の誤りは${a(BINOTE.issues, 'GitHubのIssue')}でお知らせください。設定の一番下にあるバージョン情報も書いていただけると助かります。サウンドパックのファイルは添付しないでください。`,
      '機能の提案もIssueで受け付けています。コードのプルリクエストは、現在は受け付けていません。',
    ],
    credits: [
      { label: '企画・ゲーム内の実測・QA', value: 'EarlGreyPie' },
      { label: 'コード作成', value: 'Claude' },
      { label: 'コードレビュー', value: 'GPT' },
    ],
    creditsNote: [
      '既存のエディタである3MLE、MabiIcco(mmlTools)のコードは使用していません。動作と機能のみを開発時の参考にしました。',
      `BiNoteは${a(BINOTE.license, 'GNU GPL v3')}(GPL-3.0-only)で公開しています。サウンドパックや楽器名などゲーム資産の権利はネクソンにあります。`,
    ],
  },
  'zh-TW': {
    title: 'BiNote',
    description: 'BiNote 是免安裝、在瀏覽器使用的《瑪奇 Mobile》MML 樂譜編輯器。',
    intro: [
      'BiNote 是《瑪奇 Mobile》用的 MML 樂譜編輯器，可以在鋼琴卷簾或指法譜上寫 MML。',
      '每個和弦聲部都是一條獨立的音軌。可以用多個音色包試聽，也能把 MML 最佳化、分割，以符合遊戲上限（每份樂譜的字數與和弦數）。',
    ],
    facts: [
      { label: '形式', value: '網頁應用程式 + PWA（Windows、iPad、Android）' },
      { label: '輸入', value: '鋼琴卷簾、指法譜' },
      { label: '操作', value: '鍵盤、滑鼠、觸控' },
      { label: '語言', value: '한국어、English、日本語、繁體中文、简体中文' },
      { label: '製作', value: 'EarlGreyPie' },
    ],
    openApp: '正式版',
    openBeta: '測試版',
    storeNote: '正式版與測試版的儲存空間是分開的，歌曲請存成 .mme 檔案再移過去。',
    repo: 'GitHub 儲存庫',
    unofficial:
      '這是<strong>非官方的個人粉絲自製工具</strong>，與 Nexon、《瑪奇 Mobile》無關。遊戲名稱、樂器名稱與聲音的權利屬於 Nexon。',
    sections: {
      beforeStart: '使用前須知',
      guide: '指南',
      beta: '測試版計畫',
      compat: '相容性',
      contact: '問題回報',
      credits: '製作與授權',
    },
    beforeStart: [
      '<strong>音色包</strong>：沒有音色包也能編輯樂譜。若要聽到聲音，請自行取得瑪奇的音色包（.dls）並在應用程式中載入。音色包屬於 Nexon 的資產，BiNote 不附帶，本網站也不散布。',
      `<strong>基本音色 BINOTE BASIC</strong>：沒有音色包時使用的免費基本音色（不是遊戲的聲音；app 內從測試版起提供）。也可另外下載 ${a(BINOTE.basicSound.dls, 'DLS 版')}與 ${a(BINOTE.basicSound.sf3, 'sf3 版')}，在 3MLE 等其他程式中使用。授權為 ${a(BINOTE.basicSound.license, 'CC BY 4.0')}，註明出處即可自由使用（鋼琴 Salamander Grand Piano・Alexander Holm・CC BY 3.0，吉他 Martin HD28・Jeff Learman・CC0，其餘 EarlGreyPie）。`,
      '<strong>儲存位置</strong>：樂曲與音色包檔案不會上傳到任何伺服器，只會保留在你裝置上的瀏覽器中。應用程式沒有分析或廣告腳本。瀏覽器清理資料時可能會刪除它們，想保留的樂曲請儲存為專案（.mme）檔案。',
      `<strong>翻譯</strong>：韓文以外的翻譯尚未完全經過人工檢查。若發現錯誤或不自然的文字，請在 ${a(BINOTE.issues, 'issues')} 中用「翻譯回報」告訴我們。`,
    ],
    guide: [
      '使用指南介紹畫面、輸入音符、匯出 MML、檔案格式與快速鍵。',
      '目前連到 GitHub 儲存庫中的指南。可在工坊中逐章閱讀的指南正在準備中。',
    ],
    guideButton: '閱讀使用指南',
    beta: [
      'BiNote 另外設有測試新功能的測試版頁面。新功能會先在測試版頁面測試一段時間，再加入正式頁面。',
      '測試版頁面有仍在測試中的功能，可能不穩定。重要的樂曲請儲存為專案（.mme）檔案。',
      '測試版頁面與正式頁面的儲存空間是分開的。要移動樂曲與音色包時，請先存成檔案，再到另一邊的頁面開啟。',
      `若在測試版頁面發現問題，請用 ${a(BINOTE.betaIssue, 'Beta bug report')} 回報。`,
    ],
    compat: [
      '部分樂譜（連音）可能無法正確帶到《瑪奇》（PC 版）。不建議用 BiNote 製作給《瑪奇》（PC 版）用的複雜樂譜。',
      '《瑪奇》使用整數 tick。《瑪奇 Mobile》也接受分數長度，BiNote 是以分數為基礎設計的。因此，部分 MML 在使用整數 tick 的工具中可能會出錯。',
    ],
    contact: [
      `問題與翻譯錯誤請在 ${a(BINOTE.issues, 'GitHub issues')} 回報。請附上設定最下方顯示的版本，不要附上音色包檔案。`,
      '也歡迎用 issue 提出功能建議。目前不接受程式碼的 pull request。',
    ],
    credits: [
      { label: '企劃・遊戲實測・QA', value: 'EarlGreyPie' },
      { label: '程式碼', value: 'Claude' },
      { label: '程式碼檢查', value: 'GPT' },
    ],
    creditsNote: [
      'BiNote 沒有使用既有編輯器 3MLE、MabiIcco（mmlTools）的程式碼，只參考了它們的行為與功能。',
      `BiNote 以 ${a(BINOTE.license, 'GNU GPL v3')}（GPL-3.0-only）發布。音色包、樂器名稱等遊戲資產的權利屬於 Nexon。`,
    ],
  },
  'zh-Hans': {
    title: 'BiNote',
    description: 'BiNote 是免安装、在浏览器中使用的《玛奇 Mobile》MML 乐谱编辑器。',
    intro: [
      'BiNote 是《玛奇 Mobile》用的 MML 乐谱编辑器，可以在钢琴卷帘或指法谱上写 MML。',
      '每个和弦声部都是一条单独的音轨。可以用多个音色包试听，也能把 MML 优化、拆分，以符合游戏上限（每份乐谱的字数和和弦数）。',
    ],
    facts: [
      { label: '形式', value: '网页应用 + PWA（Windows、iPad、Android）' },
      { label: '输入', value: '钢琴卷帘、指法谱' },
      { label: '操作', value: '键盘、鼠标、触屏' },
      { label: '语言', value: '한국어、English、日本語、繁體中文、简体中文' },
      { label: '制作', value: 'EarlGreyPie' },
    ],
    openApp: '正式版',
    openBeta: '测试版',
    storeNote: '正式版与测试版的存储空间是分开的，歌曲请保存为 .mme 文件再转移。',
    repo: 'GitHub 仓库',
    unofficial:
      '这是<strong>非官方的个人粉丝制作工具</strong>，与 Nexon 及《玛奇 Mobile》无关。游戏名称、乐器名称和声音的权利归 Nexon 所有。',
    sections: {
      beforeStart: '使用前须知',
      guide: '指南',
      beta: '测试版计划',
      compat: '兼容性',
      contact: '问题反馈',
      credits: '制作与许可',
    },
    beforeStart: [
      '<strong>音色包</strong>：没有音色包也可以编辑乐谱。要听到声音，请自行获取玛奇的音色包（.dls）并在应用中加载。音色包属于 Nexon 的资产，BiNote 不包含，本网站也不分发。',
      `<strong>基本音色 BINOTE BASIC</strong>：没有音色包时使用的免费基本音色（不是游戏的声音；app 内从测试版起提供）。也可另外下载 ${a(BINOTE.basicSound.dls, 'DLS 版')}和 ${a(BINOTE.basicSound.sf3, 'sf3 版')}，在 3MLE 等其他程序中使用。许可为 ${a(BINOTE.basicSound.license, 'CC BY 4.0')}，注明出处即可自由使用（钢琴 Salamander Grand Piano・Alexander Holm・CC BY 3.0，吉他 Martin HD28・Jeff Learman・CC0，其余 EarlGreyPie）。`,
      '<strong>存储位置</strong>：乐曲和音色包文件不会上传到任何服务器，只保存在你设备上的浏览器中。应用没有统计或广告脚本。浏览器清理数据时可能会删除它们，想保留的乐曲请保存为项目（.mme）文件。',
      `<strong>翻译</strong>：韩语以外的翻译尚未完全经过人工检查。如发现错误或不自然的文字，请在 ${a(BINOTE.issues, 'issues')} 中用“翻译反馈”告诉我们。`,
    ],
    guide: [
      '使用指南介绍界面、输入音符、导出 MML、文件格式和快捷键。',
      '目前链接到 GitHub 仓库中的指南。可在工坊中逐章阅读的指南正在准备中。',
    ],
    guideButton: '阅读使用指南',
    beta: [
      'BiNote 另设有测试新功能的测试版页面。新功能会先在测试版页面测试一段时间，再加入正式页面。',
      '测试版页面有仍在测试中的功能，可能不稳定。重要的乐曲请保存为项目（.mme）文件。',
      '测试版页面和正式页面的存储空间是分开的。要转移乐曲和音色包时，请先保存为文件，再到另一边的页面打开。',
      `如在测试版页面发现问题，请用 ${a(BINOTE.betaIssue, 'Beta bug report')} 反馈。`,
    ],
    compat: [
      '部分乐谱（连音）可能无法正确带到《玛奇》（PC 版）。不建议用 BiNote 制作给《玛奇》（PC 版）用的复杂乐谱。',
      '《玛奇》使用整数 tick。《玛奇 Mobile》也接受分数长度，BiNote 是以分数为基础设计的。因此，部分 MML 在使用整数 tick 的工具中可能会出错。',
    ],
    contact: [
      `问题和翻译错误请在 ${a(BINOTE.issues, 'GitHub issues')} 反馈。请附上设置最下方显示的版本，不要附上音色包文件。`,
      '也欢迎用 issue 提出功能建议。目前不接受代码的 pull request。',
    ],
    credits: [
      { label: '策划・游戏实测・QA', value: 'EarlGreyPie' },
      { label: '代码', value: 'Claude' },
      { label: '代码检查', value: 'GPT' },
    ],
    creditsNote: [
      'BiNote 没有使用现有编辑器 3MLE、MabiIcco（mmlTools）的代码，只参考了它们的行为和功能。',
      `BiNote 以 ${a(BINOTE.license, 'GNU GPL v3')}（GPL-3.0-only）发布。音色包、乐器名称等游戏资产的权利归 Nexon 所有。`,
    ],
  },
};
