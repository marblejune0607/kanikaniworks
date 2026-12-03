type PortfolioWork = {
  title?: string;
  year?: number;
  client?: string;
  format?: string;
  role?: string;
  src?: string;
  poster?: string;
};

// 動画は public/videos/ に置き、src に '/videos/ファイル名.mp4' を指定。
// 上から掲載順。枠を増やすときは配列に項目を追加。
export const verticalWorks: PortfolioWork[] = [
  {
    title: '麗澤大学',
    year: 2024,
    client: '麗澤大学',
    format: 'YouTubeショート動画広告',
    role: '絵コンテ、イラスト、動画編集を担当',
    src: '/videos/reitaku.mp4',
    poster: '/images/portfolio/reitaku.jpg',
  },
  {
    title: "おすすめ屋",
    year: 2024,
    format: "店内用注文手順動画",
    role: "絵コンテ、イラスト、動画編集を担当",
    src: "/videos/osusumeya.mp4",
    poster: "/images/portfolio/osusumeya.jpg",
  },
  {
    title: "鼻・副鼻腔クリニック大宮",
    year: 2020,
    format: "駅構内デジタルサイネージ用広告動画",
    role: "構成、絵コンテ、イラスト、動画編集を担当",
    src: "/videos/hanafukubiku.mp4",
    poster: "/images/portfolio/hanafukubiku.jpg",
  },
];

export const horizontalWorks: PortfolioWork[] = [
  {
    title: '日本取引所',
    year: 2022,
    format: 'ウェブ用動画広告',
    role: '構成、絵コンテ、イラスト、動画編集を担当（コンペにて採用）',
    src: '/videos/jpx.mp4',
    poster: '/images/portfolio/jpx.jpg',
  },
  {
    title: 'ビットコイン',
    year: 2023,
    format: 'ホームページ用説明動画',
    role: '構成、絵コンテ、イラスト、動画編集を担当',
    src: '/videos/bitcoin.mp4',
    poster: '/images/portfolio/bitcoin.jpg',
  },
  {
    title: '海外水質汚染調査ワークショップ',
    year: 2022,
    format: 'ワークショップで上映する動画',
    role: '構成、絵コンテ、イラスト、動画編集を担当',
    src: '/videos/zambia.mp4',
    poster: '/images/portfolio/zambia.jpg',
  },
  {
    title: 'marumaruAR',
    year: 2024,
    format: 'ウェブ用動画広告',
    role: '構成、絵コンテ、イラスト、動画編集を担当',
    src: '/videos/marumaruAR.mp4',
    poster: '/images/portfolio/marumaruAR.jpg',
  },
];

export const cmWorks: PortfolioWork[] = [
  {
    title: 'ドクターシーラボ',
    format: 'CMサイト広告動画',
    role: '構成、絵コンテ、イラスト、動画編集を担当',
    src: '/videos/drcilabo.mp4',
    poster: '/images/portfolio/drcilabo.jpg',
  },
  {
    title: 'ノエビア',
    format: 'CMサイト広告動画',
    role: '構成、絵コンテ、イラスト、動画編集を担当（高コンバージョンを記録）',
    src: '/videos/noevir.mp4',
    poster: '/images/portfolio/noevir.jpg',
  },
  {
    title: 'エスプリライン',
    format: 'CMサイト広告動画',
    role: '構成、絵コンテ、イラスト、動画編集を担当',
    src: '/videos/espritline.mp4',
    poster: '/images/portfolio/espritline.jpg',
  },
  {
    title: 'ロート製薬',
    format: 'CMサイト広告動画',
    role: '構成、絵コンテ、イラスト、動画編集を担当',
    src: '/videos/cellasene.mp4',
    poster: '/images/portfolio/cellasene.jpg',
  },
  {
    title: 'キッズイングリッシュ',
    format: 'CMサイト広告動画',
    role: '構成、絵コンテ、イラスト、動画編集を担当',
    src: '/videos/kidsenglish.mp4',
    poster: '/images/portfolio/kidsenglish.jpg',
  },
  {
    title: 'ピーカボー',
    format: 'CMサイト広告動画',
    role: '構成、絵コンテ、イラスト、動画編集を担当',
    src: '/videos/peakabo.mp4',
    poster: '/images/portfolio/peakabo.jpg',
  },
];

export const career = [
  'ネット広告の配信サイトでCMクリエイターとして5年勤務。構成からシナリオ、絵コンテ、動画編集まで一貫して制作。',
  '博報堂アイ・スタジオでWebデザイナーとして5年勤務。大手クライアントのサイト動画、イラスト、デザインなどを担当。',
  'フリーランスとして15年以上、広告動画を制作。主にAfter Effectsを使用し、会社員時代を含めて200本以上を制作。',
];

export const selectedWorks = [
  'Webサイトのデザイン＆動画：キリン、クノール、大正製薬、ダイハツ、スズキ、カルピスなど',
  '医療系動画：東京大学、京都大学、筑波大学など',
  'Eラーニング：ベネッセ（進路サポート）、労務行政（ハラスメント）',
  '広告動画：KDDI、JCBカード、サンスター、リクルート、SUUMO、JETRO、テーブルマーク、あんしん生命など',
];

// 動画を掲載しない実績。必要に応じて項目を追加。
export const additionalWorks: { title?: string; description: string }[] = [
  { description: '自主制作の4コマ漫画アプリが21万ダウンロードを記録。宝島社から書籍化。' },
    { description: '国家資格：基本情報技術者、初級システムアドミニストレータ' },


];
