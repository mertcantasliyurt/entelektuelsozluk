/**
 * Oyun motoru — eski games.js'ten taşındı.
 *
 * Değişenler: IIFE yerine ESM, global GAMES_DATA yerine içe aktarma,
 * otomatik başlatma yerine rota başına çağrılan startGame().
 * Oyun mantığı ve içeriği olduğu gibi korundu.
 */
import { GAMES_DATA } from './data.js';

/* ============================================================
   GAMES ENGINE v3 — Entelektüel Sözlük
   14 Oyun · Profesyonel UI · Sinematik Animasyonlar
   Particles · Ripple · Screen FX · Combo · XP Sistemi
   ============================================================ */

  var $ = function(s, c) { return (c || document).querySelector(s); };

  /* ─── SVG Icon Library (emoji-free) ─── */
  var IC = {
    brain: '<span class="ic"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2C9.8 2 8 3.8 8 6c0 .5.1 1 .3 1.4C6.4 8 5 9.8 5 12c0 1.5.7 2.8 1.7 3.7C5.7 16.5 5 17.9 5 19.5 5 21.4 6.6 23 8.5 23H12V2z"/><path d="M12 2c2.2 0 4 1.8 4 4 0 .5-.1 1-.3 1.4 1.9.6 3.3 2.4 3.3 4.6 0 1.5-.7 2.8-1.7 3.7 1 .8 1.7 2.2 1.7 3.8 0 1.9-1.6 3.5-3.5 3.5H12V2z"/><path d="M12 8v4"/><path d="M9 12h6"/></svg></span>',
    coffee: '<span class="ic"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M17 8h1a4 4 0 0 1 0 8h-1"/><path d="M3 8h14v9a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V8z"/><line x1="6" y1="2" x2="6" y2="4"/><line x1="10" y1="2" x2="10" y2="4"/><line x1="14" y1="2" x2="14" y2="4"/></svg></span>',
    search: '<span class="ic"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg></span>',
    bolt: '<span class="ic"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg></span>',
    clock: '<span class="ic"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg></span>',
    headphones: '<span class="ic"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M3 18v-6a9 9 0 0 1 18 0v6"/><path d="M21 19a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3z"/><path d="M3 19a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3z"/></svg></span>',
    thought: '<span class="ic"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg></span>',
    puzzle: '<span class="ic"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M4 7h3a2 2 0 0 0 2-2 2 2 0 0 1 4 0 2 2 0 0 0 2 2h3v3a2 2 0 0 1 2 2 2 2 0 0 0 0 4 2 2 0 0 1-2 2H4V7z"/></svg></span>',
    flask: '<span class="ic"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M9 3h6"/><path d="M10 3v7.4L4 20h16l-6-9.6V3"/><path d="M7.5 16h9"/></svg></span>',
    mic: '<span class="ic"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z"/><path d="M19 10v2a7 7 0 0 1-14 0v-2"/><line x1="12" y1="19" x2="12" y2="23"/><line x1="8" y1="23" x2="16" y2="23"/></svg></span>',
    flame: '<span class="ic"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22c4.97 0 7-3.58 7-7 0-4-3-8-7-12-4 4-7 8-7 12 0 3.42 2.03 7 7 7z"/><path d="M12 22c-1.66 0-3-1.34-3-3 0-2 1.5-4 3-6 1.5 2 3 4 3 6 0 1.66-1.34 3-3 3z"/></svg></span>',
    owl: '<span class="ic"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="10" r="3"/><circle cx="15" cy="10" r="3"/><path d="M12 2C7 2 4 6 4 10c0 6 3 12 8 12s8-6 8-12c0-4-3-8-8-8z"/><path d="M12 18v-2"/><circle cx="9" cy="10" r="1" fill="currentColor"/><circle cx="15" cy="10" r="1" fill="currentColor"/></svg></span>',
    sunrise: '<span class="ic"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M17 18a5 5 0 0 0-10 0"/><line x1="12" y1="9" x2="12" y2="2"/><line x1="4.22" y1="10.22" x2="5.64" y2="11.64"/><line x1="1" y1="18" x2="3" y2="18"/><line x1="21" y1="18" x2="23" y2="18"/><line x1="18.36" y1="11.64" x2="19.78" y2="10.22"/><line x1="23" y1="22" x2="1" y2="22"/><polyline points="8 6 12 2 16 6"/></svg></span>',
    bamboo: '<span class="ic"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M8 2v20"/><path d="M16 4v18"/><path d="M6 6h4"/><path d="M6 12h4"/><path d="M6 18h4"/><path d="M14 8h4"/><path d="M14 14h4"/><path d="M2 8c2-2 4-2 6 0"/><path d="M16 6c2-2 4-2 6 0"/></svg></span>',
    fist: '<span class="ic"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M7 20h10a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2H7a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2z"/><path d="M9 7V4a1 1 0 0 1 1-1h0a1 1 0 0 1 1 1v3"/><path d="M13 7V3a1 1 0 0 1 1-1h0a1 1 0 0 1 1 1v4"/><path d="M9 11h6"/></svg></span>',
    rose: '<span class="ic"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M12 5c-2-3-6-3-7 0s1 6 7 11c6-5 8-8 7-11s-5-3-7 0z"/><line x1="12" y1="16" x2="12" y2="22"/><path d="M8 19c1-1 2.5-1.5 4-1.5s3 .5 4 1.5"/></svg></span>',
    rock: '<span class="ic"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M4 18l3-8 5-4 5 2 3 6-2 4z"/><path d="M7 10l5 2 5-2"/></svg></span>',
    cycle: '<span class="ic"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="23 4 23 10 17 10"/><polyline points="1 20 1 14 7 14"/><path d="M3.51 9a9 9 0 0 1 14.85-3.36L23 10"/><path d="M20.49 15a9 9 0 0 1-14.85 3.36L1 14"/></svg></span>',
    herb: '<span class="ic"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22V8"/><path d="M5 12c0-4 3-7 7-7"/><path d="M19 12c0-4-3-7-7-7"/><path d="M3 16c0-3 2.5-6 6-7"/><path d="M21 16c0-3-2.5-6-6-7"/></svg></span>',
    wine: '<span class="ic"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M8 2h8l-1 9a5 5 0 0 1-6 0L8 2z"/><line x1="12" y1="13" x2="12" y2="21"/><line x1="7" y1="21" x2="17" y2="21"/><path d="M8 6h8"/></svg></span>',
    yinyang: '<span class="ic"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M12 2a5 5 0 0 1 0 10 5 5 0 0 0 0 10"/><circle cx="12" cy="7" r="1" fill="currentColor"/><circle cx="12" cy="17" r="1"/></svg></span>',
    wave: '<span class="ic"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M2 6c3-3 5-3 8 0s5 3 8 0"/><path d="M2 12c3-3 5-3 8 0s5 3 8 0"/><path d="M2 18c3-3 5-3 8 0s5 3 8 0"/></svg></span>',
    chat: '<span class="ic"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/></svg></span>',
    tree: '<span class="ic"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3L4 14h5v3H7l5 5 5-5h-2v-3h5L12 3z"/><line x1="12" y1="22" x2="12" y2="17"/></svg></span>',
    path: '<span class="ic"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19L12 5l8 14"/><line x1="6" y1="16" x2="18" y2="16"/><line x1="8" y1="12" x2="16" y2="12"/></svg></span>',
    scale: '<span class="ic"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><line x1="12" y1="3" x2="12" y2="21"/><path d="M5 7l7-4 7 4"/><path d="M3 13l2-6 2 6a3 3 0 0 1-4 0z"/><path d="M17 13l2-6 2 6a3 3 0 0 1-4 0z"/></svg></span>',
    sparkle: '<span class="ic"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2l2.4 7.2L22 12l-7.6 2.8L12 22l-2.4-7.2L2 12l7.6-2.8L12 2z"/></svg></span>',
    palette: '<span class="ic"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10c1.1 0 2-.9 2-2 0-.53-.21-1.01-.55-1.36-.34-.36-.55-.84-.55-1.37 0-1.1.9-2 2-2h2.36C19.86 15.27 22 13 22 10c0-4.42-4.48-8-10-8z"/><circle cx="7.5" cy="11.5" r="1.5" fill="currentColor"/><circle cx="10.5" cy="7.5" r="1.5" fill="currentColor"/><circle cx="15" cy="7.5" r="1.5" fill="currentColor"/></svg></span>',
    frame: '<span class="ic"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"/><rect x="6" y="6" width="12" height="12" rx="1" ry="1"/></svg></span>',
    hourglass: '<span class="ic"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M6 2h12"/><path d="M6 22h12"/><path d="M7 2v4l5 6-5 6v4"/><path d="M17 2v4l-5 6 5 6v4"/></svg></span>',
    robot: '<span class="ic"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="8" width="16" height="12" rx="3"/><circle cx="9" cy="14" r="1.5" fill="currentColor"/><circle cx="15" cy="14" r="1.5" fill="currentColor"/><line x1="12" y1="4" x2="12" y2="8"/><circle cx="12" cy="3" r="1"/><path d="M1 14h3"/><path d="M20 14h3"/></svg></span>',
    mirror: '<span class="ic"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><ellipse cx="12" cy="10" rx="6" ry="8"/><line x1="12" y1="18" x2="12" y2="22"/><line x1="8" y1="22" x2="16" y2="22"/></svg></span>',
    door: '<span class="ic"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="2" width="14" height="20" rx="2"/><circle cx="15" cy="12" r="1" fill="currentColor"/><path d="M9 22V2"/></svg></span>',
    ruler: '<span class="ic"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M4 20L20 4l-4-1L4 20z"/><line x1="4" y1="20" x2="20" y2="20"/><line x1="4" y1="20" x2="4" y2="4"/></svg></span>',
    books: '<span class="ic"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg></span>',
    target: '<span class="ic"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/></svg></span>',
    trophy: '<span class="ic"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9H3V5h3"/><path d="M18 9h3V5h-3"/><path d="M6 5h12v7a6 6 0 0 1-12 0V5z"/><line x1="12" y1="17" x2="12" y2="20"/><path d="M8 20h8"/></svg></span>',
    star: '<span class="ic"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg></span>',
    check: '<span class="ic"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M9 12l2 2 4-4"/></svg></span>',
    heart: '<span class="ic"><svg viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" stroke-width="1.5"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg></span>',
    heartEmpty: '<span class="ic" style="opacity:.3"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg></span>',
    thumbUp: '<span class="ic"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M14 9V5a3 3 0 0 0-3-3l-4 9v11h11.28a2 2 0 0 0 2-1.7l1.38-9a2 2 0 0 0-2-2.3H14z"/><path d="M7 22H4a2 2 0 0 1-2-2v-7a2 2 0 0 1 2-2h3"/></svg></span>',
    thumbDown: '<span class="ic"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M10 15V19a3 3 0 0 0 3 3l4-9V2H5.72a2 2 0 0 0-2 1.7l-1.38 9a2 2 0 0 0 2 2.3H10z"/><path d="M17 2h2.67A2.31 2.31 0 0 1 22 4v7a2.31 2.31 0 0 1-2.33 2H17"/></svg></span>',
    calendar: '<span class="ic"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg></span>',
    squareGrid: '<span class="ic"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="2"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="12" y1="3" x2="12" y2="21"/></svg></span>',
    bulb: '<span class="ic"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M9 18h6"/><path d="M10 22h4"/><path d="M12 2a7 7 0 0 0-4 12.7V17h8v-2.3A7 7 0 0 0 12 2z"/></svg></span>',
    chain: '<span class="ic"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/></svg></span>',
    cards: '<span class="ic"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="4" width="14" height="18" rx="2"/><path d="M16 4l4 2v14l-4 2"/></svg></span>',
    smiley: '<span class="ic"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M8 14s1.5 2 4 2 4-2 4-2"/><circle cx="9" cy="9" r="1" fill="currentColor"/><circle cx="15" cy="9" r="1" fill="currentColor"/></svg></span>',
    thinking: '<span class="ic"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M8 15s1.5 1 4 1 4-1 4-1"/><circle cx="9" cy="9" r="1" fill="currentColor"/><circle cx="15" cy="9" r="1" fill="currentColor"/><path d="M16 5c1 1 1 2 0 3"/></svg></span>',
    devil: '<span class="ic"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M8 14s1.5 2 4 2 4-2 4-2"/><circle cx="9" cy="10" r="1" fill="currentColor"/><circle cx="15" cy="10" r="1" fill="currentColor"/><path d="M5 4l3 3"/><path d="M19 4l-3 3"/></svg></span>',
    dotGreen: '<span class="ic" style="color:#22c55e"><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="8" fill="currentColor"/></svg></span>',
    dotYellow: '<span class="ic" style="color:#eab308"><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="8" fill="currentColor"/></svg></span>',
    dotBlack: '<span class="ic" style="color:#666"><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="8" fill="currentColor"/></svg></span>',
    clipboard: '<span class="ic"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/><rect x="8" y="2" width="8" height="4" rx="1" ry="1"/></svg></span>',
    alarm: '<span class="ic"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="13" r="8"/><path d="M12 9v4l2 2"/><path d="M5 3L2 6"/><path d="M22 6l-3-3"/></svg></span>',
    temple: '<span class="ic"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M3 21h18"/><path d="M5 21V10l7-7 7 7v11"/><line x1="9" y1="21" x2="9" y2="14"/><line x1="15" y1="21" x2="15" y2="14"/></svg></span>',
    masks: '<span class="ic"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M2 8c0-3 3-6 7-6s7 3 7 6-3 5-7 5-7-2-7-5z"/><path d="M5.5 8a1 1 0 1 0 0-1"/><path d="M12.5 8a1 1 0 1 0 0-1"/><path d="M7 11s1 1 2 1 2-1 2-1"/><path d="M10 8c0-3 3-6 7-6s7 3 7 6-3 5-7 5"/><path d="M17.5 8a1 1 0 1 0 0-1"/><path d="M15 11s1-1 2-1 2 1 2 1"/></svg></span>',
    curious: '<span class="ic"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="3"/><path d="M12 5v2"/><path d="M12 17v2"/><path d="M5 12h2"/><path d="M17 12h2"/></svg></span>',
    leaf: '<span class="ic"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M17 8C8 10 5.9 16.2 3.8 19.2c-.3.4 0 .8.5.8C12 20 17 15 17 8z"/><path d="M6 15c4-3 7-5 11-7"/></svg></span>',
    flex: '<span class="ic"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z"/><line x1="4" y1="22" x2="4" y2="15"/></svg></span>'
  };
  var $$ = function(s, c) { return [].slice.call((c || document).querySelectorAll(s)); };
  var prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var today = function() { var d = new Date(); return d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate(); };

  /* ═══════ STORAGE ═══════ */
  var Storage = {
    get: function(k) { try { return JSON.parse(localStorage.getItem(k)); } catch(e) { return null; } },
    set: function(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch(e) {} },
    todayKey: function(p) { return p + '_' + today(); }
  };

  /* ═══════ XP SİSTEMİ ═══════ */
  var XP = {
    key: 'es_games_xp',
    get: function() { return Storage.get(this.key) || { total: 0, level: 1 }; },
    add: function(amount) {
      var d = this.get();
      d.total += amount;
      d.level = Math.floor(d.total / 100) + 1;
      Storage.set(this.key, d);
      this.showPopup(amount, d);
      this.updateBadge(d);
      return d;
    },
    showPopup: function(amount, d) {
      var el = document.createElement('div');
      el.className = 'xp-popup';
      el.innerHTML = '<span class="xp-amount">+' + amount + ' XP</span>';
      var m = $('.game-modal-inner');
      if (m) { m.appendChild(el); setTimeout(function() { if (el.parentNode) el.parentNode.removeChild(el); }, 1500); }
    },
    updateBadge: function(d) {
      var el = $('#xpBadge');
      if (el) {
        el.innerHTML = '<span class="xp-level">Lv.' + d.level + '</span><div class="xp-bar-mini"><div class="xp-bar-fill" style="width:' + (d.total % 100) + '%"></div></div>';
      }
    },
    getLevelTitle: function(lv) {
      var titles = ['Çırak','Öğrenci','Düşünür','Bilge','Filozof','Üstat','Dahi','Efsane'];
      return titles[Math.min(lv - 1, titles.length - 1)];
    }
  };

  /* ═══════ COMBO SİSTEMİ ═══════ */
  var Combo = {
    count: 0, best: 0,
    reset: function() { this.count = 0; },
    hit: function() {
      this.count++;
      if (this.count > this.best) this.best = this.count;
      if (this.count >= 3) this.showCombo();
      return this.count;
    },
    miss: function() { this.count = 0; },
    showCombo: function() {
      var el = document.createElement('div');
      el.className = 'combo-popup';
      var fire = this.count >= 7 ? IC.flame+IC.flame+IC.flame : this.count >= 5 ? IC.flame+IC.flame : IC.flame;
      el.innerHTML = fire + ' <strong>' + this.count + 'x</strong> Kombo!';
      var m = $('.game-modal-inner');
      if (m) { m.appendChild(el); setTimeout(function() { if (el.parentNode) el.parentNode.removeChild(el); }, 1200); }
    },
    getMultiplier: function() {
      if (this.count >= 7) return 3;
      if (this.count >= 5) return 2.5;
      if (this.count >= 3) return 2;
      return 1;
    }
  };

  /* ═══════ STREAK ═══════ */
  var Streak = {
    key: 'es_games_streak',
    update: function() {
      var d = Storage.get(this.key) || { count: 0, lastDate: '' };
      var t = today();
      if (d.lastDate === t) return d.count;
      var y = new Date(); y.setDate(y.getDate() - 1);
      var ys = y.getFullYear()+'-'+(y.getMonth()+1)+'-'+y.getDate();
      d.count = d.lastDate === ys ? d.count + 1 : 1;
      d.lastDate = t;
      Storage.set(this.key, d);
      this.render(d.count);
      return d.count;
    },
    render: function(n) {
      var el = $('#streakCount'); if (el) el.textContent = n || 0;
      var b = $('#streakBanner'); if (b && n > 0) b.style.display = '';
      XP.updateBadge(XP.get());
    },
    init: function() {
      var d = Storage.get(this.key) || { count: 0, lastDate: '' };
      var t = today();
      var y = new Date(); y.setDate(y.getDate() - 1);
      var ys = y.getFullYear()+'-'+(y.getMonth()+1)+'-'+y.getDate();
      if (d.lastDate !== t && d.lastDate !== ys) d.count = 0;
      this.render(d.count);
    },
    getData: function() {
      return Storage.get(this.key) || { count: 0, lastDate: '' };
    }
  };

  /* ═══════ PARTICLES / CONFETTI (Enhanced) ═══════ */
  var Particles = {
    canvas: null, ctx: null, particles: [], raf: null,
    init: function(container) {
      if (prefersReducedMotion) return;
      if (this.canvas) this.destroy();
      this.canvas = document.createElement('canvas');
      this.canvas.className = 'particles-canvas';
      this.canvas.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;pointer-events:none;z-index:5;';
      container.style.position = 'relative';
      container.insertBefore(this.canvas, container.firstChild);
      this.ctx = this.canvas.getContext('2d');
      this.resize();
      this.particles = [];
    },
    resize: function() {
      if (!this.canvas) return;
      this.canvas.width = this.canvas.offsetWidth;
      this.canvas.height = this.canvas.offsetHeight;
    },
    confetti: function(count) {
      if (!this.ctx) return;
      this.resize();
      var colors = ['#E8853A','#5E8A65','#3B82F6','#EF4444','#F59E0B','#8B5CF6','#EC4899','#10B981','#06B6D4','#D946EF'];
      var shapes = ['rect','circle','triangle'];
      for (var i = 0; i < (count || 80); i++) {
        this.particles.push({
          x: this.canvas.width / 2 + (Math.random() - 0.5) * 300,
          y: this.canvas.height * 0.4,
          vx: (Math.random() - 0.5) * 14,
          vy: -Math.random() * 18 - 4,
          size: Math.random() * 8 + 3,
          color: colors[Math.floor(Math.random() * colors.length)],
          shape: shapes[Math.floor(Math.random() * shapes.length)],
          rotation: Math.random() * 360,
          rotSpeed: (Math.random() - 0.5) * 12,
          gravity: 0.35,
          life: 1,
          decay: 0.006 + Math.random() * 0.006
        });
      }
      if (!this.raf) this.animate();
    },
    float: function(count) {
      if (!this.ctx) return;
      this.resize();
      for (var i = 0; i < (count || 20); i++) {
        this.particles.push({
          x: Math.random() * this.canvas.width,
          y: this.canvas.height + Math.random() * 50,
          vx: (Math.random() - 0.5) * 0.8,
          vy: -Math.random() * 1.2 - 0.3,
          size: Math.random() * 4 + 1,
          color: 'rgba(232,133,58,' + (Math.random() * 0.25 + 0.05) + ')',
          shape: 'circle',
          rotation: 0, rotSpeed: 0, gravity: 0,
          life: 1, decay: 0.001 + Math.random() * 0.002
        });
      }
      if (!this.raf) this.animate();
    },
    stars: function(count) {
      if (!this.ctx) return;
      this.resize();
      for (var i = 0; i < (count || 30); i++) {
        this.particles.push({
          x: Math.random() * this.canvas.width,
          y: Math.random() * this.canvas.height,
          vx: 0, vy: 0, size: Math.random() * 2.5 + 0.5,
          color: 'rgba(255,255,255,' + (Math.random() * 0.5 + 0.3) + ')',
          shape: 'circle', rotation: 0, rotSpeed: 0, gravity: 0,
          life: 1, decay: 0.003 + Math.random() * 0.004,
          pulse: Math.random() * Math.PI * 2
        });
      }
      if (!this.raf) this.animate();
    },
    animate: function() {
      var self = this;
      if (!this.ctx || !this.canvas) return;
      this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
      this.particles = this.particles.filter(function(p) {
        p.vy += p.gravity;
        p.x += p.vx;
        p.y += p.vy;
        p.rotation += p.rotSpeed;
        p.life -= p.decay;
        if (p.pulse !== undefined) p.pulse += 0.05;
        if (p.life <= 0) return false;
        self.ctx.save();
        self.ctx.translate(p.x, p.y);
        self.ctx.rotate(p.rotation * Math.PI / 180);
        var alpha = p.pulse !== undefined ? p.life * (0.5 + 0.5 * Math.sin(p.pulse)) : p.life;
        self.ctx.globalAlpha = alpha;
        self.ctx.fillStyle = p.color;
        if (p.shape === 'circle') {
          self.ctx.beginPath();
          self.ctx.arc(0, 0, p.size, 0, Math.PI * 2);
          self.ctx.fill();
        } else if (p.shape === 'triangle') {
          self.ctx.beginPath();
          self.ctx.moveTo(0, -p.size);
          self.ctx.lineTo(-p.size, p.size);
          self.ctx.lineTo(p.size, p.size);
          self.ctx.closePath();
          self.ctx.fill();
        } else {
          self.ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size);
        }
        self.ctx.restore();
        return true;
      });
      if (this.particles.length > 0) {
        this.raf = requestAnimationFrame(function() { self.animate(); });
      } else {
        this.raf = null;
      }
    },
    destroy: function() {
      if (this.raf) cancelAnimationFrame(this.raf);
      this.raf = null; this.particles = [];
      if (this.canvas && this.canvas.parentNode) this.canvas.parentNode.removeChild(this.canvas);
      this.canvas = null; this.ctx = null;
    }
  };

  /* ═══════ FX — Visual Effects System ═══════ */
  var FX = {
    ripple: function(e) {
      var btn = e.currentTarget || e.target;
      var r = document.createElement('span');
      r.className = 'fx-ripple';
      var rect = btn.getBoundingClientRect();
      var sz = Math.max(rect.width, rect.height) * 2;
      r.style.cssText = 'width:'+sz+'px;height:'+sz+'px;left:'+(e.clientX-rect.left-sz/2)+'px;top:'+(e.clientY-rect.top-sz/2)+'px;';
      btn.style.position = 'relative'; btn.style.overflow = 'hidden';
      btn.appendChild(r);
      setTimeout(function() { if (r.parentNode) r.parentNode.removeChild(r); }, 600);
    },
    shake: function(el) { if (prefersReducedMotion) return; el.classList.add('fx-shake'); setTimeout(function() { el.classList.remove('fx-shake'); }, 500); },
    bounce: function(el) { if (prefersReducedMotion) return; el.classList.add('fx-bounce'); setTimeout(function() { el.classList.remove('fx-bounce'); }, 600); },
    pulse: function(el) { if (prefersReducedMotion) return; el.classList.add('fx-pulse-glow'); setTimeout(function() { el.classList.remove('fx-pulse-glow'); }, 1000); },
    pop: function(el) { el.classList.add('fx-pop'); setTimeout(function() { el.classList.remove('fx-pop'); }, 400); },
    slideIn: function(el, delay) {
      el.style.opacity = '0'; el.style.transform = 'translateY(20px)';
      setTimeout(function() {
        el.style.transition = 'all 0.5s cubic-bezier(0.34, 1.56, 0.64, 1)';
        el.style.opacity = '1'; el.style.transform = 'translateY(0)';
      }, delay || 0);
    },
    flash: function(el, color) {
      el.style.boxShadow = '0 0 30px ' + (color || 'rgba(232,133,58,0.5)') + ', inset 0 0 30px ' + (color || 'rgba(232,133,58,0.1)');
      setTimeout(function() { el.style.boxShadow = ''; }, 800);
    },
    counter: function(el, target, duration) {
      var start = 0, startTime = null;
      duration = duration || 1000;
      function tick(ts) {
        if (!startTime) startTime = ts;
        var p = Math.min((ts - startTime) / duration, 1);
        var eased = 1 - Math.pow(1 - p, 3);
        el.textContent = Math.round(eased * target);
        if (p < 1) requestAnimationFrame(tick);
      }
      requestAnimationFrame(tick);
    },
    typewriter: function(el, text, speed, cb) {
      var i = 0; speed = speed || 35;
      el.textContent = '';
      var iv = setInterval(function() {
        el.textContent += text[i]; i++;
        if (i >= text.length) { clearInterval(iv); if (cb) cb(); }
      }, speed);
      Modal._intervals.push(iv);
      return iv;
    },
    screenFlash: function(color) {
      if (prefersReducedMotion) return;
      var f = document.createElement('div');
      f.className = 'fx-screen-flash';
      f.style.background = color || 'rgba(34,197,94,0.15)';
      var m = $('.game-modal-inner');
      if (m) { m.appendChild(f); setTimeout(function() { if (f.parentNode) f.parentNode.removeChild(f); }, 500); }
    }
  };

  /* ═══════ GAME HEADER BUILDER ═══════ */
  function gameHeader(icon, title, stats, gradient) {
    var st = '';
    if (stats) {
      stats.forEach(function(s) {
        st += '<div class="gh-stat"><span class="gh-stat-val">' + s.val + '</span><span class="gh-stat-lbl">' + s.lbl + '</span></div>';
      });
    }
    return '<div class="game-hdr" style="background:' + (gradient || 'linear-gradient(135deg,var(--es),#d47020)') + '">' +
      '<div class="gh-left"><span class="gh-icon">' + icon + '</span><span class="gh-title">' + title + '</span></div>' +
      (st ? '<div class="gh-stats">' + st + '</div>' : '') + '</div>';
  }

  /* ═══════ RESULT SCREEN BUILDER ═══════ */
  function resultScreen(opts) {
    var badge = opts.score >= (opts.max * 0.8) ? IC.trophy : opts.score >= (opts.max * 0.5) ? IC.star : IC.flex;
    var rank = opts.score >= (opts.max * 0.8) ? 'Harika!' : opts.score >= (opts.max * 0.5) ? 'İyi!' : 'Devam Et!';
    // XP kazanımı
    var xpGain = Math.round((opts.score / (opts.max || 1)) * 50) + 10;
    if (opts.isRecord) xpGain += 25;
    var xpData = XP.add(xpGain);
    var lvTitle = XP.getLevelTitle(xpData.level);
    return '<div class="result-screen">' +
      '<div class="rs-badge">' + badge + '</div>' +
      '<h2 class="rs-rank">' + rank + '</h2>' +
      '<div class="rs-score-ring"><span class="rs-score-num" id="' + opts.id + '">0</span>' +
      (opts.max ? '<span class="rs-score-max">/ ' + opts.max + '</span>' : '') + '</div>' +
      '<div class="rs-xp"><span class="rs-xp-gain">+' + xpGain + ' XP</span> · <span class="rs-xp-level">' + lvTitle + ' (Lv.' + xpData.level + ')</span>' +
      '<div class="rs-xp-bar"><div class="rs-xp-fill" style="width:' + (xpData.total % 100) + '%"></div></div></div>' +
      (opts.extra || '') +
      (opts.isRecord ? '<div class="rs-record"><span class="rs-record-badge">' + IC.trophy + '</span> Yeni Rekor!</div>' : '') +
      (opts.sub ? '<p class="rs-sub">' + opts.sub + '</p>' : '') +
      '<div class="rs-actions">' +
      '<button class="game-btn game-btn-primary fx-ripple-wrap" id="' + opts.retryId + '">Tekrar Oyna</button>' +
      '</div></div>';
  }

  /* ═══════ MODAL (Enhanced) ═══════ */
  var Modal = {
    el: null, content: null, _timer: null, _timeout: null, _keyH: null, _intervals: [], _docListeners: [],
    init: function() {
      this.el = $('#gameModal');
      this.content = $('#gameModalContent');
      if (!this.el) return;
      var self = this;
      $('#gameModalClose').addEventListener('click', function() { self.close(); });
      this.el.addEventListener('click', function(e) { if (e.target === self.el) self.close(); });
      document.addEventListener('keydown', function(e) { if (e.key === 'Escape' && self.el.classList.contains('active')) self.close(); });
    },
    open: function(html, theme) {
      // Clean up previous state before opening new content
      if (this._keyH) { document.removeEventListener('keydown', this._keyH); this._keyH = null; }
      this._intervals.forEach(function(iv) { clearInterval(iv); });
      this._intervals = [];
      this._docListeners.forEach(function(l) { document.removeEventListener(l.type, l.fn); });
      this._docListeners = [];
      if (this._timer) { clearInterval(this._timer); this._timer = null; }

      this.content.innerHTML = html;
      this.el.classList.add('active');
      if (theme) this.el.setAttribute('data-theme', theme);
      else this.el.removeAttribute('data-theme');
      document.body.style.overflow = 'hidden';
      var fab = $('#recommendFab'); if (fab) fab.style.display = 'none';
      var nav = $('.nav'); if (nav) nav.style.display = 'none';
    },
    addDocListener: function(type, fn) {
      document.addEventListener(type, fn);
      this._docListeners.push({ type: type, fn: fn });
    },
    close: function() {
      this.el.classList.remove('active');
      this.el.removeAttribute('data-theme');
      document.body.style.overflow = '';
      this.content.innerHTML = '';
      var fab = $('#recommendFab'); if (fab) fab.style.display = '';
      var nav = $('.nav'); if (nav) nav.style.display = '';
      if (this._timer) { clearInterval(this._timer); this._timer = null; }
      if (this._timeout) { clearTimeout(this._timeout); this._timeout = null; }
      this._intervals.forEach(function(iv) { clearInterval(iv); });
      this._intervals = [];
      this._docListeners.forEach(function(l) { document.removeEventListener(l.type, l.fn); });
      this._docListeners = [];
      Particles.destroy();
      if (this._keyH) { document.removeEventListener('keydown', this._keyH); this._keyH = null; }
    },
    safeRun: function(fn) {
      try { fn(); }
      catch(e) { console.error('Game error:', e); this.close(); }
    }
  };

  /* ═══════════════════════════════════════════
     1. FİLOZOF RUHU — Sinematik Kişilik Testi
     ═══════════════════════════════════════════ */
  var FilozofTest = {
    scores: {}, step: 0,
    start: function() { this.scores = {}; this.step = 0; this.showQ(); },
    showQ: function() {
      var q = GAMES_DATA.filozofTest.questions[this.step];
      var total = GAMES_DATA.filozofTest.questions.length;
      var pct = Math.round((this.step / total) * 100);

      var html = gameHeader(IC.brain, 'Filozof Ruhu', [
        { val: (this.step + 1) + '/' + total, lbl: 'Soru' }
      ], 'linear-gradient(135deg,#8B5CF6,#6D28D9)');

      html += '<div class="fz-test">' +
        '<div class="fz-bg-emoji" aria-hidden="true">' + q.bg + '</div>' +
        '<div class="fz-progress-bar"><div class="fz-progress-fill" style="width:' + pct + '%"></div></div>' +
        '<p class="fz-scenario" id="fzScen"></p>' +
        '<div class="fz-options" id="fzOpts">';
      for (var j = 0; j < q.options.length; j++) {
        html += '<button class="fz-option fz-opt-hidden" data-idx="' + j + '">' +
          '<span class="fz-opt-letter">' + String.fromCharCode(65 + j) + '</span>' +
          '<span class="fz-opt-text">' + q.options[j].text + '</span>' +
          '<span class="fz-opt-arrow">→</span></button>';
      }
      html += '</div></div>';
      Modal.open(html, 'filozof');

      Particles.init($('.game-modal-inner'));
      Particles.float(12);

      FX.typewriter($('#fzScen'), q.scenario, 28, function() {
        $$('.fz-option').forEach(function(opt, i) {
          setTimeout(function() { opt.classList.remove('fz-opt-hidden'); opt.classList.add('fz-opt-show'); }, i * 100);
        });
      });

      var self = this;
      $$('.fz-option').forEach(function(btn) {
        btn.addEventListener('click', function(e) {
          FX.ripple(e);
          $$('.fz-option').forEach(function(o) { o.classList.add('fz-opt-fade'); o.style.pointerEvents = 'none'; });
          this.classList.remove('fz-opt-fade');
          this.classList.add('fz-opt-selected');
          var idx = parseInt(this.getAttribute('data-idx'));
          setTimeout(function() { self.select(idx); }, 500);
        });
      });
    },
    select: function(idx) {
      var q = GAMES_DATA.filozofTest.questions[this.step];
      var sc = q.options[idx].scores;
      for (var k in sc) this.scores[k] = (this.scores[k] || 0) + sc[k];
      this.step++;
      if (this.step < GAMES_DATA.filozofTest.questions.length) this.showQ();
      else this.result();
    },
    result: function() {
      var mk = '', mv = 0;
      for (var k in this.scores) if (this.scores[k] > mv) { mv = this.scores[k]; mk = k; }
      var r = GAMES_DATA.filozofTest.results[mk] || GAMES_DATA.filozofTest.results.sokrates;
      Streak.update();
      var saved = Storage.get('es_games_filozof') || { playCount: 0 };
      saved.result = mk; saved.playCount++; Storage.set('es_games_filozof', saved);

      var html = '<div class="fz-result">' +
        '<div class="fz-result-card" style="background:' + r.gradient + '">' +
        '<div class="fz-result-emoji">' + r.emoji + '</div>' +
        '<h2 class="fz-result-name" id="fzName"></h2>' +
        '<p class="fz-result-title">' + r.title + '</p>' +
        '<div class="fz-result-divider"></div>' +
        '<blockquote class="fz-result-quote">"' + r.quote + '"</blockquote>' +
        '<p class="fz-result-desc">' + r.desc + '</p>' +
        '</div>' +
        '<div class="fz-result-actions">' +
        '<button class="game-btn game-btn-primary fx-ripple-wrap" id="fzShare">' + IC.frame + ' Sonucu İndir</button>' +
        '<button class="game-btn game-btn-outline fx-ripple-wrap" id="fzRetry">Tekrar Oyna</button>' +
        '</div></div>';
      Modal.open(html, 'filozof');
      Particles.init($('.game-modal-inner'));
      setTimeout(function() { Particles.confetti(120); }, 200);
      FX.typewriter($('#fzName'), r.name, 60);

      var self = this;
      $('#fzShare').addEventListener('click', function(e) { FX.ripple(e); self.share(r); });
      $('#fzRetry').addEventListener('click', function(e) { FX.ripple(e); self.start(); });
    },
    share: function(r) {
      var c = document.createElement('canvas'); c.width = 1200; c.height = 630;
      var x = c.getContext('2d');
      var g = x.createLinearGradient(0, 0, 1200, 630);
      g.addColorStop(0, r.color); g.addColorStop(1, '#0C0C0C');
      x.fillStyle = g; x.fillRect(0, 0, 1200, 630);
      x.fillStyle = '#fff'; x.font = 'bold 72px serif'; x.textAlign = 'center';
      x.fillText(r.emoji + ' ' + r.name, 600, 220);
      x.font = '36px sans-serif'; x.fillText(r.title, 600, 290);
      x.font = 'italic 28px serif'; x.fillStyle = 'rgba(255,255,255,0.8)';
      var qt = r.quote.replace(/"/g, '');
      x.fillText(qt.substring(0, 55), 600, 380);
      if (qt.length > 55) x.fillText(qt.substring(55, 110), 600, 420);
      x.font = '22px sans-serif'; x.fillStyle = 'rgba(255,255,255,0.4)';
      x.fillText('entelektuelsozluk.com/kesif', 600, 570);
      var a = document.createElement('a');
      a.download = 'filozof-' + r.name.toLowerCase() + '.png'; a.href = c.toDataURL(); a.click();
    }
  };

  /* ═══════════════════════════════════════════
     2. GÜNÜN SORUSU
     ═══════════════════════════════════════════ */
  var GununSorusu = {
    start: function() {
      var di = Math.floor(Date.now() / 86400000) % GAMES_DATA.dailyThoughts.length;
      var q = GAMES_DATA.dailyThoughts[di];
      var key = Storage.todayKey('es_games_daily');
      var voted = Storage.get(key);
      if (voted) { this.showRes(q, voted.vote); return; }

      var html = gameHeader(IC.thought, 'Günün Sorusu', [
        { val: IC.calendar, lbl: 'Günlük' }
      ], 'linear-gradient(135deg,#F59E0B,#D97706)');

      html += '<div class="gs-game">' +
        '<p class="gs-question" id="gsQ"></p>' +
        '<div class="gs-buttons" id="gsBtns" style="opacity:0;transform:translateY(20px);transition:all 0.6s cubic-bezier(0.34,1.56,0.64,1)">' +
        '<button class="gs-vote-btn gs-agree fx-ripple-wrap" data-vote="agree"><span class="gs-vote-icon">' + IC.thumbUp + '</span><span>Katılıyorum</span></button>' +
        '<span class="gs-vs">VS</span>' +
        '<button class="gs-vote-btn gs-disagree fx-ripple-wrap" data-vote="disagree"><span class="gs-vote-icon">' + IC.thumbDown + '</span><span>Katılmıyorum</span></button>' +
        '</div></div>';
      Modal.open(html, 'gunun');

      Particles.init($('.game-modal-inner'));
      Particles.float(8);

      FX.typewriter($('#gsQ'), q, 22, function() {
        var b = $('#gsBtns');
        if (b) { b.style.opacity = '1'; b.style.transform = 'translateY(0)'; }
      });
      var self = this;
      $$('.gs-vote-btn').forEach(function(btn) {
        btn.addEventListener('click', function(e) {
          FX.ripple(e);
          var v = this.getAttribute('data-vote');
          Storage.set(key, { vote: v }); Streak.update();
          setTimeout(function() { self.showRes(q, v); }, 300);
        });
      });
    },
    showRes: function(q, vote) {
      var seed = 0; for (var i = 0; i < q.length; i++) seed += q.charCodeAt(i);
      var ap = 35 + (seed % 30);
      if (vote === 'agree') ap = Math.min(ap + 3, 95);
      var dp = 100 - ap;

      var html = gameHeader(IC.clipboard, 'Topluluk Sonuçları', null, 'linear-gradient(135deg,#F59E0B,#D97706)');
      html += '<div class="gs-game gs-results">' +
        '<p class="gs-question gs-q-small">"' + q + '"</p>' +
        '<div class="gs-your-vote"><span class="gs-vote-badge gs-vb-' + vote + '">' +
        (vote === 'agree' ? IC.thumbUp + ' Katılıyorum' : IC.thumbDown + ' Katılmıyorum') + '</span></div>' +
        '<div class="gs-bars">' +
        '<div class="gs-bar-wrap"><div class="gs-bar-info"><span class="gs-bar-emoji">' + IC.thumbUp + '</span><span>Katılıyorum</span><strong class="gs-bar-pct">%' + ap + '</strong></div>' +
        '<div class="gs-bar"><div class="gs-bar-fill gs-bar-agree" data-t="' + ap + '"></div></div></div>' +
        '<div class="gs-bar-wrap"><div class="gs-bar-info"><span class="gs-bar-emoji">' + IC.thumbDown + '</span><span>Katılmıyorum</span><strong class="gs-bar-pct">%' + dp + '</strong></div>' +
        '<div class="gs-bar"><div class="gs-bar-fill gs-bar-disagree" data-t="' + dp + '"></div></div></div>' +
        '</div>' +
        '<p class="gs-note">' + IC.alarm + ' Yarın yeni bir soru seni bekliyor!</p></div>';
      Modal.open(html, 'gunun');
      setTimeout(function() {
        $$('.gs-bar-fill').forEach(function(b) { b.style.width = b.getAttribute('data-t') + '%'; });
      }, 300);
    }
  };

  /* ═══════════════════════════════════════════
     3. KAVRAM BULMACASI (Wordle)
     ═══════════════════════════════════════════ */
  var KavramBulmacasi = {
    word: '', guesses: [], current: '', max: 6, solved: false, wordObj: null,
    start: function() {
      var key = Storage.todayKey('es_games_kavram');
      var saved = Storage.get(key);
      if (saved && saved.finished) {
        this.word = saved.word; this.guesses = saved.guesses; this.solved = saved.solved;
        this.render(); return;
      }
      var di = Math.floor(Date.now() / 86400000) % GAMES_DATA.conceptWords.length;
      this.wordObj = GAMES_DATA.conceptWords[di];
      this.word = this.wordObj.word.toLocaleUpperCase('tr-TR').substring(0, 5);
      this.guesses = []; this.current = ''; this.solved = false;
      this.render();
    },
    render: function() {
      var html = gameHeader(IC.squareGrid, 'Kavram Bulmacası', [
        { val: this.guesses.length + '/' + this.max, lbl: 'Tahmin' }
      ], 'linear-gradient(135deg,#10B981,#059669)');

      var hint = '';
      if (this.guesses.length >= 3 && !this.solved && this.wordObj) {
        hint = '<div class="kb-hint"><span class="kb-hint-icon">' + IC.bulb + '</span> İpucu: ' + this.wordObj.hint + '</div>';
      }
      html += '<div class="kb-game">' + hint + '<div class="kb-grid">';
      for (var r = 0; r < this.max; r++) {
        html += '<div class="kb-row">';
        for (var c = 0; c < 5; c++) {
          var l = '', cls = 'kb-tile';
          if (r < this.guesses.length) {
            l = this.guesses[r][c].letter; cls += ' kb-' + this.guesses[r][c].state + ' kb-reveal';
          } else if (r === this.guesses.length && c < this.current.length) {
            l = this.current[c]; cls += ' kb-active kb-pop';
          }
          html += '<div class="' + cls + '" style="animation-delay:' + (c * 0.12) + 's">' + l + '</div>';
        }
        html += '</div>';
      }
      html += '</div>';

      var keyStates = {};
      this.guesses.forEach(function(g) {
        g.forEach(function(t) {
          var prev = keyStates[t.letter];
          if (t.state === 'correct') keyStates[t.letter] = 'correct';
          else if (t.state === 'present' && prev !== 'correct') keyStates[t.letter] = 'present';
          else if (!prev) keyStates[t.letter] = 'absent';
        });
      });

      if (!this.solved && this.guesses.length < this.max) {
        html += '<div class="kb-keyboard">';
        var rows = ['QWERTYUIOPĞÜ','ASDFGHJKLŞİ','⏎ZXCVBNMÖÇ⌫'];
        rows.forEach(function(row) {
          html += '<div class="kb-key-row">';
          for (var i = 0; i < row.length; i++) {
            var k = row[i], ext = '', ks = keyStates[k] || '';
            if (k === '⏎' || k === '⌫') ext = ' kb-key-wide';
            if (ks) ext += ' kb-k-' + ks;
            html += '<button class="kb-key' + ext + '" data-key="' + k + '">' + (k === '⏎' ? 'GİR' : k === '⌫' ? '⌫' : k) + '</button>';
          }
          html += '</div>';
        });
        html += '</div>';
      }

      var status = '';
      if (this.solved) status = '<div class="kb-status kb-win"><span class="kb-win-icon">' + IC.sparkle + '</span> Tebrikler! <strong>' + this.word + '</strong></div>';
      else if (this.guesses.length >= this.max) status = '<div class="kb-status kb-lose">Cevap: <strong>' + this.word + '</strong></div>';

      html += status + '</div>';
      Modal.open(html, 'kavram');

      if (this.solved) {
        Particles.init($('.game-modal-inner'));
        setTimeout(function() { Particles.confetti(80); }, 200);
      }

      if (!this.solved && this.guesses.length < this.max) {
        var self = this;
        $$('.kb-key').forEach(function(b) {
          b.addEventListener('click', function(e) { FX.ripple(e); self.key(this.getAttribute('data-key')); });
        });
        Modal._keyH = function(e) {
          if (!$('#gameModal').classList.contains('active')) return;
          if (e.key === 'Enter') self.key('⏎');
          else if (e.key === 'Backspace') self.key('⌫');
          else if (/^[a-zA-ZçğıöşüÇĞİÖŞÜ]$/.test(e.key)) self.key(e.key.toLocaleUpperCase('tr-TR'));
        };
        document.addEventListener('keydown', Modal._keyH);
      }
    },
    key: function(k) {
      if (this.solved || this.guesses.length >= this.max) return;
      if (k === '⌫') { this.current = this.current.slice(0, -1); }
      else if (k === '⏎') { if (this.current.length === 5) this.submit(); return; }
      else if (this.current.length < 5) { this.current += k; }
      var row = this.guesses.length;
      var tiles = $$('.kb-row:nth-child(' + (row + 1) + ') .kb-tile');
      for (var i = 0; i < 5; i++) {
        tiles[i].textContent = i < this.current.length ? this.current[i] : '';
        tiles[i].className = 'kb-tile' + (i < this.current.length ? ' kb-active kb-pop' : '');
      }
    },
    submit: function() {
      var g = this.current.toLocaleUpperCase('tr-TR');
      var res = [], wa = this.word.split(''), ga = g.split(''), used = [false,false,false,false,false];
      for (var i = 0; i < 5; i++) {
        if (ga[i] === wa[i]) { res[i] = { letter: ga[i], state: 'correct' }; used[i] = true; }
      }
      for (var j = 0; j < 5; j++) {
        if (res[j]) continue;
        var found = false;
        for (var k = 0; k < 5; k++) {
          if (!used[k] && ga[j] === wa[k]) { found = true; used[k] = true; break; }
        }
        res[j] = { letter: ga[j], state: found ? 'present' : 'absent' };
      }
      this.guesses.push(res); this.current = '';
      this.solved = g === this.word;
      if (this.solved || this.guesses.length >= this.max) {
        Streak.update();
        Storage.set(Storage.todayKey('es_games_kavram'), { word: this.word, guesses: this.guesses, solved: this.solved, finished: true });
      }
      if (Modal._keyH) { document.removeEventListener('keydown', Modal._keyH); Modal._keyH = null; }
      this.render();
    }
  };

  /* ═══════════════════════════════════════════
     4. ALINTI KİMİN? — Bilgi Yarışması
     ═══════════════════════════════════════════ */
  var AlintiKimin = {
    round: 0, score: 0, questions: [], combo: 0,
    start: function() {
      this.round = 0; this.score = 0; this.combo = 0;
      var all = GAMES_DATA.quotes.slice();
      for (var i = all.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = all[i]; all[i] = all[j]; all[j] = t; }
      this.questions = all.slice(0, 10);
      this.showRound();
    },
    showRound: function() {
      if (this.round >= 10) { this.final(); return; }
      var q = this.questions[this.round];
      var opts = q.options.slice();
      for (var i = opts.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = opts[i]; opts[i] = opts[j]; opts[j] = t; }

      var comboHtml = this.combo > 1 ? '<div class="ak-combo"><span class="ak-combo-fire">' + IC.flame + '</span><span class="ak-combo-num">' + this.combo + 'x</span></div>' : '';

      var html = gameHeader(IC.chat, 'Alıntı Kimin?', [
        { val: (this.round + 1) + '/10', lbl: 'Tur' },
        { val: IC.star + ' ' + this.score, lbl: 'Puan' }
      ], 'linear-gradient(135deg,#EC4899,#DB2777)');

      html += '<div class="ak-game">' + comboHtml +
        '<div class="ak-timer-bar"><div class="ak-timer-fill" id="akTimer"></div></div>' +
        '<blockquote class="ak-quote" id="akQuote"></blockquote>';
      if (q.era) html += '<span class="ak-era">' + q.era + '</span>';
      html += '<div class="ak-options">';
      opts.forEach(function(o, i) {
        html += '<button class="ak-opt ak-opt-animate" data-answer="' + o + '" style="animation-delay:' + (0.4 + i * 0.08) + 's">' + o + '</button>';
      });
      html += '</div></div>';
      Modal.open(html, 'alinti');

      FX.typewriter($('#akQuote'), '"' + q.text + '"', 25);

      var self = this, timeLeft = 15;
      var timerEl = $('#akTimer');
      Modal._timer = setInterval(function() {
        timeLeft -= 0.05;
        if (timerEl) {
          timerEl.style.width = Math.max(0, (timeLeft / 15) * 100) + '%';
          if (timeLeft <= 5) timerEl.style.background = '#ef4444';
          if (timeLeft <= 3) timerEl.classList.add('ak-timer-pulse');
        }
        if (timeLeft <= 0) { clearInterval(Modal._timer); self.answer(null); }
      }, 50);

      $$('.ak-opt').forEach(function(b) {
        b.addEventListener('click', function(e) {
          FX.ripple(e);
          clearInterval(Modal._timer);
          self.answer(this.getAttribute('data-answer'));
        });
      });
    },
    answer: function(chosen) {
      var q = this.questions[this.round], correct = q.answer;
      var isCorrect = chosen === correct;
      if (isCorrect) {
        this.combo++; Combo.hit();
        var multi = Combo.getMultiplier();
        this.score += Math.round(10 * multi);
        FX.screenFlash('rgba(34,197,94,0.12)');
      } else { this.combo = 0; Combo.miss(); FX.screenFlash('rgba(239,68,68,0.12)'); }
      $$('.ak-opt').forEach(function(b) {
        b.disabled = true; b.style.pointerEvents = 'none';
        var a = b.getAttribute('data-answer');
        if (a === correct) { b.classList.add('ak-correct'); FX.bounce(b); }
        else if (a === chosen && !isCorrect) { b.classList.add('ak-wrong'); FX.shake(b); }
        else { b.style.opacity = '0.4'; }
      });
      if (isCorrect) { Particles.init($('.game-modal-inner')); Particles.confetti(30); }
      var self = this;
      setTimeout(function() { self.round++; self.showRound(); }, 1800);
    },
    final: function() {
      Streak.update();
      var saved = Storage.get('es_games_alinti') || { highScore: 0, totalPlays: 0 };
      saved.totalPlays++;
      var isNew = this.score > saved.highScore;
      if (isNew) saved.highScore = this.score;
      Storage.set('es_games_alinti', saved);

      var html = resultScreen({
        id: 'akFS', max: 100, score: this.score, isRecord: isNew,
        retryId: 'akR', sub: 'En yüksek: ' + saved.highScore
      });
      Modal.open(html, 'alinti');
      Particles.init($('.game-modal-inner'));
      Particles.confetti(isNew ? 120 : 60);
      FX.counter($('#akFS'), this.score, 1200);
      $('#akR').addEventListener('click', function(e) { FX.ripple(e); AlintiKimin.start(); });
    }
  };

  /* ═══════════════════════════════════════════
     5. KELİME AVI
     ═══════════════════════════════════════════ */
  var KelimeAvi = {
    grid: [], words: [], found: [], gridSize: 10, theme: '',
    start: function() {
      var di = Math.floor(Date.now() / 86400000) % GAMES_DATA.wordSearchSets.length;
      var set = GAMES_DATA.wordSearchSets[di];
      this.words = set.words.slice(); this.found = []; this.theme = set.theme;
      this.grid = this.genGrid(); this.render();
    },
    genGrid: function() {
      var sz = this.gridSize, g = [];
      for (var r = 0; r < sz; r++) { g[r] = []; for (var c = 0; c < sz; c++) g[r][c] = ''; }
      var dirs = [[0,1],[1,0],[1,1],[0,-1],[-1,0]];
      this.words.forEach(function(w) {
        var placed = false, att = 0;
        while (!placed && att < 200) {
          var d = dirs[Math.floor(Math.random() * dirs.length)];
          var r = Math.floor(Math.random() * sz), c = Math.floor(Math.random() * sz);
          var fits = true;
          for (var i = 0; i < w.length; i++) {
            var nr = r + d[0] * i, nc = c + d[1] * i;
            if (nr < 0 || nr >= sz || nc < 0 || nc >= sz) { fits = false; break; }
            if (g[nr][nc] !== '' && g[nr][nc] !== w[i]) { fits = false; break; }
          }
          if (fits) { for (var j = 0; j < w.length; j++) g[r + d[0] * j][c + d[1] * j] = w[j]; placed = true; }
          att++;
        }
      });
      var letters = 'ABCÇDEFGĞHIİJKLMNOÖPRSŞTUÜVYZ';
      for (var r2 = 0; r2 < sz; r2++) for (var c2 = 0; c2 < sz; c2++) if (g[r2][c2] === '') g[r2][c2] = letters[Math.floor(Math.random() * letters.length)];
      return g;
    },
    render: function() {
      var self = this;
      var html = gameHeader(IC.search, 'Kelime Avı — ' + this.theme, [
        { val: this.found.length + '/' + this.words.length, lbl: 'Bulunan' }
      ], 'linear-gradient(135deg,#3B82F6,#2563EB)');

      html += '<div class="ka-game"><div class="ka-words">';
      this.words.forEach(function(w) {
        html += '<span class="ka-word' + (self.found.indexOf(w) >= 0 ? ' ka-found' : '') + '">' + w + '</span>';
      });
      html += '</div><div class="ka-grid" id="kaGrid">';
      for (var r = 0; r < this.gridSize; r++)
        for (var c = 0; c < this.gridSize; c++)
          html += '<div class="ka-cell" data-r="' + r + '" data-c="' + c + '">' + this.grid[r][c] + '</div>';
      html += '</div>';
      if (this.found.length === this.words.length) html += '<div class="ka-complete">' + IC.sparkle + ' Tüm kelimeleri buldun!</div>';
      html += '</div>';
      Modal.open(html, 'kelime');
      if (this.found.length === this.words.length) {
        Particles.init($('.game-modal-inner'));
        Particles.confetti(80);
        return;
      }
      var gridEl = $('#kaGrid'), selecting = false, startCell = null, selCells = [];
      var getCell = function(e) {
        var t = e.touches ? e.touches[0] : e;
        var el = document.elementFromPoint(t.clientX, t.clientY);
        return el && el.classList.contains('ka-cell') ? el : null;
      };
      var onS = function(e) { e.preventDefault(); var c = getCell(e); if (!c) return; selecting = true; startCell = c; selCells = [c]; c.classList.add('ka-selecting'); };
      var onM = function(e) {
        if (!selecting) return; e.preventDefault();
        var cell = getCell(e); if (!cell) return;
        var sr = +startCell.getAttribute('data-r'), sc = +startCell.getAttribute('data-c');
        var cr = +cell.getAttribute('data-r'), cc = +cell.getAttribute('data-c');
        var dr = cr - sr, dc = cc - sc;
        if (dr === 0 || dc === 0 || Math.abs(dr) === Math.abs(dc)) {
          selCells.forEach(function(c) { c.classList.remove('ka-selecting'); });
          selCells = [];
          var sR = dr === 0 ? 0 : (dr > 0 ? 1 : -1), sC = dc === 0 ? 0 : (dc > 0 ? 1 : -1);
          var steps = Math.max(Math.abs(dr), Math.abs(dc));
          for (var i = 0; i <= steps; i++) {
            var tc = $('[data-r="' + (sr + sR * i) + '"][data-c="' + (sc + sC * i) + '"]');
            if (tc) { selCells.push(tc); tc.classList.add('ka-selecting'); }
          }
        }
      };
      var onE = function() {
        if (!selecting) return; selecting = false;
        var w = selCells.map(function(c) { return c.textContent; }).join('');
        var wr = w.split('').reverse().join('');
        var fw = null;
        self.words.forEach(function(wo) { if ((wo === w || wo === wr) && self.found.indexOf(wo) < 0) fw = wo; });
        if (fw) {
          self.found.push(fw);
          selCells.forEach(function(c) { c.classList.add('ka-highlight'); c.classList.remove('ka-selecting'); });
          Particles.init($('.game-modal-inner')); Particles.confetti(15);
          if (self.found.length === self.words.length) { Streak.update(); setTimeout(function() { self.render(); }, 600); }
          else $$('.ka-word').forEach(function(el) { if (el.textContent === fw) el.classList.add('ka-found'); });
        } else { selCells.forEach(function(c) { c.classList.remove('ka-selecting'); }); }
      };
      gridEl.addEventListener('mousedown', onS); gridEl.addEventListener('mousemove', onM);
      Modal.addDocListener('mouseup', onE);
      gridEl.addEventListener('touchstart', onS, { passive: false }); gridEl.addEventListener('touchmove', onM, { passive: false });
      Modal.addDocListener('touchend', onE);
    }
  };

  /* ═══════════════════════════════════════════
     6. DÜŞÜNCE ZİNCİRİ
     ═══════════════════════════════════════════ */
  var DusunceZinciri = {
    data: null, chain: [], score: 0, timeLeft: 60,
    start: function() {
      this.data = GAMES_DATA.conceptChains[Math.floor(Math.random() * GAMES_DATA.conceptChains.length)];
      this.chain = [this.data.start]; this.score = 0; this.timeLeft = 60;
      this.render();
      var self = this;
      Modal._timer = setInterval(function() {
        self.timeLeft--;
        var t = $('#dzTimer'); if (t) t.textContent = self.timeLeft + 's';
        var b = $('#dzBar'); if (b) b.style.width = (self.timeLeft / 60 * 100) + '%';
        if (self.timeLeft <= 10) { if (t) t.style.color = '#ef4444'; if (b) b.style.background = '#ef4444'; }
        if (self.timeLeft <= 0) { clearInterval(Modal._timer); self.finish(); }
      }, 1000);
    },
    render: function() {
      var html = gameHeader(IC.chain, 'Düşünce Zinciri', [
        { val: IC.chain + ' ' + this.chain.length, lbl: 'Kelime' },
        { val: IC.star + ' ' + this.score, lbl: 'Puan' }
      ], 'linear-gradient(135deg,#F97316,#EA580C)');

      var ch = '<div class="dz-chain">';
      this.chain.forEach(function(w, i) {
        if (i > 0) ch += '<div class="dz-connector">↓</div>';
        ch += '<div class="dz-node' + (i === 0 ? ' dz-start' : '') + '">' + w + '</div>';
      });
      ch += '</div>';

      html += '<div class="dz-game">' +
        '<div class="dz-timer-wrap"><span id="dzTimer" class="dz-timer-num">' + this.timeLeft + 's</span>' +
        '<div class="dz-timer-bar"><div class="dz-timer-fill" id="dzBar" style="width:' + (this.timeLeft / 60 * 100) + '%"></div></div></div>' +
        ch + '<div class="dz-input-wrap"><input type="text" class="dz-input" id="dzInput" placeholder="İlişkili kavram yaz..." autocomplete="off">' +
        '<button class="game-btn game-btn-primary dz-submit fx-ripple-wrap" id="dzSubmit">Ekle</button></div></div>';
      Modal.open(html, 'zincir');
      var self = this, input = $('#dzInput');
      if (input) { input.focus(); input.addEventListener('keydown', function(e) { if (e.key === 'Enter') self.tryAdd(); }); }
      $('#dzSubmit').addEventListener('click', function(e) { FX.ripple(e); self.tryAdd(); });
    },
    tryAdd: function() {
      var input = $('#dzInput'); if (!input) return;
      var w = input.value.trim().toLocaleLowerCase('tr-TR');
      if (!w) return;
      var used = this.chain.map(function(c) { return c.toLocaleLowerCase('tr-TR'); });
      if (used.indexOf(w) >= 0) { FX.shake(input); input.value = ''; return; }
      var isR = this.data.related.indexOf(w) >= 0;
      this.score += isR ? 10 : 3;
      var cap = w.charAt(0).toLocaleUpperCase('tr-TR') + w.slice(1);
      this.chain.push(cap);
      var chainEl = $('.dz-chain');
      if (chainEl) {
        var con = document.createElement('div'); con.className = 'dz-connector'; con.textContent = '↓';
        chainEl.appendChild(con);
        var node = document.createElement('div');
        node.className = 'dz-node' + (isR ? ' dz-exact' : ' dz-partial');
        node.textContent = cap; chainEl.appendChild(node);
        node.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        if (isR) { Particles.init($('.game-modal-inner')); Particles.confetti(15); FX.screenFlash('rgba(34,197,94,0.1)'); }
      }
      // Update header stats
      var stats = $$('.gh-stat-val');
      if (stats.length >= 2) {
        stats[0].innerHTML = IC.chain + ' ' + this.chain.length;
        stats[1].innerHTML = IC.star + ' ' + this.score;
      }
      input.value = ''; input.focus();
    },
    finish: function() {
      Streak.update();
      var saved = Storage.get('es_games_zincir') || { highScore: 0, longestChain: 0 };
      var isNew = this.score > saved.highScore;
      if (isNew) saved.highScore = this.score;
      if (this.chain.length > saved.longestChain) saved.longestChain = this.chain.length;
      Storage.set('es_games_zincir', saved);

      var html = resultScreen({
        id: 'dzFS', score: this.score, isRecord: isNew, retryId: 'dzR',
        sub: 'En yüksek: ' + saved.highScore + ' | En uzun: ' + saved.longestChain,
        extra: '<div class="rs-extra-stats"><div class="rs-es"><span class="rs-es-num" id="dzFC">0</span><span class="rs-es-lbl">Kelime</span></div></div>'
      });
      Modal.open(html, 'zincir');
      Particles.init($('.game-modal-inner'));
      Particles.confetti(isNew ? 100 : 50);
      FX.counter($('#dzFC'), this.chain.length, 800);
      FX.counter($('#dzFS'), this.score, 1000);
      $('#dzR').addEventListener('click', function(e) { FX.ripple(e); DusunceZinciri.start(); });
    }
  };

  /* ═══════════════════════════════════════════
     7. SUDOKU
     ═══════════════════════════════════════════ */
  var Sudoku = {
    puzzle: [], solution: [], original: [], selected: null, difficulty: 'easy', idx: 0, errors: 0,
    start: function() {
      var html = gameHeader(IC.puzzle, 'Sudoku', null, 'linear-gradient(135deg,#06B6D4,#0891B2)');
      html += '<div class="su-select">' +
        '<p class="su-desc">Zorluk seviyeni seç ve başla!</p>' +
        '<div class="su-diff-btns">' +
        '<button class="su-diff-card fx-ripple-wrap" data-d="easy"><span class="su-diff-emoji">' + IC.smiley + '</span><span class="su-diff-name">Kolay</span><span class="su-diff-sub">Yeni başlayanlar</span></button>' +
        '<button class="su-diff-card fx-ripple-wrap" data-d="medium"><span class="su-diff-emoji">' + IC.thinking + '</span><span class="su-diff-name">Orta</span><span class="su-diff-sub">Biraz zorlansın</span></button>' +
        '<button class="su-diff-card fx-ripple-wrap" data-d="hard"><span class="su-diff-emoji">' + IC.devil + '</span><span class="su-diff-name">Zor</span><span class="su-diff-sub">Gerçek meydan okuma</span></button>' +
        '</div></div>';
      Modal.open(html, 'sudoku');
      var self = this;
      $$('.su-diff-card').forEach(function(b) {
        b.addEventListener('click', function(e) { FX.ripple(e); self.difficulty = this.getAttribute('data-d'); self.initPuzzle(); });
      });
    },
    initPuzzle: function() {
      var puzzles = GAMES_DATA.sudokuPuzzles[this.difficulty];
      this.idx = Math.floor(Math.random() * puzzles.length);
      var orig = puzzles[this.idx];
      this.puzzle = orig.map(function(r) { return r.slice(); });
      this.solution = GAMES_DATA.sudokuPuzzles.solutions[this.difficulty][this.idx];
      this.original = orig.map(function(r) { return r.slice(); });
      this.selected = null; this.errors = 0;
      this.renderBoard();
    },
    renderBoard: function() {
      var diffLabel = this.difficulty === 'easy' ? 'Kolay' : this.difficulty === 'medium' ? 'Orta' : 'Zor';
      var hearts = '';
      for (var h = 0; h < 3; h++) hearts += h < (3 - this.errors) ? IC.heart : IC.heartEmpty;

      var html = gameHeader(IC.puzzle, 'Sudoku — ' + diffLabel, [
        { val: hearts, lbl: 'Can' }
      ], 'linear-gradient(135deg,#06B6D4,#0891B2)');

      html += '<div class="su-game"><div class="su-board">';
      for (var r = 0; r < 9; r++) for (var c = 0; c < 9; c++) {
        var v = this.puzzle[r][c], isO = this.original[r][c] !== 0;
        var cls = 'su-cell';
        if (isO) cls += ' su-given';
        if (this.selected && this.selected[0] === r && this.selected[1] === c) cls += ' su-selected';
        if (r % 3 === 0 && r > 0) cls += ' su-bt';
        if (c % 3 === 0 && c > 0) cls += ' su-bl';
        if (v && !isO && v !== this.solution[r][c]) cls += ' su-error';
        html += '<div class="' + cls + '" data-r="' + r + '" data-c="' + c + '">' + (v || '') + '</div>';
      }
      html += '</div><div class="su-numpad">';
      for (var n = 1; n <= 9; n++) html += '<button class="su-num fx-ripple-wrap" data-n="' + n + '">' + n + '</button>';
      html += '<button class="su-num su-erase fx-ripple-wrap" data-n="0">⌫</button></div></div>';
      Modal.open(html, 'sudoku');
      var self = this;
      $$('.su-cell').forEach(function(cell) {
        cell.addEventListener('click', function() {
          var r = +this.getAttribute('data-r'), c = +this.getAttribute('data-c');
          if (self.original[r][c]) return;
          self.selected = [r, c];
          $$('.su-cell').forEach(function(c) { c.classList.remove('su-selected'); });
          this.classList.add('su-selected');
        });
      });
      $$('.su-num').forEach(function(b) {
        b.addEventListener('click', function(e) {
          FX.ripple(e);
          if (!self.selected) return;
          var n = +this.getAttribute('data-n'), r = self.selected[0], c = self.selected[1];
          self.puzzle[r][c] = n;
          if (n && n !== self.solution[r][c]) {
            self.errors++;
            FX.screenFlash('rgba(239,68,68,0.15)');
            if (self.errors >= 3) { self.gameOver(); return; }
          } else if (n) {
            FX.screenFlash('rgba(34,197,94,0.08)');
          }
          self.checkWin();
          self.renderBoard();
        });
      });
    },
    checkWin: function() {
      for (var r = 0; r < 9; r++) for (var c = 0; c < 9; c++) if (this.puzzle[r][c] !== this.solution[r][c]) return;
      Streak.update();
      var html = '<div class="result-screen"><div class="rs-badge">' + IC.sparkle + '</div><h2 class="rs-rank">Tebrikler!</h2>' +
        '<p class="rs-sub">Sudoku çözüldü!</p>' +
        '<button class="game-btn game-btn-primary fx-ripple-wrap" id="suR">Yeni Bulmaca</button></div>';
      Modal.open(html, 'sudoku');
      Particles.init($('.game-modal-inner')); Particles.confetti(100);
      $('#suR').addEventListener('click', function(e) { FX.ripple(e); Sudoku.start(); });
    },
    gameOver: function() {
      var html = '<div class="result-screen rs-fail"><div class="rs-badge">' + IC.heartEmpty + '</div><h2 class="rs-rank">3 Hata!</h2>' +
        '<p class="rs-sub">Tekrar dene.</p>' +
        '<button class="game-btn game-btn-primary fx-ripple-wrap" id="suR">Tekrar Dene</button></div>';
      Modal.open(html, 'sudoku');
      $('#suR').addEventListener('click', function(e) { FX.ripple(e); Sudoku.start(); });
    }
  };

  /* ═══════════════════════════════════════════
     8. SAYI TAHMİNİ
     ═══════════════════════════════════════════ */
  var SayiTahmini = {
    secret: '', guesses: [], max: 10,
    start: function() {
      var d = [0,1,2,3,4,5,6,7,8,9];
      for (var i = d.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = d[i]; d[i] = d[j]; d[j] = t; }
      if (d[0] === 0) { d[0] = d[1]; d[1] = 0; }
      this.secret = d.slice(0, 4).join(''); this.guesses = [];
      this.render();
    },
    render: function() {
      var html = gameHeader(IC.target, 'Sayı Tahmini', [
        { val: (this.max - this.guesses.length) + '', lbl: 'Kalan' }
      ], 'linear-gradient(135deg,#EF4444,#DC2626)');

      html += '<div class="st-game"><p class="st-desc">4 basamaklı gizli sayıyı bul!<br>' + IC.dotGreen + ' Doğru yer · ' + IC.dotYellow + ' Yanlış yer · ' + IC.dotBlack + ' Yok</p>' +
        '<div class="st-guesses">';
      this.guesses.forEach(function(g, i) {
        html += '<div class="st-guess-row" style="animation-delay:' + (i * 0.05) + 's">' +
          '<span class="st-guess-num">' + g.guess + '</span><span class="st-guess-hint">' + g.hint + '</span></div>';
      });
      html += '</div>';
      var won = this.guesses.length > 0 && this.guesses[this.guesses.length - 1].guess === this.secret;
      var lost = this.guesses.length >= this.max && !won;
      if (won) {
        html += '<div class="st-win">' + IC.sparkle + ' ' + this.guesses.length + ' denemede buldun!</div>' +
          '<button class="game-btn game-btn-primary fx-ripple-wrap" id="stR">Tekrar</button>';
      } else if (lost) {
        html += '<div class="st-lose">Sayı: ' + this.secret + '</div>' +
          '<button class="game-btn game-btn-primary fx-ripple-wrap" id="stR">Tekrar</button>';
      } else {
        html += '<div class="st-input-wrap"><input type="text" class="st-input" id="stI" maxlength="4" placeholder="____" inputmode="numeric">' +
          '<button class="game-btn game-btn-primary fx-ripple-wrap" id="stS">Tahmin</button></div>';
      }
      html += '</div>';
      Modal.open(html, 'sayi');
      if (won) { Streak.update(); Particles.init($('.game-modal-inner')); Particles.confetti(80); }
      var self = this;
      if (!won && !lost) {
        var inp = $('#stI'); if (inp) { inp.focus(); inp.addEventListener('keydown', function(e) { if (e.key === 'Enter') self.submit(); }); }
        $('#stS').addEventListener('click', function(e) { FX.ripple(e); self.submit(); });
      } else {
        var rb = $('#stR'); if (rb) rb.addEventListener('click', function(e) { FX.ripple(e); self.start(); });
      }
    },
    submit: function() {
      var inp = $('#stI'); if (!inp) return;
      var g = inp.value.trim();
      if (!/^\d{4}$/.test(g)) { FX.shake(inp); return; }
      var bulls = 0, cows = 0;
      for (var i = 0; i < 4; i++) {
        if (g[i] === this.secret[i]) bulls++;
        else if (this.secret.indexOf(g[i]) >= 0) cows++;
      }
      var h = '';
      for (var b = 0; b < bulls; b++) h += IC.dotGreen;
      for (var c = 0; c < cows; c++) h += IC.dotYellow;
      for (var m = 0; m < 4 - bulls - cows; m++) h += IC.dotBlack;
      this.guesses.push({ guess: g, hint: h }); this.render();
    }
  };

  /* ═══════════════════════════════════════════
     9. HAFIZA KARTLARI
     ═══════════════════════════════════════════ */
  var HafizaKartlari = {
    cards: [], flipped: [], matched: [], moves: 0,
    start: function() {
      var pairs = GAMES_DATA.memoryPairs.slice();
      for (var i = pairs.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = pairs[i]; pairs[i] = pairs[j]; pairs[j] = t; }
      pairs = pairs.slice(0, 8);
      this.cards = [];
      pairs.forEach(function(p, i) {
        this.cards.push({ id: i * 2, pairId: i, text: p.emoji + ' ' + p.philosopher, type: 'philosopher' });
        this.cards.push({ id: i * 2 + 1, pairId: i, text: p.concept, type: 'concept' });
      }.bind(this));
      for (var k = this.cards.length - 1; k > 0; k--) { var j2 = Math.floor(Math.random() * (k + 1)); var t2 = this.cards[k]; this.cards[k] = this.cards[j2]; this.cards[j2] = t2; }
      this.flipped = []; this.matched = []; this.moves = 0; this.render();
    },
    render: function() {
      var self = this;
      var html = gameHeader(IC.cards, 'Hafıza Kartları', [
        { val: this.moves + '', lbl: 'Hamle' },
        { val: this.matched.length + '/8', lbl: 'Eşleşme' }
      ], 'linear-gradient(135deg,#A855F7,#9333EA)');

      html += '<div class="hk-game"><div class="hk-grid">';
      this.cards.forEach(function(card) {
        var isF = self.flipped.indexOf(card.id) >= 0 || self.matched.indexOf(card.pairId) >= 0;
        var cls = 'hk-card' + (isF ? ' hk-flipped' : '') + (self.matched.indexOf(card.pairId) >= 0 ? ' hk-matched' : '');
        html += '<div class="' + cls + '" data-id="' + card.id + '"><div class="hk-card-inner">' +
          '<div class="hk-card-front">?</div>' +
          '<div class="hk-card-back hk-' + card.type + '">' + card.text + '</div></div></div>';
      });
      html += '</div>';
      if (this.matched.length === 8) {
        Streak.update();
        html += '<div class="hk-complete"><div class="rs-badge">' + IC.sparkle + '</div><p>' + this.moves + ' hamlede tamamladın!</p>' +
          '<button class="game-btn game-btn-primary fx-ripple-wrap" id="hkR">Tekrar</button></div>';
      }
      html += '</div>';
      Modal.open(html, 'hafiza');
      if (this.matched.length === 8) { Particles.init($('.game-modal-inner')); Particles.confetti(80); }
      if (this.matched.length < 8) {
        $$('.hk-card').forEach(function(el) { el.addEventListener('click', function() { self.flip(+this.getAttribute('data-id')); }); });
      } else {
        var rb = $('#hkR'); if (rb) rb.addEventListener('click', function(e) { FX.ripple(e); self.start(); });
      }
    },
    flip: function(id) {
      if (this.flipped.length >= 2) return;
      var card = this.cards.find(function(c) { return c.id === id; });
      if (!card || this.matched.indexOf(card.pairId) >= 0 || this.flipped.indexOf(id) >= 0) return;
      this.flipped.push(id);
      var el = $('[data-id="' + id + '"]'); if (el) el.classList.add('hk-flipped');
      if (this.flipped.length === 2) {
        this.moves++;
        var c1 = this.cards.find(function(c) { return c.id === this.flipped[0]; }.bind(this));
        var c2 = this.cards.find(function(c) { return c.id === this.flipped[1]; }.bind(this));
        var self = this;
        if (c1.pairId === c2.pairId) {
          this.matched.push(c1.pairId);
          FX.screenFlash('rgba(34,197,94,0.1)');
          Particles.init($('.game-modal-inner')); Particles.confetti(20);
          setTimeout(function() { self.flipped = []; self.render(); }, 700);
        } else {
          setTimeout(function() {
            self.flipped = [];
            $$('.hk-card').forEach(function(el) { if (!el.classList.contains('hk-matched')) el.classList.remove('hk-flipped'); });
            // Update header
            var stats = $$('.gh-stat-val');
            if (stats.length) stats[0].textContent = self.moves;
          }, 1000);
        }
      }
    }
  };

  /* ═══════════════════════════════════════════
     10. 2048 FELSEFE
     ═══════════════════════════════════════════ */
  var Felsefe2048 = {
    board: [], score: 0, gameOver: false, best: 0,
    start: function() {
      this.board = [[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0]];
      this.score = 0; this.gameOver = false;
      this.best = (Storage.get('es_games_2048') || {}).best || 0;
      this.addTile(); this.addTile(); this.render();
    },
    addTile: function() {
      var e = [];
      for (var r = 0; r < 4; r++) for (var c = 0; c < 4; c++) if (this.board[r][c] === 0) e.push([r, c]);
      if (!e.length) return;
      var p = e[Math.floor(Math.random() * e.length)];
      this.board[p[0]][p[1]] = Math.random() < 0.9 ? 2 : 4;
    },
    label: function(v) {
      var l = GAMES_DATA.felsefe2048Levels, i = Math.log2(v) - 1;
      return (i >= 0 && i < l.length) ? l[i] : (v > 2048 ? '∞' : v);
    },
    render: function() {
      var self = this;
      var html = gameHeader(IC.brain, '2048 Felsefe', [
        { val: this.score + '', lbl: 'Puan' },
        { val: Math.max(this.score, this.best) + '', lbl: 'En İyi' }
      ], 'linear-gradient(135deg,#84CC16,#65A30D)');

      html += '<div class="f48-game"><div class="f48-board">';
      for (var r = 0; r < 4; r++) for (var c = 0; c < 4; c++) {
        var v = this.board[r][c], cls = 'f48-tile' + (v ? ' f48-t' + Math.min(v, 2048) : '');
        html += '<div class="' + cls + '">' + (v ? this.label(v) : '') + '</div>';
      }
      html += '</div><div class="f48-controls"><button class="f48-arrow" data-d="up">↑</button>' +
        '<div class="f48-lr"><button class="f48-arrow" data-d="left">←</button>' +
        '<button class="f48-arrow" data-d="down">↓</button>' +
        '<button class="f48-arrow" data-d="right">→</button></div></div>';
      if (this.gameOver) {
        html += '<div class="f48-over"><div class="rs-badge">' + IC.flex + '</div><p>Oyun Bitti! Puan: <strong>' + this.score + '</strong></p>' +
          '<button class="game-btn game-btn-primary fx-ripple-wrap" id="f48R">Tekrar</button></div>';
      }
      html += '<p class="f48-hint">Klavye ok tuşları veya dokunmatik kaydır</p></div>';
      Modal.open(html, 'felsefe2048');
      $$('.f48-arrow').forEach(function(b) { b.addEventListener('click', function() { self.move(this.getAttribute('data-d')); }); });
      Modal._keyH = function(e) {
        if (!$('#gameModal').classList.contains('active')) return;
        var d = { ArrowUp: 'up', ArrowDown: 'down', ArrowLeft: 'left', ArrowRight: 'right' };
        if (d[e.key]) { e.preventDefault(); self.move(d[e.key]); }
      };
      document.addEventListener('keydown', Modal._keyH);
      if (this.gameOver) {
        Streak.update();
        if (this.score > this.best) { Storage.set('es_games_2048', { best: this.score }); }
        var rb = $('#f48R'); if (rb) rb.addEventListener('click', function(e) { FX.ripple(e); self.start(); });
      }
      var board = $('.f48-board');
      if (board) {
        var sx, sy;
        board.addEventListener('touchstart', function(e) { sx = e.touches[0].clientX; sy = e.touches[0].clientY; }, { passive: true });
        board.addEventListener('touchend', function(e) {
          var dx = e.changedTouches[0].clientX - sx, dy = e.changedTouches[0].clientY - sy;
          if (Math.max(Math.abs(dx), Math.abs(dy)) < 30) return;
          self.move(Math.abs(dx) > Math.abs(dy) ? (dx > 0 ? 'right' : 'left') : (dy > 0 ? 'down' : 'up'));
        }, { passive: true });
      }
    },
    move: function(dir) {
      if (this.gameOver) return;
      var moved = false, b = this.board, self = this;
      var slide = function(row) {
        var f = row.filter(function(v) { return v !== 0; }), m = [];
        for (var i = 0; i < f.length; i++) {
          if (i + 1 < f.length && f[i] === f[i + 1]) { m.push(f[i] * 2); self.score += f[i] * 2; i++; }
          else m.push(f[i]);
        }
        while (m.length < 4) m.push(0); return m;
      };
      if (dir === 'left') { for (var r = 0; r < 4; r++) { var n = slide(b[r]); if (n.join() !== b[r].join()) moved = true; b[r] = n; } }
      else if (dir === 'right') { for (var r2 = 0; r2 < 4; r2++) { var n2 = slide(b[r2].slice().reverse()).reverse(); if (n2.join() !== b[r2].join()) moved = true; b[r2] = n2; } }
      else if (dir === 'up') { for (var c = 0; c < 4; c++) { var col = [b[0][c],b[1][c],b[2][c],b[3][c]], nc = slide(col); if (nc.join() !== col.join()) moved = true; for (var r3 = 0; r3 < 4; r3++) b[r3][c] = nc[r3]; } }
      else if (dir === 'down') { for (var c2 = 0; c2 < 4; c2++) { var col2 = [b[3][c2],b[2][c2],b[1][c2],b[0][c2]], nc2 = slide(col2); if (nc2.join() !== col2.join()) moved = true; for (var r4 = 0; r4 < 4; r4++) b[3-r4][c2] = nc2[r4]; } }
      if (moved) {
        this.addTile();
        if (Modal._keyH) { document.removeEventListener('keydown', Modal._keyH); Modal._keyH = null; }
        this.checkOver(); this.render();
      }
    },
    checkOver: function() {
      var b = this.board;
      for (var r = 0; r < 4; r++) for (var c = 0; c < 4; c++) {
        if (b[r][c] === 0) return;
        if (c + 1 < 4 && b[r][c] === b[r][c + 1]) return;
        if (r + 1 < 4 && b[r][c] === b[r + 1][c]) return;
      }
      this.gameOver = true;
    }
  };

  /* ═══════════════════════════════════════════
     11. ZAMAN ÇİZELGESİ
     ═══════════════════════════════════════════ */
  var ZamanCizelgesi = {
    events: [], placed: [], current: 0, score: 0, total: 8,
    start: function() {
      var all = GAMES_DATA.timelineEvents.slice();
      for (var i = all.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = all[i]; all[i] = all[j]; all[j] = t; }
      this.events = all.slice(0, this.total); this.placed = [this.events[0]]; this.current = 1; this.score = 0;
      this.render();
    },
    render: function() {
      if (this.current >= this.events.length) { this.finish(); return; }
      var ev = this.events[this.current];
      var sorted = this.placed.slice().sort(function(a, b) { return a.year - b.year; });

      var html = gameHeader(IC.hourglass, 'Zaman Çizelgesi', [
        { val: this.current + '/' + (this.total - 1), lbl: 'Soru' },
        { val: IC.star + ' ' + this.score, lbl: 'Puan' }
      ], 'linear-gradient(135deg,#D946EF,#A21CAF)');

      html += '<div class="zc-game">' +
        '<div class="zc-current-card"><p class="zc-event-text">' + ev.text + '</p>' +
        '<p class="zc-instruction">Bu olay zaman çizelgesinde nereye ait?</p></div>' +
        '<div class="zc-timeline">';
      html += '<button class="zc-slot fx-ripple-wrap" data-pos="0">↑ Buraya yerleştir</button>';
      sorted.forEach(function(e, i) {
        var yr = e.year < 0 ? 'MÖ ' + Math.abs(e.year) : e.year;
        html += '<div class="zc-placed"><span class="zc-year">' + yr + '</span><span class="zc-text">' + e.text + '</span></div>';
        html += '<button class="zc-slot fx-ripple-wrap" data-pos="' + (i + 1) + '">↓ Buraya yerleştir</button>';
      });
      html += '</div></div>';
      Modal.open(html, 'zaman');

      Particles.init($('.game-modal-inner'));
      Particles.float(6);

      var self = this;
      $$('.zc-slot').forEach(function(b) {
        b.addEventListener('click', function(e) { FX.ripple(e); self.place(+this.getAttribute('data-pos')); });
      });
    },
    place: function(pos) {
      var ev = this.events[this.current];
      var sorted = this.placed.slice().sort(function(a, b) { return a.year - b.year; });
      var correct = true;
      if (pos > 0 && sorted[pos - 1].year > ev.year) correct = false;
      if (pos < sorted.length && sorted[pos].year < ev.year) correct = false;
      if (correct) {
        this.score += 10;
        FX.screenFlash('rgba(34,197,94,0.12)');
        Particles.init($('.game-modal-inner')); Particles.confetti(25);
      } else {
        FX.screenFlash('rgba(239,68,68,0.12)');
      }
      this.placed.push(ev);
      this.current++;
      var self = this;
      setTimeout(function() { self.render(); }, correct ? 600 : 1200);
    },
    finish: function() {
      Streak.update();
      var html = resultScreen({
        id: 'zcFS', max: (this.total - 1) * 10, score: this.score, retryId: 'zcR'
      });
      Modal.open(html, 'zaman');
      Particles.init($('.game-modal-inner')); Particles.confetti(80);
      FX.counter($('#zcFS'), this.score, 800);
      $('#zcR').addEventListener('click', function(e) { FX.ripple(e); ZamanCizelgesi.start(); });
    }
  };

  /* ═══════════════════════════════════════════
     12. DÜŞÜNÜR PORTRESİ
     ═══════════════════════════════════════════ */
  var DusunurPortresi = {
    philosopher: null, clueIdx: 0, guessed: false, score: 0, round: 0, total: 5, philosophers: [],
    start: function() {
      var all = GAMES_DATA.philosopherPortraits.slice();
      for (var i = all.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = all[i]; all[i] = all[j]; all[j] = t; }
      this.philosophers = all.slice(0, this.total);
      this.round = 0; this.score = 0; this.nextRound();
    },
    nextRound: function() {
      if (this.round >= this.total) { this.finish(); return; }
      this.philosopher = this.philosophers[this.round];
      this.clueIdx = 0; this.guessed = false;
      this.showClue();
    },
    showClue: function() {
      var p = this.philosopher, maxPts = 5 - this.clueIdx;
      var html = gameHeader(IC.curious, 'Düşünür Portresi', [
        { val: (this.round + 1) + '/' + this.total, lbl: 'Tur' },
        { val: IC.star + ' ' + this.score, lbl: 'Puan' }
      ], 'linear-gradient(135deg,#0EA5E9,#0369A1)');

      html += '<div class="dp-game">' +
        '<div class="dp-era">' + p.era + '</div>' +
        '<div class="dp-clues">';
      for (var i = 0; i <= this.clueIdx; i++) {
        html += '<div class="dp-clue dp-clue-reveal" style="animation-delay:' + (i * 0.12) + 's"><span class="dp-clue-num">' + (i + 1) + '</span><span>' + p.clues[i] + '</span></div>';
      }
      html += '</div>';
      if (!this.guessed) {
        html += '<div class="dp-points">Bu ipucunda: <strong>' + maxPts + ' puan</strong></div>' +
          '<div class="dp-input-wrap"><input type="text" class="dp-input" id="dpI" placeholder="Düşünür adı..." autocomplete="off">' +
          '<button class="game-btn game-btn-primary fx-ripple-wrap" id="dpG">Tahmin Et</button></div>';
        if (this.clueIdx < 4) html += '<button class="game-btn game-btn-outline dp-next-clue fx-ripple-wrap" id="dpN">Sonraki İpucu →</button>';
      }
      html += '</div>';
      Modal.open(html, 'portre');
      var self = this;
      if (!this.guessed) {
        var inp = $('#dpI'); if (inp) { inp.focus(); inp.addEventListener('keydown', function(e) { if (e.key === 'Enter') self.guess(); }); }
        $('#dpG').addEventListener('click', function(e) { FX.ripple(e); self.guess(); });
        var nb = $('#dpN'); if (nb) nb.addEventListener('click', function(e) { FX.ripple(e); self.clueIdx++; self.showClue(); });
      }
    },
    guess: function() {
      var inp = $('#dpI'); if (!inp) return;
      var g = inp.value.trim().toLocaleLowerCase('tr-TR');
      var correct = this.philosopher.name.toLocaleLowerCase('tr-TR');
      if (g === correct || g === correct.split(' ').pop()) {
        this.guessed = true;
        var pts = 5 - this.clueIdx;
        this.score += pts;
        Particles.init($('.game-modal-inner')); Particles.confetti(40);
        FX.screenFlash('rgba(34,197,94,0.12)');
        var html2 = '<div class="dp-result dp-correct"><div class="rs-badge">' + IC.check + '</div>' +
          '<p class="dp-name">' + this.philosopher.name + '</p><p class="dp-pts">+' + pts + ' puan</p>' +
          '<button class="game-btn game-btn-primary fx-ripple-wrap" id="dpNext">Sonraki →</button></div>';
        Modal.open(html2, 'portre');
        var self = this;
        $('#dpNext').addEventListener('click', function(e) { FX.ripple(e); self.round++; self.nextRound(); });
      } else {
        FX.shake(inp);
        inp.value = '';
        if (this.clueIdx < 4) { this.clueIdx++; this.showClue(); }
        else {
          FX.screenFlash('rgba(239,68,68,0.12)');
          var html3 = '<div class="dp-result dp-wrong"><div class="rs-badge">' + IC.target + '</div>' +
            '<p class="dp-name">' + this.philosopher.name + '</p>' +
            '<button class="game-btn game-btn-primary fx-ripple-wrap" id="dpNext">Sonraki →</button></div>';
          Modal.open(html3, 'portre');
          var self2 = this;
          $('#dpNext').addEventListener('click', function(e) { FX.ripple(e); self2.round++; self2.nextRound(); });
        }
      }
    },
    finish: function() {
      Streak.update();
      var html = resultScreen({
        id: 'dpFS', max: this.total * 5, score: this.score, retryId: 'dpR'
      });
      Modal.open(html, 'portre');
      Particles.init($('.game-modal-inner')); Particles.confetti(80);
      FX.counter($('#dpFS'), this.score, 800);
      $('#dpR').addEventListener('click', function(e) { FX.ripple(e); DusunurPortresi.start(); });
    }
  };

  /* ═══════════════════════════════════════════
     13. FELSEFİ İKİLEM
     ═══════════════════════════════════════════ */
  var Felsefeİkilem = {
    idx: 0,
    start: function() {
      this.idx = Math.floor(Math.random() * GAMES_DATA.dilemmas.length);
      this.show();
    },
    show: function() {
      var d = GAMES_DATA.dilemmas[this.idx];
      var key = 'es_dilemma_' + this.idx;
      var voted = Storage.get(key);
      if (voted) { this.showResult(d, voted.choice); return; }

      var html = gameHeader(IC.scale, d.title, null, 'linear-gradient(135deg,#F43F5E,#BE123C)');
      html += '<div class="fi-game">' +
        '<p class="fi-scenario" id="fiScen"></p>' +
        '<div class="fi-choices" id="fiChoices" style="opacity:0;transform:translateY(20px);transition:all 0.6s cubic-bezier(0.34,1.56,0.64,1)">' +
        '<button class="fi-choice fi-choice-a fx-ripple-wrap" data-c="a"><span class="fi-choice-label">A</span>' + d.optionA + '</button>' +
        '<span class="fi-or">VEYA</span>' +
        '<button class="fi-choice fi-choice-b fx-ripple-wrap" data-c="b"><span class="fi-choice-label">B</span>' + d.optionB + '</button></div></div>';
      Modal.open(html, 'ikilem');

      Particles.init($('.game-modal-inner'));
      Particles.stars(15);

      FX.typewriter($('#fiScen'), d.scenario, 22, function() {
        var ch = $('#fiChoices'); if (ch) { ch.style.opacity = '1'; ch.style.transform = 'translateY(0)'; }
      });
      var self = this;
      $$('.fi-choice').forEach(function(b) {
        b.addEventListener('click', function(e) {
          FX.ripple(e);
          var c = this.getAttribute('data-c');
          Storage.set(key, { choice: c }); Streak.update();
          setTimeout(function() { self.showResult(d, c); }, 300);
        });
      });
    },
    showResult: function(d, choice) {
      var seed = 0; for (var i = 0; i < d.title.length; i++) seed += d.title.charCodeAt(i);
      var pctA = 30 + (seed % 40);
      if (choice === 'a') pctA = Math.min(pctA + 5, 90);
      var pctB = 100 - pctA;
      var explain = choice === 'a' ? d.explainA : d.explainB;

      var html = gameHeader(IC.scale, d.title, null, 'linear-gradient(135deg,#F43F5E,#BE123C)');
      html += '<div class="fi-game fi-result">' +
        '<div class="fi-explain"><p>' + explain + '</p></div>' +
        '<div class="fi-bars">' +
        '<div class="fi-bar-wrap"><div class="fi-bar-info"><span>' + d.optionA + '</span><strong>%' + pctA + '</strong></div>' +
        '<div class="fi-bar"><div class="fi-bar-fill fi-bar-a" data-t="' + pctA + '"></div></div></div>' +
        '<div class="fi-bar-wrap"><div class="fi-bar-info"><span>' + d.optionB + '</span><strong>%' + pctB + '</strong></div>' +
        '<div class="fi-bar"><div class="fi-bar-fill fi-bar-b" data-t="' + pctB + '"></div></div></div>' +
        '</div><button class="game-btn game-btn-outline fx-ripple-wrap" id="fiNext">Başka İkilem →</button></div>';
      Modal.open(html, 'ikilem');
      setTimeout(function() { $$('.fi-bar-fill').forEach(function(b) { b.style.width = b.getAttribute('data-t') + '%'; }); }, 400);
      var self = this;
      $('#fiNext').addEventListener('click', function(e) {
        FX.ripple(e);
        self.idx = (self.idx + 1) % GAMES_DATA.dilemmas.length;
        self.show();
      });
    }
  };

  /* ═══════════════════════════════════════════
     14. HIZ TESTİ
     ═══════════════════════════════════════════ */
  var HizTesti = {
    questions: [], idx: 0, score: 0, timeLeft: 30, correct: 0, wrong: 0,
    start: function() {
      var all = GAMES_DATA.speedQuestions.slice();
      for (var i = all.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = all[i]; all[i] = all[j]; all[j] = t; }
      this.questions = all; this.idx = 0; this.score = 0; this.correct = 0; this.wrong = 0; this.timeLeft = 30;
      this.showQ();
      var self = this;
      Modal._timer = setInterval(function() {
        self.timeLeft--;
        var t = $('#htTimer'); if (t) t.textContent = self.timeLeft;
        var b = $('#htBar'); if (b) b.style.width = (self.timeLeft / 30 * 100) + '%';
        if (self.timeLeft <= 5) { if (t) t.style.color = '#ef4444'; if (b) b.classList.add('ht-bar-urgent'); }
        if (self.timeLeft <= 0) { clearInterval(Modal._timer); self.finish(); }
      }, 1000);
    },
    showQ: function() {
      if (this.idx >= this.questions.length) { clearInterval(Modal._timer); this.finish(); return; }
      var q = this.questions[this.idx];

      var html = gameHeader(IC.bolt, 'Hız Testi', [
        { val: '<span id="htTimer">' + this.timeLeft + '</span>', lbl: 'Saniye' },
        { val: IC.check + ' ' + this.correct, lbl: 'Doğru' }
      ], 'linear-gradient(135deg,#FB923C,#EA580C)');

      html += '<div class="ht-game">' +
        '<div class="ht-timer-bar"><div class="ht-timer-fill" id="htBar" style="width:' + (this.timeLeft / 30 * 100) + '%"></div></div>' +
        '<div class="ht-question"><p>' + q.q + '</p></div>' +
        '<div class="ht-choices">' +
        '<button class="ht-btn ht-true fx-ripple-wrap" data-a="true"><span class="ht-btn-icon">' + IC.check + '</span><span>Doğru</span></button>' +
        '<button class="ht-btn ht-false fx-ripple-wrap" data-a="false"><span class="ht-btn-icon">' + IC.target + '</span><span>Yanlış</span></button></div></div>';
      Modal.open(html, 'hiz');
      var self = this;
      $$('.ht-btn').forEach(function(b) {
        b.addEventListener('click', function(e) {
          FX.ripple(e);
          var ans = this.getAttribute('data-a') === 'true';
          if (ans === q.a) {
            self.correct++; Combo.hit();
            self.score += Math.round(10 * Combo.getMultiplier());
            this.classList.add('ht-flash-correct');
            FX.screenFlash('rgba(34,197,94,0.1)');
          } else {
            self.wrong++; Combo.miss();
            this.classList.add('ht-flash-wrong');
            FX.shake(this);
          }
          self.idx++;
          setTimeout(function() { self.showQ(); }, 250);
        });
      });
    },
    finish: function() {
      Streak.update();
      var html = resultScreen({
        id: 'htFS', score: this.score, retryId: 'htR',
        extra: '<div class="rs-extra-stats"><div class="rs-es"><span class="rs-es-num" id="htFC">0</span><span class="rs-es-lbl">Doğru</span></div>' +
          '<div class="rs-es"><span class="rs-es-num" id="htFW">0</span><span class="rs-es-lbl">Yanlış</span></div></div>'
      });
      Modal.open(html, 'hiz');
      Particles.init($('.game-modal-inner')); Particles.confetti(60);
      FX.counter($('#htFC'), this.correct, 600);
      FX.counter($('#htFW'), this.wrong, 600);
      FX.counter($('#htFS'), this.score, 800);
      $('#htR').addEventListener('click', function(e) { FX.ripple(e); HizTesti.start(); });
    }
  };

  /* ═══════════════════════════════════════════
     15. KELİME ÇÖZÜCÜ (Anagram)
     ═══════════════════════════════════════════ */
  var KelimeCozucu = {
    words: ['FELSEFİ','MANTIK','ETİK','İDEA','AHLAK','BİLGİ','AKIL','VARLIK','ERDEM','ÖZGÜR','ADALET','DÜŞÜN'],
    word: '', scrambled: '', guesses: 0, solved: false,
    start: function() {
      this.word = this.words[Math.floor(Math.random() * this.words.length)];
      this.scrambled = this.shuffle(this.word);
      while (this.scrambled === this.word) this.scrambled = this.shuffle(this.word);
      this.guesses = 0; this.solved = false;
      this.render();
    },
    shuffle: function(w) {
      var a = w.split('');
      for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; }
      return a.join('');
    },
    render: function() {
      var html = gameHeader(IC.sparkle, 'Kelime Çözücü', [
        { val: this.guesses + '', lbl: 'Deneme' }
      ], 'linear-gradient(135deg,#14B8A6,#0D9488)');

      html += '<div class="kc-game">' +
        '<p class="kc-desc">Harfleri doğru sıraya dizin!</p>' +
        '<div class="kc-scrambled">';
      for (var i = 0; i < this.scrambled.length; i++) {
        html += '<span class="kc-letter" style="animation-delay:' + (i * 0.08) + 's">' + this.scrambled[i] + '</span>';
      }
      html += '</div>';
      if (this.solved) {
        html += '<div class="kc-win"><span class="rs-badge">' + IC.sparkle + '</span><p>Tebrikler! <strong>' + this.word + '</strong></p><p class="kc-tries">' + this.guesses + ' denemede çözdün!</p>' +
          '<button class="game-btn game-btn-primary fx-ripple-wrap" id="kcR">Yeni Kelime</button></div>';
      } else {
        html += '<div class="kc-input-wrap"><input type="text" class="kc-input" id="kcI" placeholder="Kelimeyi yaz..." maxlength="' + this.word.length + '" autocomplete="off">' +
          '<button class="game-btn game-btn-primary fx-ripple-wrap" id="kcS">Kontrol Et</button></div>' +
          '<button class="game-btn game-btn-outline fx-ripple-wrap kc-shuffle-btn" id="kcSh">' + IC.cycle + ' Karıştır</button>';
      }
      html += '</div>';
      Modal.open(html, 'kelimecoz');
      if (this.solved) {
        Particles.init($('.game-modal-inner')); Particles.confetti(60); Streak.update();
        $('#kcR').addEventListener('click', function(e) { FX.ripple(e); KelimeCozucu.start(); });
      } else {
        var self = this, inp = $('#kcI');
        if (inp) { inp.focus(); inp.addEventListener('keydown', function(e) { if (e.key === 'Enter') self.check(); }); }
        $('#kcS').addEventListener('click', function(e) { FX.ripple(e); self.check(); });
        $('#kcSh').addEventListener('click', function(e) {
          FX.ripple(e);
          self.scrambled = self.shuffle(self.word);
          while (self.scrambled === self.word) self.scrambled = self.shuffle(self.word);
          $$('.kc-letter').forEach(function(l, i) {
            l.textContent = self.scrambled[i];
            FX.pop(l);
          });
        });
      }
    },
    check: function() {
      var inp = $('#kcI'); if (!inp) return;
      var g = inp.value.trim().toLocaleUpperCase('tr-TR');
      this.guesses++;
      if (g === this.word) {
        this.solved = true;
        this.render();
      } else {
        FX.shake(inp);
        FX.screenFlash('rgba(239,68,68,0.1)');
        inp.value = '';
      }
    }
  };

  /* ═══════════════════════════════════════════
     16. FELSEFİ DOĞRU/YANLIŞ (Bilgi Testi)
     ═══════════════════════════════════════════ */
  var FelsefeBilgi = {
    questions: [
      { q: 'Sokrates hiçbir eser yazmamıştır.', a: true },
      { q: 'Kant\'ın "Saf Aklın Eleştirisi" 1781\'de yayımlanmıştır.', a: true },
      { q: 'Nietzsche "Üstinsan" kavramını icat etmiştir.', a: true },
      { q: 'Platon, Aristoteles\'in öğrencisiydi.', a: false },
      { q: 'Descartes "Düşünüyorum, öyleyse varım" demiştir.', a: true },
      { q: 'Epikür acıdan kaçınmayı değil, hazzı ahlakın temeli saymıştır.', a: false },
      { q: 'Konfüçyüs Çin felsefesinin kurucusudur.', a: true },
      { q: 'Simone de Beauvoir varoluşçu feminist bir filozoftur.', a: true },
      { q: 'Hegel\'in diyalektiği tez-antitez-sentez üçlüsüne dayanır.', a: true },
      { q: 'John Locke doğuştan bilgi olduğunu savunmuştur.', a: false },
      { q: 'Stoacılar duyguların kontrol edilmesini savunmuştur.', a: true },
      { q: 'Machiavelli bir Rönesans düşünürüdür.', a: true },
      { q: 'Wittgenstein\'ın ilk büyük eseri "Felsefi Soruşturmalar"dır.', a: false },
      { q: 'Jean-Paul Sartre, Nobel Edebiyat Ödülü\'nü reddetmiştir.', a: true },
      { q: 'Spinoza panteist bir filozoftur.', a: true },
      { q: 'Schopenhauer iyimser bir dünya görüşüne sahiptir.', a: false },
      { q: 'Heidegger "Varlık ve Zaman" kitabını yazmıştır.', a: true },
      { q: 'Mill faydacılık felsefesinin öncülerindendir.', a: true },
      { q: 'Zeno\'nun paradoksları hareketi sorgular.', a: true },
      { q: 'Rousseau toplum sözleşmesi fikrini savunmuştur.', a: true }
    ],
    idx: 0, score: 0, current: [],
    start: function() {
      var all = this.questions.slice();
      for (var i = all.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = all[i]; all[i] = all[j]; all[j] = t; }
      this.current = all.slice(0, 10); this.idx = 0; this.score = 0;
      this.showQ();
    },
    showQ: function() {
      if (this.idx >= this.current.length) { this.finish(); return; }
      var q = this.current[this.idx];

      var html = gameHeader(IC.books, 'Felsefe Bilgi Testi', [
        { val: (this.idx + 1) + '/' + this.current.length, lbl: 'Soru' },
        { val: IC.star + ' ' + this.score, lbl: 'Puan' }
      ], 'linear-gradient(135deg,#7C3AED,#5B21B6)');

      html += '<div class="fb-game">' +
        '<div class="fb-question"><p>' + q.q + '</p></div>' +
        '<div class="fb-choices">' +
        '<button class="fb-btn fb-true fx-ripple-wrap" data-a="true"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M20 6L9 17l-5-5"/></svg><span>Doğru</span></button>' +
        '<button class="fb-btn fb-false fx-ripple-wrap" data-a="false"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg><span>Yanlış</span></button></div></div>';

      Modal.open(html, 'felsefebilgi');
      var self = this;
      $$('.fb-btn').forEach(function(b) {
        b.addEventListener('click', function(e) {
          FX.ripple(e);
          var ans = this.getAttribute('data-a') === 'true';
          var isCorrect = ans === q.a;
          if (isCorrect) {
            self.score += 10;
            this.classList.add('fb-correct');
            FX.screenFlash('rgba(34,197,94,0.1)');
            Particles.init($('.game-modal-inner')); Particles.confetti(15);
          } else {
            this.classList.add('fb-wrong');
            FX.shake(this);
            FX.screenFlash('rgba(239,68,68,0.1)');
          }
          $$('.fb-btn').forEach(function(btn) { btn.style.pointerEvents = 'none'; });
          self.idx++;
          setTimeout(function() { self.showQ(); }, 1200);
        });
      });
    },
    finish: function() {
      Streak.update();
      var html = resultScreen({
        id: 'fbFS', max: this.current.length * 10, score: this.score, retryId: 'fbR'
      });
      Modal.open(html, 'felsefebilgi');
      Particles.init($('.game-modal-inner')); Particles.confetti(80);
      FX.counter($('#fbFS'), this.score, 1000);
      $('#fbR').addEventListener('click', function(e) { FX.ripple(e); FelsefeBilgi.start(); });
    }
  };

  /* ═══════════════════════════════════════════
     SKOR TABLOSU (Leaderboard)
     ═══════════════════════════════════════════ */
  var SkorTablosu = {
    start: function() {
      var html = gameHeader(IC.trophy, 'Skor Tablosu', null, 'linear-gradient(135deg,#F59E0B,#B45309)');
      html += '<div class="lb-game">';

      var stats = [
        { name: 'Alıntı Kimin?', icon: IC.chat, key: 'es_games_alinti', field: 'highScore', max: 100 },
        { name: 'Düşünce Zinciri', icon: IC.chain, key: 'es_games_zincir', field: 'highScore' },
        { name: 'Hafıza Kartları', icon: IC.cards, key: 'es_games_hafiza', field: 'bestMoves' },
        { name: '2048 Felsefe', icon: IC.brain, key: 'es_games_2048', field: 'best' },
        { name: 'Filozof Ruhu', icon: IC.brain, key: 'es_games_filozof', field: 'playCount' }
      ];

      // Streak
      var streak = Storage.get('es_games_streak') || { count: 0 };
      html += '<div class="lb-streak"><span class="lb-streak-fire">' + IC.flame + '</span><span class="lb-streak-num">' + streak.count + '</span><span class="lb-streak-lbl">Gün Serisi</span></div>';

      html += '<div class="lb-list">';
      stats.forEach(function(s) {
        var data = Storage.get(s.key);
        var val = data ? (data[s.field] || 0) : 0;
        var pct = s.max ? Math.min((val / s.max) * 100, 100) : 0;
        html += '<div class="lb-item"><div class="lb-item-left"><span class="lb-item-icon">' + s.icon + '</span><span class="lb-item-name">' + s.name + '</span></div>' +
          '<div class="lb-item-right"><span class="lb-item-val">' + val + '</span>';
        if (s.max) html += '<div class="lb-item-bar"><div class="lb-item-fill" style="width:' + pct + '%"></div></div>';
        html += '</div></div>';
      });

      // Total games played
      var totalPlayed = 0;
      var gameKeys = ['es_games_alinti','es_games_zincir','es_games_filozof','es_games_2048'];
      gameKeys.forEach(function(k) { var d = Storage.get(k); if (d && d.totalPlays) totalPlayed += d.totalPlays; if (d && d.playCount) totalPlayed += d.playCount; });

      html += '</div>';
      html += '<div class="lb-total"><span>Toplam Oyun:</span><strong>' + totalPlayed + '</strong></div>';
      html += '<button class="game-btn game-btn-outline fx-ripple-wrap lb-reset" id="lbReset">Skorları Sıfırla</button>';
      html += '</div>';
      Modal.open(html, 'leaderboard');

      $('#lbReset').addEventListener('click', function(e) {
        FX.ripple(e);
        if (confirm('Tüm skorlar silinecek. Emin misin?')) {
          gameKeys.concat(['es_games_hafiza','es_games_streak']).forEach(function(k) { try { localStorage.removeItem(k); } catch(ex) {} });
          SkorTablosu.start();
        }
      });
    }
  };

  /* ═══════════════════════════════════════════
     17. 3D KÜP BULMACASI
     ═══════════════════════════════════════════ */
  var KupBulmacasi = {
    level: 0, matchCount: 0, faces: [], selected: null, rotX: -25, rotY: 35, dragging: false, lastX: 0, lastY: 0,
    start: function() {
      this.level = 0; this.matchCount = 0; this.selected = null;
      this.showLevel();
    },
    showLevel: function() {
      var data = GAMES_DATA.cubePuzzle[this.level];
      this.faces = data.faces.slice();
      // Shuffle faces for matching
      var shuffled = data.faces.slice();
      for (var i = shuffled.length - 1; i > 0; i--) { var j = Math.floor(Math.random()*(i+1)); var t = shuffled[i]; shuffled[i] = shuffled[j]; shuffled[j] = t; }
      this.matchCount = 0; this.selected = null;
      this.rotX = -25; this.rotY = 35;

      var html = gameHeader('<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 16V8a2 2 0 00-1-1.73l-7-4a2 2 0 00-2 0l-7 4A2 2 0 002 8v8a2 2 0 001 1.73l7 4a2 2 0 002 0l7-4A2 2 0 0021 16z"/><polyline points="3.27 6.96 12 12.01 20.73 6.96"/><line x1="12" y1="22.08" x2="12" y2="12"/></svg>', '3D Küp Bulmacası', [
        { val: (this.level+1)+'/3', lbl: 'Seviye' },
        { val: data.category, lbl: 'Tema' }
      ], 'linear-gradient(135deg,#6366F1,#4F46E5)');

      html += '<div class="kup-game">' +
        '<p class="kup-desc">Küpü döndür ve kavramları eşleştir!</p>' +
        '<div class="kup-scene">' +
        '<div class="kup-cube" id="kupCube" style="transform:rotateX('+this.rotX+'deg) rotateY('+this.rotY+'deg)">';
      var faceNames = ['front','back','right','left','top','bottom'];
      for (var i = 0; i < 6; i++) {
        html += '<div class="kup-face kup-'+faceNames[i]+'" data-idx="'+i+'"><span>'+shuffled[i]+'</span></div>';
      }
      html += '</div></div>';

      // Target list
      html += '<div class="kup-targets"><p class="kup-target-title">Eşleştir:</p><div class="kup-target-list">';
      for (var j = 0; j < data.faces.length; j++) {
        html += '<button class="kup-target fx-ripple-wrap" data-word="'+data.faces[j]+'" id="kt'+j+'">'+data.faces[j]+'</button>';
      }
      html += '</div></div></div>';

      Modal.open(html, 'kup');
      this.bindEvents();
    },
    bindEvents: function() {
      var self = this, cube = $('#kupCube'), scene = $('.kup-scene');
      if (!scene || !cube) return;

      // Drag to rotate
      scene.addEventListener('mousedown', function(e) { self.dragging = true; self.lastX = e.clientX; self.lastY = e.clientY; e.preventDefault(); });
      Modal.addDocListener('mousemove', function(e) {
        if (!self.dragging) return;
        self.rotY += (e.clientX - self.lastX) * 0.5;
        self.rotX -= (e.clientY - self.lastY) * 0.5;
        self.lastX = e.clientX; self.lastY = e.clientY;
        if (cube) cube.style.transform = 'rotateX('+self.rotX+'deg) rotateY('+self.rotY+'deg)';
      });
      Modal.addDocListener('mouseup', function() { self.dragging = false; });

      // Touch rotate
      scene.addEventListener('touchstart', function(e) { self.dragging = true; self.lastX = e.touches[0].clientX; self.lastY = e.touches[0].clientY; }, {passive:true});
      Modal.addDocListener('touchmove', function(e) {
        if (!self.dragging || !e.touches.length) return;
        self.rotY += (e.touches[0].clientX - self.lastX) * 0.5;
        self.rotX -= (e.touches[0].clientY - self.lastY) * 0.5;
        self.lastX = e.touches[0].clientX; self.lastY = e.touches[0].clientY;
        if (cube) cube.style.transform = 'rotateX('+self.rotX+'deg) rotateY('+self.rotY+'deg)';
      });
      Modal.addDocListener('touchend', function() { self.dragging = false; });

      // Face click
      $$('.kup-face').forEach(function(f) {
        f.addEventListener('click', function(e) {
          if (self.selected && self.selected.type === 'face') return;
          FX.ripple(e);
          $$('.kup-face').forEach(function(ff) { ff.classList.remove('kup-selected'); });
          f.classList.add('kup-selected');
          self.selected = { type: 'face', word: f.querySelector('span').textContent, el: f };
          self.checkMatch();
        });
      });

      // Target click
      $$('.kup-target').forEach(function(t) {
        t.addEventListener('click', function(e) {
          FX.ripple(e);
          $$('.kup-target').forEach(function(tt) { tt.classList.remove('kup-selected'); });
          t.classList.add('kup-selected');
          self.selected = { type: 'target', word: t.getAttribute('data-word'), el: t };
          self.checkMatch();
        });
      });
    },
    checkMatch: function() {
      var faceEl = $('.kup-face.kup-selected'), targetEl = $('.kup-target.kup-selected');
      if (!faceEl || !targetEl) return;
      var fw = faceEl.querySelector('span').textContent, tw = targetEl.getAttribute('data-word');
      if (fw === tw) {
        faceEl.classList.add('kup-matched'); targetEl.classList.add('kup-matched');
        faceEl.classList.remove('kup-selected'); targetEl.classList.remove('kup-selected');
        FX.screenFlash('rgba(34,197,94,0.12)'); FX.pop(faceEl); FX.pop(targetEl);
        this.matchCount++; this.selected = null;
        if (this.matchCount >= 6) {
          var self = this;
          setTimeout(function() { self.levelComplete(); }, 600);
        }
      } else {
        FX.shake(faceEl); FX.shake(targetEl);
        FX.screenFlash('rgba(239,68,68,0.1)');
        var self = this;
        setTimeout(function() {
          faceEl.classList.remove('kup-selected'); targetEl.classList.remove('kup-selected');
          self.selected = null;
        }, 500);
      }
    },
    levelComplete: function() {
      this.level++;
      if (this.level < GAMES_DATA.cubePuzzle.length) {
        Particles.init($('.game-modal-inner')); Particles.confetti(30);
        var self = this;
        setTimeout(function() { self.showLevel(); }, 1200);
      } else {
        this.finish();
      }
    },
    finish: function() {
      Streak.update();
      var html = resultScreen({ id:'kupFS', max:3, score:3, retryId:'kupR', sub:'Tüm seviyeleri tamamladın!' });
      Modal.open(html, 'kup');
      Particles.init($('.game-modal-inner')); Particles.confetti(100);
      FX.counter($('#kupFS'), 3, 800);
      $('#kupR').addEventListener('click', function(e) { FX.ripple(e); KupBulmacasi.start(); });
    }
  };

  /* ═══════════════════════════════════════════
     18. REFLEKS TESTİ
     ═══════════════════════════════════════════ */
  var RefleksTesti = {
    score: 0, wrong: 0, timeLeft: 45, category: null, active: [],
    start: function() {
      var cats = GAMES_DATA.reflexCategories;
      this.category = cats[Math.floor(Math.random() * cats.length)];
      this.score = 0; this.wrong = 0; this.timeLeft = 45; this.active = [];
      this.render();
    },
    render: function() {
      var html = gameHeader('<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>', 'Refleks Testi', [
        { val: this.score+'', lbl: 'Puan' },
        { val: this.timeLeft+'s', lbl: 'Süre' }
      ], 'linear-gradient(135deg,#EF4444,#B91C1C)');

      html += '<div class="rfx-game">' +
        '<div class="rfx-category">Sadece <strong>'+this.category.name+'</strong> olanları yakala!</div>' +
        '<div class="rfx-timer-bar"><div class="rfx-timer-fill" id="rfxBar" style="width:100%"></div></div>' +
        '<div class="rfx-arena" id="rfxArena"></div>' +
        '<div class="rfx-score">Doğru: <strong id="rfxScore">0</strong> · Yanlış: <strong id="rfxWrong">0</strong></div>' +
        '</div>';

      Modal.open(html, 'refleks');
      var self = this;
      this.startTimer();
      this.spawnLoop();
    },
    startTimer: function() {
      var self = this;
      Modal._timer = setInterval(function() {
        self.timeLeft--;
        var bar = $('#rfxBar');
        if (bar) bar.style.width = ((self.timeLeft / 45) * 100) + '%';
        if (self.timeLeft <= 10) { var b = bar; if(b) b.classList.add('rfx-urgent'); }
        if (self.timeLeft <= 0) {
          clearInterval(Modal._timer); Modal._timer = null;
          self.active.forEach(function(iv) { clearTimeout(iv); });
          self.finish();
        }
      }, 1000);
    },
    spawnLoop: function() {
      var self = this;
      function spawn() {
        if (self.timeLeft <= 0) return;
        var arena = $('#rfxArena'); if (!arena) return;
        var all = self.category.correct.concat(self.category.wrong);
        var word = all[Math.floor(Math.random() * all.length)];
        var isCorrect = self.category.correct.indexOf(word) >= 0;
        var btn = document.createElement('button');
        btn.className = 'rfx-word fx-ripple-wrap';
        btn.textContent = word;
        btn.style.left = (5 + Math.random() * 70) + '%';
        btn.style.top = (5 + Math.random() * 70) + '%';
        if (isCorrect) btn.classList.add('rfx-correct-word');
        arena.appendChild(btn);
        FX.pop(btn);

        btn.addEventListener('click', function(e) {
          FX.ripple(e);
          if (isCorrect) {
            self.score += 10;
            btn.classList.add('rfx-hit');
            FX.screenFlash('rgba(34,197,94,0.08)');
            var sc = $('#rfxScore'); if (sc) sc.textContent = self.score;
          } else {
            self.wrong++;
            self.score = Math.max(0, self.score - 5);
            FX.shake(btn);
            btn.classList.add('rfx-miss');
            FX.screenFlash('rgba(239,68,68,0.08)');
            var wr = $('#rfxWrong'); if (wr) wr.textContent = self.wrong;
            var sc2 = $('#rfxScore'); if (sc2) sc2.textContent = self.score;
          }
          setTimeout(function() { if (btn.parentNode) btn.parentNode.removeChild(btn); }, 300);
        });

        // Auto-remove after 3s
        var rmTimer = setTimeout(function() { if (btn.parentNode) { btn.classList.add('rfx-fade'); setTimeout(function(){ if(btn.parentNode) btn.parentNode.removeChild(btn); },300); } }, 3000);
        self.active.push(rmTimer);
        Modal._intervals.push(rmTimer);

        // Speed up over time
        var delay = Math.max(400, 1200 - (45 - self.timeLeft) * 18);
        var nextTimer = setTimeout(spawn, delay);
        self.active.push(nextTimer);
        Modal._intervals.push(nextTimer);
      }
      spawn();
    },
    finish: function() {
      Streak.update();
      var prev = Storage.get('es_games_refleks') || { highScore: 0 };
      var isRecord = this.score > prev.highScore;
      if (isRecord) prev.highScore = this.score;
      prev.totalPlays = (prev.totalPlays || 0) + 1;
      Storage.set('es_games_refleks', prev);

      var html = resultScreen({ id:'rfxFS', max:450, score:this.score, retryId:'rfxR', isRecord:isRecord,
        extra:'<p class="rs-sub">Yanlış: '+this.wrong+'</p>' });
      Modal.open(html, 'refleks');
      Particles.init($('.game-modal-inner')); Particles.confetti(60);
      FX.counter($('#rfxFS'), this.score, 1000);
      $('#rfxR').addEventListener('click', function(e) { FX.ripple(e); RefleksTesti.start(); });
    }
  };

  /* ═══════════════════════════════════════════
     19. KAVRAM EŞLEŞTİRME
     ═══════════════════════════════════════════ */
  var KavramEslestirme = {
    round: 0, score: 0, lines: [],
    start: function() {
      this.round = 0; this.score = 0; this.lines = [];
      this.showRound();
    },
    showRound: function() {
      var data = GAMES_DATA.conceptMatching[this.round];
      var pairs = data.pairs.slice();
      // Shuffle right side
      var right = pairs.map(function(p) { return p.concept; });
      for (var i = right.length - 1; i > 0; i--) { var j = Math.floor(Math.random()*(i+1)); var t = right[i]; right[i] = right[j]; right[j] = t; }

      var html = gameHeader('<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M8 3H5a2 2 0 00-2 2v3m18 0V5a2 2 0 00-2-2h-3m0 18h3a2 2 0 002-2v-3M3 16v3a2 2 0 002 2h3"/></svg>', 'Kavram Eşleştirme', [
        { val: (this.round+1)+'/3', lbl: 'Tur' },
        { val: data.theme, lbl: 'Tema' },
        { val: this.score+'', lbl: 'Puan' }
      ], 'linear-gradient(135deg,#F59E0B,#D97706)');

      html += '<div class="esl-game">' +
        '<p class="esl-desc">Filozofları kavramlarıyla eşleştir!</p>' +
        '<div class="esl-columns"><div class="esl-left">';
      pairs.forEach(function(p, i) {
        html += '<button class="esl-item esl-philosopher fx-ripple-wrap" data-name="'+p.philosopher+'" id="eslL'+i+'">'+p.philosopher+'</button>';
      });
      html += '</div><svg class="esl-svg" id="eslSvg"></svg><div class="esl-right">';
      right.forEach(function(c, i) {
        html += '<button class="esl-item esl-concept fx-ripple-wrap" data-name="'+c+'" id="eslR'+i+'">'+c+'</button>';
      });
      html += '</div></div></div>';

      Modal.open(html, 'eslesme');
      this.bindSelection(pairs);
    },
    bindSelection: function(pairs) {
      var self = this, selectedLeft = null, matched = 0;

      $$('.esl-philosopher').forEach(function(btn) {
        btn.addEventListener('click', function(e) {
          FX.ripple(e);
          $$('.esl-philosopher').forEach(function(b) { b.classList.remove('esl-active'); });
          btn.classList.add('esl-active');
          selectedLeft = btn.getAttribute('data-name');
        });
      });

      $$('.esl-concept').forEach(function(btn) {
        btn.addEventListener('click', function(e) {
          FX.ripple(e);
          if (!selectedLeft) { FX.shake(btn); return; }
          var concept = btn.getAttribute('data-name');
          // Check if correct
          var correct = false;
          pairs.forEach(function(p) { if (p.philosopher === selectedLeft && p.concept === concept) correct = true; });

          if (correct) {
            var leftEl = $('.esl-philosopher.esl-active');
            if (leftEl) { leftEl.classList.add('esl-matched'); leftEl.classList.remove('esl-active'); leftEl.style.pointerEvents='none'; }
            btn.classList.add('esl-matched'); btn.style.pointerEvents='none';
            self.score += 20;
            FX.screenFlash('rgba(34,197,94,0.1)'); FX.pop(btn);
            // Draw line
            self.drawLine(leftEl, btn);
            matched++; selectedLeft = null;
            if (matched >= 5) {
              setTimeout(function() { self.nextRound(); }, 800);
            }
          } else {
            FX.shake(btn); FX.screenFlash('rgba(239,68,68,0.1)');
            self.score = Math.max(0, self.score - 5);
            selectedLeft = null;
            $$('.esl-philosopher').forEach(function(b) { b.classList.remove('esl-active'); });
          }
        });
      });
    },
    drawLine: function(from, to) {
      var svg = $('#eslSvg'); if (!svg || !from || !to) return;
      var container = $('.esl-columns');
      if (!container) return;
      var cr = container.getBoundingClientRect();
      svg.setAttribute('width', cr.width);
      svg.setAttribute('height', cr.height);
      svg.style.width = cr.width + 'px';
      svg.style.height = cr.height + 'px';
      var fr = from.getBoundingClientRect(), tr = to.getBoundingClientRect();
      var line = document.createElementNS('http://www.w3.org/2000/svg','line');
      line.setAttribute('x1', fr.right - cr.left); line.setAttribute('y1', fr.top + fr.height/2 - cr.top);
      line.setAttribute('x2', tr.left - cr.left); line.setAttribute('y2', tr.top + tr.height/2 - cr.top);
      line.setAttribute('stroke', '#5E8A65'); line.setAttribute('stroke-width', '2');
      line.setAttribute('class', 'esl-line');
      svg.appendChild(line);
    },
    nextRound: function() {
      this.round++;
      if (this.round < GAMES_DATA.conceptMatching.length) {
        Particles.init($('.game-modal-inner')); Particles.confetti(25);
        var self = this;
        setTimeout(function() { self.showRound(); }, 800);
      } else {
        this.finish();
      }
    },
    finish: function() {
      Streak.update();
      var html = resultScreen({ id:'eslFS', max:300, score:this.score, retryId:'eslR' });
      Modal.open(html, 'eslesme');
      Particles.init($('.game-modal-inner')); Particles.confetti(80);
      FX.counter($('#eslFS'), this.score, 1000);
      $('#eslR').addEventListener('click', function(e) { FX.ripple(e); KavramEslestirme.start(); });
    }
  };

  /* ═══════════════════════════════════════════
     20. FELSEFE LABİRENTİ
     ═══════════════════════════════════════════ */
  var FelsefeLabirenti = {
    grid: [], rows: 11, cols: 11, px: 1, py: 1, ex: 9, ey: 9,
    qIdx: 0, score: 0, moves: 0,
    start: function() {
      this.generateMaze();
      this.px = 1; this.py = 1; this.score = 0; this.moves = 0; this.qIdx = 0;
      this.render();
    },
    generateMaze: function() {
      var r = this.rows, c = this.cols;
      // Init grid: 1=wall, 0=path
      this.grid = [];
      for (var i = 0; i < r; i++) {
        this.grid[i] = [];
        for (var j = 0; j < c; j++) this.grid[i][j] = 1;
      }
      // DFS maze generation
      var stack = [[1,1]], visited = {};
      this.grid[1][1] = 0; visited['1,1'] = true;
      var dirs = [[0,-2],[0,2],[-2,0],[2,0]];
      while (stack.length) {
        var cur = stack[stack.length-1];
        var neighbors = [];
        for (var d = 0; d < dirs.length; d++) {
          var ny = cur[0]+dirs[d][0], nx = cur[1]+dirs[d][1];
          if (ny>0 && ny<r-1 && nx>0 && nx<c-1 && !visited[ny+','+nx]) neighbors.push([ny,nx,dirs[d]]);
        }
        if (neighbors.length) {
          var n = neighbors[Math.floor(Math.random()*neighbors.length)];
          this.grid[n[0]][n[1]] = 0;
          this.grid[cur[0]+n[2][0]/2][cur[1]+n[2][1]/2] = 0;
          visited[n[0]+','+n[1]] = true;
          stack.push([n[0],n[1]]);
        } else {
          stack.pop();
        }
      }
      // Ensure exit is accessible
      this.grid[this.ey][this.ex] = 0;
      this.grid[this.ey-1][this.ex] = 0;
      // Add question points (3 points)
      this.questionPoints = [];
      var midPoints = [[3,3],[5,5],[7,7]];
      for (var q = 0; q < midPoints.length; q++) {
        var mp = midPoints[q];
        this.grid[mp[0]][mp[1]] = 0;
        this.questionPoints.push({ y: mp[0], x: mp[1], answered: false });
      }
    },
    render: function() {
      var html = gameHeader('<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18M9 21V9"/></svg>', 'Felsefe Labirenti', [
        { val: this.score+'', lbl: 'Puan' },
        { val: this.moves+'', lbl: 'Adım' }
      ], 'linear-gradient(135deg,#8B5CF6,#7C3AED)');

      html += '<div class="lab-game">' +
        '<p class="lab-desc">Çıkışı bul! Soru noktalarına ulaş.</p>' +
        '<div class="lab-maze-wrap"><div class="lab-maze" id="labMaze">';

      for (var y = 0; y < this.rows; y++) {
        for (var x = 0; x < this.cols; x++) {
          var cls = 'lab-cell';
          if (this.grid[y][x] === 1) cls += ' lab-wall';
          if (y === this.py && x === this.px) cls += ' lab-player';
          if (y === this.ey && x === this.ex) cls += ' lab-exit';
          var isQ = false;
          for (var q = 0; q < this.questionPoints.length; q++) {
            if (this.questionPoints[q].y === y && this.questionPoints[q].x === x && !this.questionPoints[q].answered) { cls += ' lab-question'; isQ = true; }
          }
          html += '<div class="'+cls+'" data-x="'+x+'" data-y="'+y+'"></div>';
        }
      }
      html += '</div></div>';

      // Mobile controls
      html += '<div class="lab-controls">' +
        '<button class="lab-dir lab-up fx-ripple-wrap" data-dir="up"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="18 15 12 9 6 15"/></svg></button>' +
        '<div class="lab-lr">' +
        '<button class="lab-dir lab-left fx-ripple-wrap" data-dir="left"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="15 18 9 12 15 6"/></svg></button>' +
        '<button class="lab-dir lab-right fx-ripple-wrap" data-dir="right"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="9 18 15 12 9 6"/></svg></button>' +
        '</div>' +
        '<button class="lab-dir lab-down fx-ripple-wrap" data-dir="down"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="6 9 12 15 18 9"/></svg></button>' +
        '</div></div>';

      Modal.open(html, 'labirent');

      // Keyboard
      var self = this;
      Modal._keyH = function(e) {
        var map = { ArrowUp:'up', ArrowDown:'down', ArrowLeft:'left', ArrowRight:'right', w:'up', s:'down', a:'left', d:'right' };
        if (map[e.key]) { e.preventDefault(); self.move(map[e.key]); }
      };
      document.addEventListener('keydown', Modal._keyH);

      // Touch controls
      $$('.lab-dir').forEach(function(b) {
        b.addEventListener('click', function(e) { FX.ripple(e); self.move(this.getAttribute('data-dir')); });
      });
    },
    move: function(dir) {
      var nx = this.px, ny = this.py;
      if (dir === 'up') ny--; else if (dir === 'down') ny++;
      else if (dir === 'left') nx--; else if (dir === 'right') nx++;

      if (ny < 0 || ny >= this.rows || nx < 0 || nx >= this.cols || this.grid[ny][nx] === 1) return;

      this.px = nx; this.py = ny; this.moves++;

      // Check question point
      for (var q = 0; q < this.questionPoints.length; q++) {
        var qp = this.questionPoints[q];
        if (qp.x === nx && qp.y === ny && !qp.answered) {
          qp.answered = true;
          this.showQuestion(q);
          return;
        }
      }

      // Check exit
      if (nx === this.ex && ny === this.ey) { this.finish(); return; }

      this.updateBoard();
    },
    updateBoard: function() {
      var cells = $$('.lab-cell');
      cells.forEach(function(c) {
        c.classList.remove('lab-player');
        var x = parseInt(c.getAttribute('data-x')), y = parseInt(c.getAttribute('data-y'));
        if (x === this.px && y === this.py) c.classList.add('lab-player');
      }.bind(this));
    },
    showQuestion: function(qIndex) {
      var questions = GAMES_DATA.mazeQuestions;
      var qi = this.qIdx % questions.length;
      var q = questions[qi]; this.qIdx++;
      var opts = [q.a].concat(q.wrong);
      // Shuffle
      for (var i = opts.length-1; i>0; i--) { var j = Math.floor(Math.random()*(i+1)); var t = opts[i]; opts[i] = opts[j]; opts[j] = t; }

      var html = gameHeader('<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 015.83 1c0 2-3 3-3 3"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>', 'Labirent Sorusu', null, 'linear-gradient(135deg,#8B5CF6,#7C3AED)');

      html += '<div class="lab-q">' +
        '<p class="lab-q-text">'+q.q+'</p>' +
        '<div class="lab-q-opts">';
      opts.forEach(function(o) {
        html += '<button class="lab-q-opt fx-ripple-wrap" data-ans="'+o+'">'+o+'</button>';
      });
      html += '</div></div>';

      Modal.open(html, 'labirent');
      var self = this;
      $$('.lab-q-opt').forEach(function(btn) {
        btn.addEventListener('click', function(e) {
          FX.ripple(e);
          $$('.lab-q-opt').forEach(function(b) { b.style.pointerEvents='none'; });
          if (btn.getAttribute('data-ans') === q.a) {
            btn.classList.add('lab-q-correct');
            self.score += 30;
            FX.screenFlash('rgba(34,197,94,0.1)');
          } else {
            btn.classList.add('lab-q-wrong');
            $$('.lab-q-opt').forEach(function(b) { if(b.getAttribute('data-ans')===q.a) b.classList.add('lab-q-correct'); });
            FX.screenFlash('rgba(239,68,68,0.1)');
          }
          setTimeout(function() { self.render(); }, 1200);
        });
      });
    },
    finish: function() {
      Streak.update();
      var bonus = Math.max(0, 100 - this.moves);
      this.score += bonus;
      var html = resultScreen({ id:'labFS', max:190, score:this.score, retryId:'labR',
        extra:'<p class="rs-sub">'+this.moves+' adımda çıktın! Bonus: +'+bonus+'</p>' });
      Modal.open(html, 'labirent');
      Particles.init($('.game-modal-inner')); Particles.confetti(80);
      FX.counter($('#labFS'), this.score, 1000);
      $('#labR').addEventListener('click', function(e) { FX.ripple(e); FelsefeLabirenti.start(); });
    }
  };

  /* ═══════ HUB CONTROLLER ═══════ */
  var games = {
    filozof: FilozofTest, gunun: GununSorusu, kavram: KavramBulmacasi,
    alinti: AlintiKimin, kelime: KelimeAvi, zincir: DusunceZinciri,
    sudoku: Sudoku, sayi: SayiTahmini, hafiza: HafizaKartlari,
    felsefe2048: Felsefe2048, zaman: ZamanCizelgesi, portre: DusunurPortresi,
    ikilem: Felsefeİkilem, hiz: HizTesti,
    kelimecoz: KelimeCozucu, felsefebilgi: FelsefeBilgi,
    kup: KupBulmacasi, refleks: RefleksTesti,
    eslesme: KavramEslestirme, labirent: FelsefeLabirenti,
    skorTablosu: SkorTablosu
  };

  /* ═══════ CATEGORY FILTER ═══════ */
  function initCategoryFilter() {
    var tabs = $$('.games-filter-tab');
    var cards = $$('.game-hub-card');
    if (!tabs.length || !cards.length) return;

    tabs.forEach(function(tab) {
      tab.addEventListener('click', function() {
        tabs.forEach(function(t) { t.classList.remove('active'); });
        this.classList.add('active');
        var filter = this.getAttribute('data-filter');

        cards.forEach(function(card) {
          var cat = card.getAttribute('data-category') || '';
          if (filter === 'all' || cat === filter) {
            card.classList.remove('filtered-out');
          } else {
            card.classList.add('filtered-out');
          }
        });

        // Re-layout: move filtered-out cards to end visually
        var grid = $('.games-hub-grid');
        if (grid) {
          var visible = cards.filter(function(c) { return !c.classList.contains('filtered-out'); });
          var hidden = cards.filter(function(c) { return c.classList.contains('filtered-out'); });
          visible.forEach(function(c) { grid.appendChild(c); });
          hidden.forEach(function(c) { grid.appendChild(c); });
        }
      });
    });
  }

  /* ═══════ PROGRESS DASHBOARD ═══════ */
  function initProgressDashboard() {
    var dashboard = $('#progressDashboard');
    if (!dashboard) return;

    var xpData = XP.get();
    var streakData = Streak.getData();
    var todayPlayed = 0;
    var totalGamesPlayed = 0;

    // Count today's games & total
    var gameKeys = Object.keys(games);
    gameKeys.forEach(function(key) {
      var todayKey = Storage.todayKey('game_' + key);
      if (Storage.get(todayKey)) todayPlayed++;
      var allTime = Storage.get('game_played_' + key);
      if (allTime) totalGamesPlayed += allTime;
    });

    var levelProgress = (xpData.total % 100);
    dashboard.innerHTML =
      '<div class="pd-stats">' +
        '<div class="pd-stat">' +
          '<div class="pd-stat-value">' + xpData.level + '</div>' +
          '<div class="pd-stat-label">Seviye</div>' +
          '<div class="pd-xp-bar"><div class="pd-xp-fill" style="width:' + levelProgress + '%"></div></div>' +
          '<div class="pd-stat-sub">' + xpData.total + ' XP</div>' +
        '</div>' +
        '<div class="pd-stat">' +
          '<div class="pd-stat-value">' + todayPlayed + '<span class="pd-stat-max">/' + gameKeys.length + '</span></div>' +
          '<div class="pd-stat-label">Bugün Oynanan</div>' +
        '</div>' +
        '<div class="pd-stat">' +
          '<div class="pd-stat-value">' + (streakData.count || 0) + '</div>' +
          '<div class="pd-stat-label">Gün Serisi</div>' +
        '</div>' +
      '</div>';
  }

  function init() {
    Modal.init(); Streak.init();
    initCategoryFilter();
    initProgressDashboard();

    // Card click handlers
    $$('.ghc-btn[data-game]').forEach(function(b) {
      b.addEventListener('click', function(e) {
        e.preventDefault(); e.stopPropagation();
        FX.ripple(e);
        var g = this.getAttribute('data-game');
        if (games[g]) games[g].start();
      });
    });
    $$('.game-hub-card').forEach(function(card) {
      card.addEventListener('click', function(e) {
        if (e.target.closest('.ghc-btn')) return;
        var g = this.getAttribute('data-game');
        if (games[g]) games[g].start();
      });
    });

    // Ambient hub particles
    var hubGrid = $('.games-hub-grid');
    if (hubGrid) {
      hubGrid.addEventListener('mouseenter', function() {
        var cards = $$('.game-hub-card');
        cards.forEach(function(c, i) {
          c.style.animationDelay = (i * 0.05) + 's';
        });
      });
    }
  }

/** Tek bir oyunu başlatır. Rota bileşeni tarafından çağrılır. */
export function startGame(key) {
  Modal.init();
  Streak.init();
  var g = games[key];
  if (!g) return false;
  Modal.safeRun(function () { g.start(); });
  return true;
}

/** Hub sayfasındaki ilerleme panosu ve kategori süzgeci. */
export function initHub() {
  Streak.init();
  try { initCategoryFilter(); } catch (e) { /* süzgeç bu sayfada yok */ }
  try { initProgressDashboard(); } catch (e) { /* pano bu sayfada yok */ }
}

/** Rotadan çıkarken sayaçları ve dinleyicileri temizler. */
export function stopGame() {
  try { Modal.close(); } catch (e) { /* zaten kapalı */ }
}

export var GAME_KEYS = Object.keys(games);
