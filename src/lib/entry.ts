import { event, entryStatusLabels } from '../config/event';

/** 申込ボタンの状態を一か所で決める。URL未設定で「受付中」でも無効なリンクは作らない */
export function entryInfo() {
  let status = event.entry.status;
  const url = event.entry.url.trim();
  if (status === 'open' && !url) status = 'preparing';
  const label = entryStatusLabels[status];
  return { status, url, canLink: status === 'open' && !!url, ...label };
}
