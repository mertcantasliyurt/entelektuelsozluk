// Türkçe metin yardımcıları — slug üretimi, HTML temizliği, süre biçimlendirme.

const TR_MAP = {
  ç: 'c', Ç: 'c', ğ: 'g', Ğ: 'g', ı: 'i', I: 'i', İ: 'i', i: 'i',
  ö: 'o', Ö: 'o', ş: 's', Ş: 's', ü: 'u', Ü: 'u',
  â: 'a', Â: 'a', î: 'i', Î: 'i', û: 'u', Û: 'u', ê: 'e', Ê: 'e',
  é: 'e', É: 'e', è: 'e', ó: 'o', á: 'a', ñ: 'n', ø: 'o', å: 'a',
  ' ': ' ', '’': '', "'": '', '‘': '', '"': '', '“': '', '”': '',
};

/** Türkçe karakterleri koruyarak küçük harfe çevirir (I/İ tuzağı dahil). */
export function trLower(s) {
  return String(s).replace(/İ/g, 'i').replace(/I/g, 'ı').toLowerCase();
}

/** URL'de kullanılabilir sade slug. Türkçe harfleri latin karşılıklarına indirger. */
export function slugify(s, maxLen = 72) {
  let out = '';
  for (const ch of String(s)) {
    out += Object.prototype.hasOwnProperty.call(TR_MAP, ch) ? TR_MAP[ch] : ch;
  }
  out = out
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/&[a-z]+;/g, ' ')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
  if (out.length > maxLen) {
    out = out.slice(0, maxLen).replace(/-[^-]*$/, '').replace(/-+$/, '');
  }
  return out || 'bolum';
}

/** Aynı slug birden fazla kez çıkarsa sonuna sayı ekleyerek tekilleştirir. */
export function uniqueSlug(base, taken) {
  let s = base, n = 2;
  while (taken.has(s)) s = `${base}-${n++}`;
  taken.add(s);
  return s;
}

const ENTITIES = {
  '&amp;': '&', '&lt;': '<', '&gt;': '>', '&quot;': '"', '&#39;': "'",
  '&apos;': "'", '&nbsp;': ' ', '&hellip;': '…', '&mdash;': '—',
  '&ndash;': '–', '&rsquo;': '’', '&lsquo;': '‘', '&ldquo;': '“', '&rdquo;': '”',
};

export function decodeEntities(s) {
  return String(s)
    .replace(/&(?:amp|lt|gt|quot|#39|apos|nbsp|hellip|mdash|ndash|rsquo|lsquo|ldquo|rdquo);/g, (m) => ENTITIES[m] || m)
    .replace(/&#(\d+);/g, (_, d) => String.fromCodePoint(Number(d)))
    .replace(/&#x([0-9a-f]+);/gi, (_, h) => String.fromCodePoint(parseInt(h, 16)));
}

/** Etiketleri sökerek düz metin üretir. */
export function stripHtml(html) {
  return decodeEntities(
    String(html)
      .replace(/<br\s*\/?>/gi, '\n')
      .replace(/<\/p>/gi, '\n\n')
      // Kalın etiketler açıklamalarda "İletişim:", "Instagram:" gibi başlıkları
      // işaretliyor. Öncesine satır sonu koymazsak, hashtag bloğu silinince
      // metinler birbirine yapışıyor ("…gmail.comInstagram:").
      .replace(/<(strong|b|h[1-6]|li|div|p)\b[^>]*>/gi, '\n$&')
      .replace(/<[^>]+>/g, '')
  ).replace(/[ \t]+/g, ' ').replace(/\n{3,}/g, '\n\n').trim();
}

// Açıklamaların sonundaki sabit tanıtım blokları — sayfada gürültü yapıyor.
const PROMO_PATTERNS = [
  /(?:^|\n)\s*#\S+(?:\s+#\S+)*\s*$/gm,
  /(?:^|\n)\s*İletişim\s*:.*$/gim,
  /(?:^|\n)\s*Instagram\s*:.*$/gim,
  /(?:^|\n)\s*Spotify\s*:.*$/gim,
  /(?:^|\n)\s*YouTube\s*:.*$/gim,
  /(?:^|\n)\s*Apple Podcasts?\s*:.*$/gim,
  /(?:^|\n)\s*Bize (?:ulaşın|yazın).*$/gim,
  /(?:^|\n)\s*Destek ol.*$/gim,
  /(?:^|\n)\s*---+\s*$/gm,
];

/** Açıklamadan tekrarlayan tanıtım/hashtag bloklarını ayıklar. */
export function cleanDescription(html) {
  let text = stripHtml(html);
  for (const re of PROMO_PATTERNS) text = text.replace(re, '');

  // Gövde içine serpiştirilmiş hashtag kümelerini de temizle.
  text = text.replace(/(?:#[\wçğıöşüÇĞİÖŞÜâîû]+\s*){3,}/g, ' ');

  // Yapışık kalmış adres–etiket çiftlerini ayır: "…com/urunKitapyurdu:" gibi.
  text = text.replace(/(https?:\/\/\S+?)((?:[A-ZÇĞİÖŞÜ][a-zçğıöşü]+)\s*:)/g, '$1\n$2');
  text = text.replace(/([a-z0-9](?:\.com|\.net|\.org|\.tr))((?:[A-ZÇĞİÖŞÜ][a-zçğıöşü]+)\s*:)/g, '$1\n$2');

  return text.replace(/[ \t]+/g, ' ').replace(/\n{3,}/g, '\n\n').trim();
}

const URL_RE = /(https?:\/\/[^\s<>"']+|www\.[^\s<>"']+)/g;

/**
 * Metni düz parça ve bağlantı parçalarına böler.
 * Bileşenler bunu kullanarak URL'leri tıklanabilir kılar; uzun adresler
 * böylece hem kısalır hem satır sonu alabilir.
 */
export function linkify(text) {
  const parts = [];
  let last = 0;
  for (const m of String(text).matchAll(URL_RE)) {
    const i = m.index ?? 0;
    // Cümle sonu noktalaması adresin parçası sayılmasın.
    let url = m[0].replace(/[.,;:!?)\]]+$/, '');
    if (i > last) parts.push({ type: 'text', value: text.slice(last, i) });
    parts.push({ type: 'link', value: url, href: url.startsWith('http') ? url : `https://${url}` });
    last = i + url.length;
  }
  if (last < text.length) parts.push({ type: 'text', value: text.slice(last) });
  return parts;
}

/** Bağlantı metnini kısaltır: uzun adresler alan adı + kısa kuyruk olarak görünür. */
export function shortUrl(url, max = 42) {
  const clean = url.replace(/^https?:\/\//, '').replace(/^www\./, '').replace(/\/$/, '');
  if (clean.length <= max) return clean;
  const slash = clean.indexOf('/');
  const host = slash > 0 ? clean.slice(0, slash) : clean;
  return `${host}/…${clean.slice(-Math.max(8, max - host.length - 3))}`;
}

/** Belirli uzunlukta, kelime ortasından kesmeyen özet. */
export function excerpt(text, len = 180) {
  const t = String(text).replace(/\s+/g, ' ').trim();
  if (t.length <= len) return t;
  return t.slice(0, len).replace(/\s+\S*$/, '') + '…';
}

/** "HH:MM:SS", "MM:SS" veya saniye değerini saniyeye çevirir. */
export function durationToSeconds(v) {
  if (v == null) return 0;
  const s = String(v).trim();
  if (/^\d+$/.test(s)) return Number(s);
  const parts = s.split(':').map(Number);
  if (parts.some(Number.isNaN)) return 0;
  return parts.reduce((acc, p) => acc * 60 + p, 0);
}

/** Saniyeyi "1 sa 04 dk" / "10 dk 57 sn" biçimine getirir. */
export function humanDuration(sec) {
  const s = Math.max(0, Math.round(Number(sec) || 0));
  const h = Math.floor(s / 3600);
  const m = Math.floor((s % 3600) / 60);
  const ss = s % 60;
  if (h > 0) return `${h} sa ${String(m).padStart(2, '0')} dk`;
  if (m > 0) return `${m} dk ${String(ss).padStart(2, '0')} sn`;
  return `${ss} sn`;
}

/** Oynatıcı için "12:34" / "1:02:03". */
export function clockDuration(sec) {
  const s = Math.max(0, Math.round(Number(sec) || 0));
  const h = Math.floor(s / 3600);
  const m = Math.floor((s % 3600) / 60);
  const ss = s % 60;
  return h > 0
    ? `${h}:${String(m).padStart(2, '0')}:${String(ss).padStart(2, '0')}`
    : `${m}:${String(ss).padStart(2, '0')}`;
}

const AYLAR = ['Ocak', 'Şubat', 'Mart', 'Nisan', 'Mayıs', 'Haziran',
  'Temmuz', 'Ağustos', 'Eylül', 'Ekim', 'Kasım', 'Aralık'];

/** ISO tarihi "19 Mayıs 2026" biçiminde yazar. */
export function trDate(iso) {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return '';
  return `${d.getUTCDate()} ${AYLAR[d.getUTCMonth()]} ${d.getUTCFullYear()}`;
}
