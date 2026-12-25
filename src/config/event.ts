/**
 * イベント情報の一元管理ファイル。
 * サイト全体の「名称・日時・会場・申込URL・主催/協力/後援/助成・SNS」はここだけを編集します。
 * 同じ情報をほかのファイルに直接書かないでください。
 */

/** 申込受付状況: preparing=準備中 / open=受付中 / closed=受付終了 / finished=開催終了 */
export type EntryStatus = 'preparing' | 'open' | 'closed' | 'finished';

export const entryStatusLabels: Record<EntryStatus, { button: string; short: string; note: string }> = {
  preparing: { button: '申込フォーム準備中', short: '申込準備中', note: '参加申込の受付開始まで、もうしばらくお待ちください。' },
  open: { button: '観覧・参加申込はこちら', short: '参加申込', note: '参加は無料です。Googleフォームからお申し込みください。' },
  closed: { button: '申込受付は終了しました', short: '受付終了', note: '参加申込の受付は終了しました。ご応募ありがとうございました。' },
  finished: { button: '開催は終了しました', short: '開催終了', note: 'ご来場・ご参加ありがとうございました。このサイトはアーカイブとして公開しています。' },
};

export type Org = {
  name: string;
  /** 補足（例: 申請中）。正式決定したらこの行を消すだけでOK */
  note?: string;
  /** 例: "/images/logos/fukutake.webp"（public/ 配下のパス）。無ければ文字のみ表示 */
  logo?: string;
  url?: string;
};

export const event = {
  name: 'OKAYAMA 失敗の日 2027',
  nameEn: 'OKAYAMA SHIPPAI NO HI 2027',
  year: 2027,
  produced: 'Produced by 高梁城南高校',

  copy: {
    main: '失敗が、あたらしい岡山をつくっていく。',
    sub: '失敗を語ろう。挑戦を讃えよう。',
    motto: '失敗おめでとう！',
    concept: ['失敗を、', '語れるまちに。'],
    design: '失敗を祝う、挑戦の祭典。',
  },

  date: {
    iso: '2027-01-31',
    label: '2027.1.31 SUN',
    labelJa: '2027年1月31日（日）',
    start: '13:00',
    end: '17:00',
  },

  venue: {
    name: '山陽新聞本社',
    room: '9階会議室',
    /** 住所: 公式情報で確認できてから入力。空欄なら非表示 */
    address: '',
    /** Googleマップ「共有 > 地図を埋め込む」のiframe src。空欄なら地図は非表示 */
    mapEmbedUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d13127.57243766841!2d133.90465830973142!3d34.6574023169579!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x355407003fcbdbf3%3A0xffc33ab43525b007!2z44ix5bGx6Zm95paw6IGe56S-IOacrOekvg!5e0!3m2!1sja!2sjp!4v1797820806061!5m2!1sja!2sjp',
    /** Googleマップで開くURL。空欄なら下の mapQuery から検索リンクを作る */
    mapUrl: '',
    mapQuery: '山陽新聞社 本社',
    /** 公共交通機関でのアクセス（確認できた文のみ）。空配列なら非表示 */
    transit: [] as string[],
    /** 駐車場情報。空欄なら非表示 */
    parking: '',
  },

  /** 実行委員長（ABOUTに紹介）。写真は public/images/about/ */
  chair: {
    name: '小原 大輝',
    org: '岡山県立高梁城南高校 電気科',
    org2: 'JONANホールディングス株式会社 CCO（最高挑戦責任者 兼 最高共創責任者）',
    role: 'OKAYAMA 失敗の日 実行委員長',
    image: 'images/about/chair.webp',
  },

  fee: '無料',
  audience: '中学生、高校生、大学生、企業経営者、社会人、行政関係者、教育関係者、地域住民など',

  entry: {
    /** ★ 公開前に必ず確認: 添付チラシのQRコード／記載URLと一致していること */
    url: 'https://forms.gle/XrNiZAeqNSivzoLg8',
    status: 'open' as EntryStatus,
  },

  /** 主催・開催協力・後援・助成 */
  organizers: {
    host: [
      { name: 'OKAYAMA 失敗の日 実行委員会', note: '実行委員長 小原大輝' },
      { name: '高梁100challenge（備中高梁会議）' },
    ] as Org[],
    cooperation: [
      { name: '岡山県立高梁城南高等学校', logo: 'images/logos/takahashi-jonan.webp' },
      { name: 'JONANホールディングス株式会社', logo: 'images/logos/jonan-holdings.webp' },
    ] as Org[],
    support: [
      // 正式決定したら note の行を削除してください（「後援が正式決定したので申請中を外して」でOK）
      { name: '株式会社山陽新聞社' },
    ] as Org[],
    grant: [
      { name: '公益財団法人 福武教育文化振興財団', logo: 'images/logos/fukutake.webp' },
    ] as Org[],
  },

  /** SNS（URLを入れたものだけ表示されます） */
  sns: {
    instagram: '',
    x: '',
    facebook: '',
    youtube: '',
    line: '',
  },

  /** OGP（SNSで共有されたときの画像）。1200×630px */
  ogpDefault: 'images/ogp/default.png',
  copyright: '© 2027 OKAYAMA 失敗の日 実行委員会',
};

export const keywords = [
  '商品開発の失敗', '新規事業の失敗', 'チームづくりの失敗', 'テスト・受験の失敗',
  'プレゼンの失敗', 'イベントの失敗', '営業の失敗', 'リーダーシップの失敗',
  '研究の失敗', 'ものづくりの失敗', 'コミュニケーションの失敗', '部活の失敗',
  '進路・キャリア選択の失敗',
];
