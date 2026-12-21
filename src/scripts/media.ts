// Plays, pauses and controls every video slot. Nothing makes sound until it is asked to.
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
const phone = matchMedia('(max-width: 639px)');
const hover = matchMedia('(hover: hover)');
const visible = new Map<HTMLElement, number>();
const held = new WeakSet<Element>(); // paused by the visitor, so leave it alone

const videoOf = (s: Element) => s.querySelector<HTMLVideoElement>(':scope > video');
const fmt = (t: number) => `${Math.floor(t / 60)}:${String(Math.floor(t % 60)).padStart(2, '0')}`;
const play = (v: HTMLVideoElement) => void v.play().catch(() => {});

const canAutoplay = (s: HTMLElement) => {
  if (reduced.matches || held.has(s)) return false;
  if (s.dataset.mode === 'loop') return true;
  const tile = s.closest<HTMLElement>('[data-tile]');
  return s.dataset.mode === 'player' && !!tile && tile.hasAttribute('data-active');
};

export function settle() {
  let list = [...visible].filter(([s, r]) => r >= 0.4 && canAutoplay(s)).sort((a, b) => b[1] - a[1]).map(([s]) => s);
  if (phone.matches) list = list.slice(0, 1);
  // Someone is listening to something: don't start silent loops over the top on phones.
  const loud = [...document.querySelectorAll<HTMLVideoElement>('.slot > video')].find((v) => !v.paused && !v.muted);
  if (loud && phone.matches) list = [];
  document.querySelectorAll<HTMLElement>('.slot').forEach((s) => {
    const v = videoOf(s);
    if (!v) return;
    if (list.includes(s)) { if (v.paused && !v.ended) play(v); }
    else if (!v.paused && (v.muted || (visible.get(s) ?? 0) < 0.1) && s.dataset.mode !== 'hover') v.pause();
  });
}

const io = new IntersectionObserver((es) => {
  es.forEach((e) => {
    const s = e.target as HTMLElement;
    s.classList.toggle('on', e.isIntersecting);
    if (e.isIntersecting) visible.set(s, e.intersectionRatio); else visible.delete(s);
  });
  settle();
}, { threshold: [0, 0.1, 0.4, 0.7, 1] });

const near = new IntersectionObserver((es) => es.forEach((e) => {
  if (!e.isIntersecting) return;
  const v = videoOf(e.target);
  if (v && v.preload === 'none') v.preload = 'metadata';
  near.unobserve(e.target);
}), { rootMargin: '400px' });

// Only one video is ever heard. When one starts making sound, the others are muted, and players pause.
function hush(except: HTMLVideoElement) {
  document.querySelectorAll<HTMLVideoElement>('video').forEach((o) => {
    if (o === except || o.muted || o.paused) return;
    o.muted = true;
    if (o.closest('.slot')?.getAttribute('data-mode') === 'player') o.pause();
  });
}
document.addEventListener('play', (e) => { const v = e.target as HTMLVideoElement; if (!v.muted) hush(v); }, true);
document.addEventListener('volumechange', (e) => { const v = e.target as HTMLVideoElement; if (!v.muted && !v.paused) hush(v); }, true);

export function withSound(s: Element) {
  const v = videoOf(s);
  if (!v) return;
  document.querySelectorAll<HTMLVideoElement>('.slot > video').forEach((o) => { if (o !== v) { o.muted = true; if (o.closest('.slot')?.getAttribute('data-mode') === 'player') o.pause(); } });
  held.delete(s);
  v.currentTime = 0; v.muted = false; play(v);
}

document.querySelectorAll<HTMLElement>('.slot').forEach((s) => {
  io.observe(s); near.observe(s);
  const v = videoOf(s);
  if (!v) return;
  const btn = (a: string) => s.querySelector<HTMLButtonElement>(`[data-a="${a}"]`);
  const seek = s.querySelector<HTMLInputElement>('.seek');
  const time = s.querySelector('[data-time]');
  const sync = () => {
    s.classList.toggle('playing', !v.paused);
    btn('play')?.setAttribute('aria-label', v.paused ? 'Play' : 'Pause');
    btn('mute')?.setAttribute('aria-pressed', String(!v.muted));
  };
  ['play', 'pause', 'ended', 'volumechange'].forEach((n) => v.addEventListener(n, sync));
  btn('play')?.addEventListener('click', () => {
    if (v.paused) {
      held.delete(s);
      if (s.dataset.mode === 'player' && !s.closest('[data-tile]') && v.currentTime === 0) withSound(s); else play(v);
    } else { held.add(s); v.pause(); }
  });
  btn('mute')?.addEventListener('click', () => { v.muted = !v.muted; });
  btn('full')?.addEventListener('click', () => {
    if (document.fullscreenElement) document.exitFullscreen();
    else if (s.requestFullscreen) s.requestFullscreen();
    else (v as any).webkitEnterFullscreen?.();
  });
  const cc = btn('cc');
  if (cc && v.textTracks[0]) {
    const set = (on: boolean) => { v.textTracks[0].mode = on ? 'showing' : 'hidden'; cc.setAttribute('aria-pressed', String(on)); };
    set(true);
    // Keep captions above the control bar at every player size.
    v.textTracks[0].addEventListener('cuechange', () => {
      const bar = s.querySelector<HTMLElement>('.ctl')!.offsetHeight, h = s.offsetHeight;
      for (const c of Array.from(v.textTracks[0].activeCues ?? []) as VTTCue[]) {
        const lines = c.text.split('\n').length;
        c.snapToLines = false;
        c.line = Math.max(5, 100 * (1 - (bar + h * 0.065 * lines) / h));
      }
    });
    cc.addEventListener('click', () => set(v.textTracks[0].mode !== 'showing'));
  }
  if (seek) {
    v.addEventListener('timeupdate', () => {
      if (!v.duration) return;
      const p = v.currentTime / v.duration;
      seek.value = String(p * 1000); seek.style.setProperty('--p', p * 100 + '%');
      seek.setAttribute('aria-valuetext', `${fmt(v.currentTime)} of ${fmt(v.duration)}`);
      if (time) time.textContent = `${fmt(v.currentTime)} / ${fmt(v.duration)}`;
    });
    seek.addEventListener('input', () => { if (v.duration) v.currentTime = (+seek.value / 1000) * v.duration; });
  }
  s.addEventListener('play-with-sound', () => withSound(s));
  if (s.dataset.mode === 'hover' && hover.matches) {
    s.addEventListener('pointerenter', () => { if (!reduced.matches && !held.has(s)) play(v); });
    s.addEventListener('pointerleave', () => v.pause());
  }
});

// Teaser rows. The active tile follows native scrolling; arrows, keys and clicks move it too.
document.querySelectorAll<HTMLElement>('[data-teasers]').forEach((row) => {
  const track = row.querySelector<HTMLElement>('[data-track]')!;
  const tiles = [...row.querySelectorAll<HTMLElement>('[data-tile]')];
  const [prev, next] = ['prev', 'next'].map((d) => row.querySelector<HTMLButtonElement>(`[data-${d}]`)!);
  let i = 0;
  let pinned = false; // a chosen tile stays chosen until the visitor scrolls the row
  const set = (n: number) => {
    i = Math.max(0, Math.min(tiles.length - 1, n));
    tiles.forEach((t, k) => {
      t.toggleAttribute('data-active', k === i);
      t.querySelectorAll<HTMLElement>('.ctl button, .ctl input').forEach((b) => (b.tabIndex = k === i ? 0 : -1));
      if (k !== i) { const v = t.querySelector('video'); if (v) { v.pause(); v.muted = true; } }
    });
    prev.disabled = i === 0; next.disabled = i === tiles.length - 1;
    settle();
  };
  const go = (n: number) => {
    pinned = true; set(n);
    const t = tiles[i], max = track.scrollWidth - track.clientWidth;
    const pad = parseFloat(getComputedStyle(track).paddingLeft);
    track.scrollTo({ left: Math.min(max, Math.max(0, t.offsetLeft - pad)), behavior: reduced.matches ? 'auto' : 'smooth' });
  };
  ['wheel', 'touchstart', 'pointerdown'].forEach((n) => track.addEventListener(n, () => { pinned = false; }, { passive: true }));
  track.addEventListener('scroll', () => {
    if (pinned) return;
    const max = track.scrollWidth - track.clientWidth;
    const n = max > 0 ? Math.round((track.scrollLeft / max) * (tiles.length - 1)) : 0;
    if (n !== i) set(n);
  }, { passive: true });
  prev.addEventListener('click', () => go(i - 1));
  next.addEventListener('click', () => go(i + 1));
  row.addEventListener('keydown', (e) => {
    if ((e.target as HTMLElement).matches('input')) return;
    if (e.key === 'ArrowRight') { e.preventDefault(); go(i + 1); }
    if (e.key === 'ArrowLeft') { e.preventDefault(); go(i - 1); }
  });
  tiles.forEach((t, k) => t.querySelector('[data-hit]')!.addEventListener('click', () => {
    if (k !== i) go(k);
    withSound(t.querySelector('.slot')!);
  }));
  set(0);
});
