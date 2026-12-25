/**
 * 紹介動画（TOP の「VIDEO」セクション）。
 * 追加・差し替えは、この配列を編集するだけです。空にすればセクションごと非表示になります。
 *  - type: 'youtube' | 'instagram'
 *  - id:   YouTube は watch?v= の後ろの文字列 / Instagram は /reel/ の後ろの文字列
 *  - title: 動画の見出し（必ず内容に合わせて直してください）
 *  - note: 補足（任意）
 */
export type VideoItem = { type: 'youtube' | 'instagram'; id: string; title: string; note?: string };

export const videos: VideoItem[] = [
  { type: 'instagram', id: 'DeylwzqTjUe', title: '失敗の日の動画', note: 'Instagram' },
  { type: 'youtube', id: 'FbC3JCb6zSc', title: '失敗の日の動画', note: 'YouTube' },
  { type: 'youtube', id: '880EKK8jFgY', title: '隠岐島前高校「失敗の日」ダイジェスト', note: '2023年10月13日・島根県立隠岐島前高校' },
];
