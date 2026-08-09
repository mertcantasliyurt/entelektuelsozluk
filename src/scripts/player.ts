/**
 * Kalıcı oynatıcı mantığı.
 *
 * Oynatıcı DOM'u transition:persist ile korunduğundan bu modül tek kez
 * çalışır ve durumunu kendisi tutar. Sayfa geçişlerinde yalnızca sayfadaki
 * oynat düğmeleri yeniden bağlanır.
 *
 * Bir bölümü çalmak için sayfadaki düğme şu veriyi taşır:
 *   <button data-play data-slug data-title data-audio data-image data-show data-duration>
 * Böylece 165 bölümlük veri istemciye hiç inmez.
 */

export interface Track {
  slug: string;
  title: string;
  audio: string;
  image: string;
  show: 'es' | 'kds';
  duration: number;
}

const LS = {
  progress: 'uzay:progress',
  favs: 'uzay:favorites',
  volume: 'uzay:volume',
  speed: 'uzay:speed',
  last: 'uzay:last',
};

const SPEEDS = [0.75, 1, 1.25, 1.5, 1.75, 2];

// ── Kalıcı küçük durum ──────────────────────────────────────
function readJson<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}
function writeJson(key: string, value: unknown) {
  try { localStorage.setItem(key, JSON.stringify(value)); } catch { /* kota dolu olabilir */ }
}

function fmt(sec: number): string {
  if (!Number.isFinite(sec) || sec < 0) sec = 0;
  const s = Math.floor(sec);
  const h = Math.floor(s / 3600);
  const m = Math.floor((s % 3600) / 60);
  const ss = s % 60;
  return h > 0
    ? `${h}:${String(m).padStart(2, '0')}:${String(ss).padStart(2, '0')}`
    : `${m}:${String(ss).padStart(2, '0')}`;
}

function toast(msg: string) {
  const el = document.getElementById('toast');
  if (!el) return;
  el.textContent = msg;
  el.classList.add('show');
  window.clearTimeout((el as any)._t);
  (el as any)._t = window.setTimeout(() => el.classList.remove('show'), 2600);
}

class Player {
  private audio!: HTMLAudioElement;
  private bar!: HTMLElement;
  private queue: Track[] = [];
  private index = -1;
  private seeking = false;
  private sleepAt: number | null = null;
  private sleepAtEnd = false;
  private sleepTimer = 0;
  private saveTick = 0;

  private progress = readJson<Record<string, number>>(LS.progress, {});
  private favs = new Set<string>(readJson<string[]>(LS.favs, []));

  get current(): Track | undefined { return this.queue[this.index]; }

  init() {
    const bar = document.getElementById('player');
    const audio = document.getElementById('audio') as HTMLAudioElement | null;
    if (!bar || !audio) return;
    this.bar = bar;
    this.audio = audio;

    this.audio.volume = readJson<number>(LS.volume, 1);
    this.audio.playbackRate = readJson<number>(LS.speed, 1);

    this.bindAudio();
    this.bindControls();
    this.bindKeys();
    this.restoreLast();

    // Ses düzeyi ve hız arayüze yansısın.
    (document.getElementById('volume') as HTMLInputElement).value = String(this.audio.volume);
    this.updateSpeedLabel();
  }

  // ── Sayfadaki oynat düğmeleri ─────────────────────────────
  bindPageButtons() {
    document.querySelectorAll<HTMLElement>('[data-play]').forEach((btn) => {
      if (btn.dataset.bound) { this.syncButton(btn); return; }
      btn.dataset.bound = '1';
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        this.playFromButton(btn);
      });
      this.syncButton(btn);
    });

    // Bir kümeyi/listeyi baştan sona çal.
    document.querySelectorAll<HTMLElement>('[data-play-all]').forEach((btn) => {
      if (btn.dataset.bound) return;
      btn.dataset.bound = '1';
      btn.addEventListener('click', () => {
        const scope = btn.closest('[data-playlist]') ?? document;
        const items = [...scope.querySelectorAll<HTMLElement>('[data-play]')];
        if (!items.length) return;
        this.setQueue(items.map(trackFrom), 0);
        this.load(true);
        toast(`${items.length} bölüm sıraya alındı`);
      });
    });

    this.reflectPlaying();
  }

  private playFromButton(btn: HTMLElement) {
    const track = trackFrom(btn);

    // Aynı bölüm zaten yüklüyse düğme oynat/duraklat gibi davransın.
    if (this.current?.slug === track.slug) { this.toggle(); return; }

    // Sıra, düğmenin bulunduğu listeden kurulur: tıklanandan sonrası devam eder.
    const scope = btn.closest('[data-playlist]');
    if (scope) {
      const items = [...scope.querySelectorAll<HTMLElement>('[data-play]')];
      const at = items.indexOf(btn);
      this.setQueue(items.map(trackFrom), Math.max(0, at));
    } else {
      this.setQueue([track], 0);
    }
    this.load(true);
  }

  setQueue(tracks: Track[], index: number) {
    this.queue = tracks;
    this.index = index;
    this.renderQueue();
  }

  /** Bölümü yükleyip verilen saniyeye sarar; çalmayı kullanıcıya bırakır. */
  seekOnLoad(seconds: number) {
    const t = this.current;
    if (!t) return;
    this.bar.dataset.state = 'loading';
    this.audio.src = t.audio;
    const once = () => {
      this.audio.currentTime = seconds;
      this.audio.removeEventListener('loadedmetadata', once);
      this.bar.dataset.state = 'paused';
      this.paintTime();
    };
    this.audio.addEventListener('loadedmetadata', once);
    this.paintMeta();
  }

  // ── Yükleme ve oynatma ────────────────────────────────────
  private load(autoplay: boolean) {
    const t = this.current;
    if (!t) return;

    this.bar.dataset.state = 'loading';
    this.audio.src = t.audio;

    const saved = this.progress[t.slug] ?? 0;
    // Sona 20 sn kalmışsa baştan başlat; yoksa kaldığı yerden.
    const resumeAt = saved > 20 && (!t.duration || saved < t.duration - 20) ? saved : 0;
    if (resumeAt > 0) {
      const once = () => {
        this.audio.currentTime = resumeAt;
        this.audio.removeEventListener('loadedmetadata', once);
      };
      this.audio.addEventListener('loadedmetadata', once);
    }

    this.paintMeta();
    this.renderQueue();
    writeJson(LS.last, { slug: t.slug, at: resumeAt, track: t });

    if (autoplay) {
      this.audio.play().catch(() => {
        // Otomatik oynatma engellenirse hazır durumda bekle.
        this.bar.dataset.state = 'paused';
      });
    } else {
      this.bar.dataset.state = 'ready';
    }
  }

  toggle() {
    if (!this.current) return;
    if (this.audio.paused) this.audio.play().catch(() => {});
    else this.audio.pause();
  }

  next() {
    if (this.index < this.queue.length - 1) { this.index++; this.load(true); }
    else { this.audio.pause(); toast('Sıranın sonundasınız'); }
  }

  prev() {
    // Bölümün başındaysa önceki parçaya, değilse başa sar.
    if (this.audio.currentTime > 4) { this.audio.currentTime = 0; return; }
    if (this.index > 0) { this.index--; this.load(true); }
  }

  seekBy(delta: number) {
    if (!this.current) return;
    this.audio.currentTime = Math.max(0, Math.min(this.audio.duration || 1e9, this.audio.currentTime + delta));
  }

  // ── Olaylar ───────────────────────────────────────────────
  private bindAudio() {
    const a = this.audio;

    a.addEventListener('play', () => { this.bar.dataset.state = 'playing'; this.reflectPlaying(); this.mediaSession(); });
    a.addEventListener('pause', () => { this.bar.dataset.state = 'paused'; this.reflectPlaying(); this.save(); });
    a.addEventListener('waiting', () => { this.bar.dataset.state = 'loading'; });
    a.addEventListener('playing', () => { this.bar.dataset.state = 'playing'; });
    a.addEventListener('ended', () => {
      if (this.current) this.progress[this.current.slug] = 0;
      this.save();
      if (this.sleepAtEnd) { this.clearSleep(); toast('Uyku zamanlayıcı: bölüm bitti'); return; }
      this.next();
    });
    a.addEventListener('error', () => {
      this.bar.dataset.state = 'paused';
      toast('Ses dosyası yüklenemedi. Bağlantınızı kontrol edin.');
    });

    a.addEventListener('timeupdate', () => {
      this.paintTime();
      // Konumu saniyede bir değil, ~5 saniyede bir yaz.
      const now = Date.now();
      if (now - this.saveTick > 5000) { this.saveTick = now; this.save(); }
    });
    a.addEventListener('progress', () => this.paintBuffered());
    a.addEventListener('loadedmetadata', () => { this.paintTime(); this.mediaSession(); });

    window.addEventListener('pagehide', () => this.save());
    document.addEventListener('visibilitychange', () => { if (document.hidden) this.save(); });
  }

  private bindControls() {
    const $ = (id: string) => document.getElementById(id);

    $('btnPlay')?.addEventListener('click', () => this.toggle());
    $('btnNext')?.addEventListener('click', () => this.next());
    $('btnPrev')?.addEventListener('click', () => this.prev());
    $('btnBack')?.addEventListener('click', () => this.seekBy(-15));
    $('btnFwd')?.addEventListener('click', () => this.seekBy(30));

    $('btnClose')?.addEventListener('click', () => {
      this.audio.pause();
      this.save();
      this.bar.dataset.state = 'idle';
      document.body.removeAttribute('data-player');
    });

    // Hız
    $('btnSpeed')?.addEventListener('click', () => {
      const i = SPEEDS.indexOf(this.audio.playbackRate);
      const next = SPEEDS[(i + 1) % SPEEDS.length] ?? 1;
      this.audio.playbackRate = next;
      writeJson(LS.speed, next);
      this.updateSpeedLabel();
    });

    // Ses
    const vol = $('volume') as HTMLInputElement | null;
    vol?.addEventListener('input', () => {
      this.audio.volume = Number(vol.value);
      this.audio.muted = false;
      writeJson(LS.volume, this.audio.volume);
      this.bar.toggleAttribute('data-muted', this.audio.volume === 0);
    });
    $('btnMute')?.addEventListener('click', () => {
      this.audio.muted = !this.audio.muted;
      this.bar.toggleAttribute('data-muted', this.audio.muted || this.audio.volume === 0);
    });

    // Favori
    $('btnFav')?.addEventListener('click', () => {
      const t = this.current;
      if (!t) return;
      this.toggleFav(t.slug);
    });

    // Paneller
    this.bindPanel('btnQueue', 'queuePanel');
    this.bindPanel('btnSleep', 'sleepPanel');

    $('queueClear')?.addEventListener('click', () => {
      this.queue = this.current ? [this.current] : [];
      this.index = this.queue.length ? 0 : -1;
      this.renderQueue();
    });

    document.querySelectorAll<HTMLElement>('[data-sleep]').forEach((btn) => {
      btn.addEventListener('click', () => this.setSleep(btn.dataset.sleep!));
    });

    this.bindSeek();
  }

  private bindPanel(btnId: string, panelId: string) {
    const btn = document.getElementById(btnId);
    const panel = document.getElementById(panelId);
    if (!btn || !panel) return;

    const close = () => { panel.hidden = true; btn.setAttribute('aria-expanded', 'false'); };

    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const open = panel.hidden;
      // Diğer paneli kapat.
      document.querySelectorAll<HTMLElement>('.pb-panel').forEach((p) => { p.hidden = true; });
      document.querySelectorAll('.pb-aux [aria-expanded]').forEach((b) => b.setAttribute('aria-expanded', 'false'));
      panel.hidden = !open;
      btn.setAttribute('aria-expanded', String(open));
    });

    document.addEventListener('click', (e) => {
      if (!panel.hidden && !panel.contains(e.target as any) && e.target !== btn) close();
    });
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape') close(); });
  }

  private bindSeek() {
    const seek = document.getElementById('seek');
    const hover = document.getElementById('seekHover');
    const hoverTime = document.getElementById('seekHoverTime');
    if (!seek) return;

    const ratioAt = (clientX: number) => {
      const r = seek.getBoundingClientRect();
      return Math.max(0, Math.min(1, (clientX - r.left) / r.width));
    };

    const apply = (clientX: number) => {
      const d = this.audio.duration;
      if (!Number.isFinite(d)) return;
      this.audio.currentTime = ratioAt(clientX) * d;
      this.paintTime();
    };

    seek.addEventListener('pointerdown', (e) => {
      this.seeking = true;
      seek.setPointerCapture(e.pointerId);
      apply(e.clientX);
    });
    seek.addEventListener('pointermove', (e) => {
      if (this.seeking) apply(e.clientX);
      const d = this.audio.duration;
      if (hover && hoverTime && Number.isFinite(d)) {
        hover.hidden = false;
        hover.style.left = `${ratioAt(e.clientX) * 100}%`;
        hoverTime.textContent = fmt(ratioAt(e.clientX) * d);
      }
    });
    seek.addEventListener('pointerleave', () => { if (hover) hover.hidden = true; });
    const stop = (e: PointerEvent) => {
      if (!this.seeking) return;
      this.seeking = false;
      try { seek.releasePointerCapture(e.pointerId); } catch { /* zaten bırakılmış */ }
      this.save();
    };
    seek.addEventListener('pointerup', stop);
    seek.addEventListener('pointercancel', stop);

    // Klavye: oklar 5 sn, Home/End uçlara.
    seek.addEventListener('keydown', (e) => {
      const d = this.audio.duration;
      if (!Number.isFinite(d)) return;
      const map: Record<string, () => void> = {
        ArrowRight: () => this.seekBy(5),
        ArrowLeft: () => this.seekBy(-5),
        ArrowUp: () => this.seekBy(30),
        ArrowDown: () => this.seekBy(-30),
        Home: () => { this.audio.currentTime = 0; },
        End: () => { this.audio.currentTime = d - 1; },
      };
      const fn = map[e.key];
      if (!fn) return;
      e.preventDefault();
      fn();
      this.paintTime();
    });
  }

  private bindKeys() {
    document.addEventListener('keydown', (e) => {
      const el = document.activeElement as HTMLElement | null;
      const typing = el instanceof HTMLInputElement || el instanceof HTMLTextAreaElement || el?.isContentEditable;
      if (typing || !this.current) return;
      if (e.metaKey || e.ctrlKey || e.altKey) return;

      switch (e.key) {
        case ' ': case 'k': case 'K':
          e.preventDefault(); this.toggle(); break;
        case 'ArrowRight': if (e.shiftKey) { e.preventDefault(); this.seekBy(30); } break;
        case 'ArrowLeft': if (e.shiftKey) { e.preventDefault(); this.seekBy(-15); } break;
        case 'j': case 'J': e.preventDefault(); this.seekBy(-15); break;
        case 'l': case 'L': e.preventDefault(); this.seekBy(30); break;
        case 'm': case 'M':
          this.audio.muted = !this.audio.muted;
          this.bar.toggleAttribute('data-muted', this.audio.muted);
          break;
        case 'f': case 'F':
          if (this.current) this.toggleFav(this.current.slug);
          break;
      }
    });
  }

  // ── Görsel güncellemeler ──────────────────────────────────
  private paintMeta() {
    const t = this.current;
    if (!t) return;
    const art = document.getElementById('pbArt') as HTMLImageElement;
    const link = document.getElementById('pbLink') as HTMLAnchorElement;

    art.src = t.image || '';
    art.alt = '';
    document.getElementById('pbTitle')!.textContent = t.title;
    document.getElementById('pbShow')!.textContent = t.show === 'es' ? 'Entelektüel Sözlük' : 'Kafamda Deli Sorular';
    link.href = `/bolum/${t.slug}`;

    this.bar.closest('html')?.setAttribute('data-show', t.show);
    document.body.setAttribute('data-player', 'on');

    const fav = document.getElementById('btnFav');
    fav?.setAttribute('aria-pressed', String(this.favs.has(t.slug)));
  }

  private paintTime() {
    const a = this.audio;
    const d = Number.isFinite(a.duration) ? a.duration : (this.current?.duration ?? 0);
    const pct = d > 0 ? (a.currentTime / d) * 100 : 0;

    (document.getElementById('played') as HTMLElement).style.width = `${pct}%`;
    (document.getElementById('knob') as HTMLElement).style.left = `${pct}%`;
    document.getElementById('pbTime')!.textContent = `${fmt(a.currentTime)} / ${fmt(d)}`;

    const seek = document.getElementById('seek');
    seek?.setAttribute('aria-valuenow', String(Math.round(pct)));
    seek?.setAttribute('aria-valuetext', `${fmt(a.currentTime)} / ${fmt(d)}`);

    if ('mediaSession' in navigator && Number.isFinite(d) && d > 0) {
      try {
        navigator.mediaSession.setPositionState({ duration: d, position: Math.min(a.currentTime, d), playbackRate: a.playbackRate });
      } catch { /* bazı tarayıcılar kısıtlar */ }
    }
  }

  private paintBuffered() {
    const a = this.audio;
    if (!a.buffered.length || !Number.isFinite(a.duration)) return;
    const end = a.buffered.end(a.buffered.length - 1);
    (document.getElementById('buffered') as HTMLElement).style.width = `${(end / a.duration) * 100}%`;
  }

  private updateSpeedLabel() {
    const b = document.getElementById('btnSpeed');
    if (!b) return;
    const r = this.audio.playbackRate;
    b.textContent = `${r === 1 ? '1' : String(r).replace('.', ',')}×`;
    b.classList.toggle('on', r !== 1);
  }

  /** Sayfadaki oynat düğmelerinin görünümünü etkin bölüme göre eşitler. */
  private reflectPlaying() {
    const slug = this.current?.slug;
    const playing = !this.audio.paused;
    document.querySelectorAll<HTMLElement>('[data-play]').forEach((b) => {
      const isCur = b.dataset.slug === slug;
      b.classList.toggle('is-current', isCur);
      b.classList.toggle('is-playing', isCur && playing);
      b.setAttribute('aria-label', isCur && playing ? 'Duraklat' : 'Oynat');
    });
  }

  private syncButton(btn: HTMLElement) {
    const slug = btn.dataset.slug!;
    // Yarım kalmış bölümlerde kartta ilerleme göstergesi.
    const saved = this.progress[slug];
    const dur = Number(btn.dataset.duration) || 0;
    if (saved && dur > 0 && saved > 20 && saved < dur - 20) {
      const card = btn.closest('[data-episode-card]') as HTMLElement | null;
      card?.style.setProperty('--played', `${Math.round((saved / dur) * 100)}%`);
      card?.setAttribute('data-resumable', '');
    }
    if (this.favs.has(slug)) btn.closest('[data-episode-card]')?.setAttribute('data-fav', '');
  }

  private renderQueue() {
    const list = document.getElementById('queueList');
    const n = document.getElementById('queueN');
    if (!list || !n) return;

    n.textContent = String(this.queue.length);
    n.hidden = this.queue.length < 2;

    list.innerHTML = '';
    this.queue.forEach((t, i) => {
      const li = document.createElement('li');
      li.className = i === this.index ? 'now' : '';
      li.innerHTML =
        `<span class="qi-title"></span><span class="qi-dur">${fmt(t.duration)}</span>` +
        `<button class="qi-drop" aria-label="Sıradan çıkar">✕</button>`;
      li.querySelector('.qi-title')!.textContent = t.title;

      li.addEventListener('click', (e) => {
        if ((e.target as HTMLElement).classList.contains('qi-drop')) return;
        this.index = i;
        this.load(true);
      });
      li.querySelector('.qi-drop')!.addEventListener('click', (e) => {
        e.stopPropagation();
        this.queue.splice(i, 1);
        if (i < this.index) this.index--;
        else if (i === this.index) { this.index = Math.min(this.index, this.queue.length - 1); this.load(true); }
        this.renderQueue();
      });
      list.append(li);
    });
  }

  // ── Favoriler ─────────────────────────────────────────────
  private toggleFav(slug: string) {
    const on = !this.favs.has(slug);
    if (on) this.favs.add(slug); else this.favs.delete(slug);
    writeJson(LS.favs, [...this.favs]);
    document.getElementById('btnFav')?.setAttribute('aria-pressed', String(on));
    document.querySelectorAll<HTMLElement>(`[data-play][data-slug="${CSS.escape(slug)}"]`).forEach((b) => {
      b.closest('[data-episode-card]')?.toggleAttribute('data-fav', on);
    });
    toast(on ? 'Favorilere eklendi' : 'Favorilerden çıkarıldı');
  }

  // ── Uyku zamanlayıcı ──────────────────────────────────────
  private setSleep(v: string) {
    this.clearSleep();
    document.querySelectorAll('[data-sleep]').forEach((b) => b.classList.remove('active'));

    if (v === '0') { toast('Uyku zamanlayıcı kapatıldı'); return; }
    document.querySelector(`[data-sleep="${v}"]`)?.classList.add('active');

    if (v === 'end') {
      this.sleepAtEnd = true;
      document.getElementById('btnSleep')?.classList.add('on');
      toast('Bölüm bitince duracak');
      return;
    }

    const mins = Number(v);
    this.sleepAt = Date.now() + mins * 60_000;
    document.getElementById('btnSleep')?.classList.add('on');
    const left = document.getElementById('sleepLeft')!;
    left.hidden = false;

    this.sleepTimer = window.setInterval(() => {
      const ms = (this.sleepAt ?? 0) - Date.now();
      if (ms <= 0) {
        this.audio.pause();
        this.clearSleep();
        toast('Uyku zamanlayıcı: duraklatıldı');
        return;
      }
      left.textContent = String(Math.ceil(ms / 60_000));
    }, 1000);

    toast(`${mins} dakika sonra duracak`);
  }

  private clearSleep() {
    window.clearInterval(this.sleepTimer);
    this.sleepAt = null;
    this.sleepAtEnd = false;
    const left = document.getElementById('sleepLeft');
    if (left) { left.hidden = true; left.textContent = ''; }
    document.getElementById('btnSleep')?.classList.remove('on');
    document.querySelectorAll('[data-sleep]').forEach((b) => b.classList.remove('active'));
  }

  // ── Kayıt ve geri yükleme ─────────────────────────────────
  private save() {
    const t = this.current;
    if (!t || !Number.isFinite(this.audio.currentTime)) return;
    this.progress[t.slug] = this.audio.currentTime;

    // Sözlüğü sınırla: en fazla 300 kayıt tutulur.
    const keys = Object.keys(this.progress);
    if (keys.length > 300) for (const k of keys.slice(0, keys.length - 300)) delete this.progress[k];

    writeJson(LS.progress, this.progress);
    writeJson(LS.last, { slug: t.slug, at: this.audio.currentTime, track: t });
  }

  private restoreLast() {
    const last = readJson<{ slug: string; at: number; track: Track } | null>(LS.last, null);
    if (!last?.track?.audio) return;
    // Yalnızca yükle — kullanıcı etkileşimi olmadan çalmaya başlama.
    this.setQueue([last.track], 0);
    this.load(false);
  }

  private mediaSession() {
    if (!('mediaSession' in navigator)) return;
    const t = this.current;
    if (!t) return;

    navigator.mediaSession.metadata = new MediaMetadata({
      title: t.title,
      artist: t.show === 'es' ? 'Entelektüel Sözlük' : 'Kafamda Deli Sorular',
      album: 'Entelektüel Sözlük & Kafamda Deli Sorular',
      artwork: t.image ? [{ src: t.image, sizes: '512x512', type: 'image/jpeg' }] : [],
    });

    const set = (action: MediaSessionAction, handler: () => void) => {
      try { navigator.mediaSession.setActionHandler(action, handler); } catch { /* desteklenmiyor */ }
    };
    set('play', () => this.audio.play());
    set('pause', () => this.audio.pause());
    set('nexttrack', () => this.next());
    set('previoustrack', () => this.prev());
    set('seekbackward', () => this.seekBy(-15));
    set('seekforward', () => this.seekBy(30));
  }
}

function trackFrom(btn: HTMLElement): Track {
  return {
    slug: btn.dataset.slug ?? '',
    title: btn.dataset.title ?? '',
    audio: btn.dataset.audio ?? '',
    image: btn.dataset.image ?? '',
    show: (btn.dataset.show as 'es' | 'kds') ?? 'es',
    duration: Number(btn.dataset.duration) || 0,
  };
}

// ── Tekil örnek ─────────────────────────────────────────────
declare global {
  interface Window { __uzayPlayer?: Player }
}

/**
 * Paylaşılan bağlantıdaki ?t=saniye konumunu uygular.
 * Otomatik çalmayı denemez — tarayıcılar kullanıcı etkileşimi olmadan
 * engeller; bölüm hazır yüklenir ve istenen konuma sarılır.
 */
function applyDeepLink(player: Player) {
  const t = Number(new URLSearchParams(location.search).get('t'));
  if (!Number.isFinite(t) || t <= 0) return;

  const btn = document.querySelector<HTMLElement>('.ep-play[data-play]');
  if (!btn) return;

  const track = trackFrom(btn);
  if (player.current?.slug === track.slug) return;

  player.setQueue([track], 0);
  player.seekOnLoad(t);
}

function boot() {
  if (!window.__uzayPlayer) {
    window.__uzayPlayer = new Player();
    window.__uzayPlayer.init();
  }
  // Her gezinmede yeni sayfanın düğmeleri bağlanır.
  window.__uzayPlayer.bindPageButtons();
  applyDeepLink(window.__uzayPlayer);
}

document.addEventListener('astro:page-load', boot);
