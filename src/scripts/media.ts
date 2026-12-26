// Plays, pauses and controls every video slot. Nothing makes sound until it is asked to.
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
const phone = matchMedia('(max-width: 639px)');
const hover = matchMedia('(hover: hover)');
const visible = new Map<HTMLElement, number>();
const held = new WeakSet<Element>(); // paused by the visitor, so leave it alone

const videoOf = (s: Element) => s.querySelector<HTMLVideoElement>(':scope > video');
const fmt = (t: number) => `${Math.floor(t / 60)}:${String(Math.floor(t % 60)).padStart(2, '0')}`;

// Videos hosted on Mux. Safari plays the stream itself; other browsers load hls.js the first time one is needed.
const native = navigator.vendor.startsWith('Apple');
const wanted = new WeakSet<HTMLVideoElement>(); // asked to play, and not stopped since
const ready = new WeakMap<HTMLVideoElement, Promise<void>>();
const load = (v: HTMLVideoElement) => {
  const src = `https://stream.mux.com/${v.dataset.mux}.m3u8`;
  if (native) { if (!v.src) v.src = src; return; }
  if (!ready.has(v)) ready.set(v, import('hls.js').then(({ default: Hls }) => {
    if (!Hls.isSupported()) { v.src = src; return; }
    const hls = new Hls({ capLevelToPlayerSize: true, maxBufferLength: 20 });
    let retries = 0;
    hls.on(Hls.Events.ERROR, (_, d) => {
      if (!d.fatal) return;
      if (retries++ > 2) hls.destroy();
      else if (d.type === Hls.ErrorTypes.MEDIA_ERROR) hls.recoverMediaError();
      else hls.loadSource(src);
    });
    hls.loadSource(src);
    hls.attachMedia(v);
  }).catch(() => { ready.delete(v); }));
  return ready.get(v);
};
// Chrome runs long captions off the edge of a tall video, so split them into even lines.
const fold = (text: string) => {
  const goal = text.length / Math.ceil(text.length / 34);
  let line = '';
  const out: string[] = [];
  for (const word of text.split(' ')) {
    if (line && line.length + word.length / 2 > goal) { out.push(line); line = word; } else line = line ? `${line} ${word}` : word;
  }
  return [...out, line].join('\n');
};
const start = (v: HTMLVideoElement) => void v.play().catch(() => {});
const play = (v: HTMLVideoElement) => {
  wanted.add(v);
  if (done(v)) v.currentTime = 0;
  const wait = v.dataset.mux ? load(v) : undefined;
  if (wait) wait.then(() => { if (wanted.has(v)) start(v); }); else start(v);
};
export const stop = (v: HTMLVideoElement) => { wanted.delete(v); v.pause(); };

// Some files run on past the part we want, so a video can end early.
const length = (v: HTMLVideoElement) => Number(v.dataset.end) || v.duration;
const done = (v: HTMLVideoElement) => v.ended || (!!v.dataset.end && v.currentTime >= Number(v.dataset.end) - 0.05);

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
    if (list.includes(s)) { if (v.paused && !done(v)) play(v); }
    else if (!v.paused && (v.muted || (visible.get(s) ?? 0) < 0.1) && s.dataset.mode !== 'hover') stop(v);
    else if (v.paused && v.muted) wanted.delete(v);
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
  if (v?.dataset.mux) { if (!native) void import('hls.js').catch(() => {}); }
  else if (v && v.preload === 'none') v.preload = 'metadata';
  near.unobserve(e.target);
}), { rootMargin: '400px' });

// Only one video is ever heard. When one starts making sound, the others are muted, and players pause.
function hush(except: HTMLVideoElement) {
  document.querySelectorAll<HTMLVideoElement>('video').forEach((o) => {
    if (o === except || o.muted || o.paused) return;
    o.muted = true;
    if (o.closest('.slot')?.getAttribute('data-mode') === 'player') stop(o);
  });
}
document.addEventListener('play', (e) => { const v = e.target as HTMLVideoElement; if (!v.muted) hush(v); }, true);
document.addEventListener('volumechange', (e) => { const v = e.target as HTMLVideoElement; if (!v.muted && !v.paused) hush(v); }, true);

export function withSound(s: Element) {
  const v = videoOf(s);
  if (!v) return;
  document.querySelectorAll<HTMLVideoElement>('.slot > video').forEach((o) => { if (o !== v) { o.muted = true; if (o.closest('.slot')?.getAttribute('data-mode') === 'player') stop(o); } });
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
    } else { held.add(s); stop(v); }
  });
  btn('mute')?.addEventListener('click', () => { v.muted = !v.muted; });
  btn('full')?.addEventListener('click', () => {
    if (document.fullscreenElement) document.exitFullscreen();
    else if (s.requestFullscreen) s.requestFullscreen();
    else (v as any).webkitEnterFullscreen?.();
  });
  const cc = btn('cc');
  if (cc && (v.dataset.mux || v.textTracks[0])) {
    let on = !('burned' in v.dataset);
    const placed = new WeakSet<TextTrack>();
    const apply = () => {
      cc.setAttribute('aria-pressed', String(on));
      const t = v.textTracks[0]; // Mux tracks arrive once the stream loads
      if (!t) return;
      t.mode = on ? 'showing' : 'disabled';
      if (placed.has(t)) return;
      placed.add(t);
      // Keep captions above the control bar at every player size.
      t.addEventListener('cuechange', () => {
        const bar = s.querySelector<HTMLElement>('.ctl')!.offsetHeight, h = s.offsetHeight;
        for (const c of Array.from(t.activeCues ?? []) as VTTCue[]) {
          if (c.text.length > 34 && !c.text.includes('\n')) c.text = fold(c.text);
          const lines = c.text.split('\n').length;
          c.snapToLines = false;
          c.line = Math.max(5, 100 * (1 - (bar + h * 0.065 * lines) / h));
        }
      });
    };
    apply();
    v.textTracks.addEventListener('addtrack', apply);
    cc.addEventListener('click', () => { on = !on; apply(); });
  }
  if (v.dataset.end) v.addEventListener('timeupdate', () => { if (!v.paused && done(v)) stop(v); });
  if (seek) {
    v.addEventListener('timeupdate', () => {
      if (!v.duration) return;
      const p = Math.min(1, v.currentTime / length(v));
      seek.value = String(p * 1000); seek.style.setProperty('--p', p * 100 + '%');
      seek.setAttribute('aria-valuetext', `${fmt(v.currentTime)} of ${fmt(length(v))}`);
      if (time) time.textContent = `${fmt(v.currentTime)} / ${fmt(length(v))}`;
    });
    seek.addEventListener('input', () => { if (v.duration) v.currentTime = (+seek.value / 1000) * length(v); });
  }
  s.addEventListener('play-with-sound', () => withSound(s));
  if (s.dataset.mode === 'hover' && hover.matches) {
    s.addEventListener('pointerenter', () => { if (!reduced.matches && !held.has(s)) play(v); });
    s.addEventListener('pointerleave', () => stop(v));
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
      if (k !== i) { const v = t.querySelector('video'); if (v) { stop(v); v.muted = true; } }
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
