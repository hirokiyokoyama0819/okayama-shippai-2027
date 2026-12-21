/**
 * 当日のプログラム。
 * start / end（"13:00" の形式）を入れると、その時刻が表示されます。空欄なら「時刻調整中」と表示されます。
 * 並びは上から順に表示されます。
 */
export type ProgramItem = {
  no: string;
  title: string;
  sub?: string;
  start?: string;
  end?: string;
  /** 詳細へのリンク（サイト内パス）。不要なら省略 */
  link?: { href: string; label: string };
};

export const programNote = 'プログラムは変更になる場合があります';

export const program: ProgramItem[] = [
  { no: '01', title: '大人・企業の失敗発表', link: { href: 'speakers/#adult', label: '大人の登壇者を見る' } },
  { no: '02', title: '学生の失敗発表', sub: '中学生・高校生・大学生', link: { href: 'speakers/#student', label: '学生の登壇者を見る' } },
  { no: '03', title: 'ブース発表', sub: '大人＆学生', link: { href: 'booths/', label: 'ブースを見る' } },
  { no: '04', title: '失敗対話会' },
];
