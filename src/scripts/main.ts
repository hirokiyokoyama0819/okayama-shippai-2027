// 必要最小限のJavaScript。JSが無くても全情報は読めます。
const header = document.getElementById('site-header');
const drawer = document.getElementById('drawer');
const menuBtn = document.getElementById('menu-btn');
const spEntry = document.getElementById('sp-entry');

// ヘッダー: ファーストビューでは背景になじみ、スクロールで白地に
const isTop = document.body.dataset.page === 'top';
const onScroll = () => {
  header?.classList.toggle('is-solid', window.scrollY > 40);
};
if (isTop) { onScroll(); window.addEventListener('scroll', onScroll, { passive: true }); }

// ハンバーガーメニュー
function setMenu(open: boolean) {
  header?.classList.toggle('is-open', open);
  drawer?.classList.toggle('is-open', open);
  if (drawer) drawer.hidden = !open;
  menuBtn?.setAttribute('aria-expanded', String(open));
  menuBtn?.setAttribute('aria-label', open ? 'メニューを閉じる' : 'メニューを開く');
  document.body.style.overflow = open ? 'hidden' : '';
}
menuBtn?.addEventListener('click', () => setMenu(!header?.classList.contains('is-open')));
drawer?.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => setMenu(false)));
window.addEventListener('keydown', (e) => { if (e.key === 'Escape') setMenu(false); });
window.matchMedia('(min-width: 1020px)').addEventListener('change', (m) => { if (m.matches) setMenu(false); });

// スクロールで現れる演出
const reveals = document.querySelectorAll<HTMLElement>('.reveal, .scribble-host');
if ('IntersectionObserver' in window) {
  const io = new IntersectionObserver((entries) => {
    entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.add('is-in'); io.unobserve(en.target); } });
  }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
  reveals.forEach((el) => io.observe(el));
} else { reveals.forEach((el) => el.classList.add('is-in')); }

// スマホ固定ボタン: 申込セクション・フッターと重ならないよう隠す
if (spEntry && 'IntersectionObserver' in window) {
  const targets = document.querySelectorAll('#entry, .site-footer');
  const state = new Map<Element, boolean>();
  const io2 = new IntersectionObserver((entries) => {
    entries.forEach((en) => state.set(en.target, en.isIntersecting));
    spEntry.classList.toggle('is-hidden', [...state.values()].some(Boolean));
  }, { threshold: 0 });
  targets.forEach((t) => io2.observe(t));
}

// キーワードの横スクロール停止/再生
const kwToggle = document.getElementById('kw-toggle');
const kwRows = document.getElementById('kw-rows');
kwToggle?.addEventListener('click', () => {
  const paused = kwRows?.classList.toggle('is-paused') ?? false;
  kwToggle.setAttribute('aria-pressed', String(paused));
  kwToggle.textContent = paused ? '▶ 再生する' : '❚❚ 止める';
});

// ブースの絞り込み
const filter = document.getElementById('booth-filter');
filter?.addEventListener('click', (e) => {
  const btn = (e.target as HTMLElement).closest<HTMLButtonElement>('button[data-cat]');
  if (!btn) return;
  filter.querySelectorAll('button').forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
  const cat = btn.dataset.cat;
  document.querySelectorAll<HTMLElement>('[data-booth-list] .card').forEach((c) => {
    c.hidden = !(cat === 'all' || c.dataset.cat === cat);
  });
});

// URLコピー
document.querySelectorAll<HTMLButtonElement>('[data-copy]').forEach((b) => {
  b.addEventListener('click', async () => {
    const url = b.dataset.copy || location.href;
    try { await navigator.clipboard.writeText(url); b.textContent = 'コピーしました！'; }
    catch { window.prompt('このURLをコピーしてください', url); }
    setTimeout(() => (b.textContent = 'URLをコピー'), 2000);
  });
});

// 動画: 再生ボタンを押すまで外部サービスを読み込まない
document.querySelectorAll<HTMLButtonElement>('button.video-play[data-embed]').forEach((btn) => {
  btn.addEventListener('click', () => {
    const { embed, id = '', title = '動画', start = '0' } = btn.dataset;
    const ifr = document.createElement('iframe');
    ifr.src = embed === 'youtube'
      ? `https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0${Number(start) > 0 ? `&start=${Number(start)}` : ''}`
      : `https://www.instagram.com/reel/${id}/embed`;
    ifr.title = title;
    ifr.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
    ifr.allowFullscreen = true;
    ifr.referrerPolicy = 'strict-origin-when-cross-origin';
    btn.replaceWith(ifr);
  });
});
