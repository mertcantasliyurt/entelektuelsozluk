/**
 * Başlıklardan konuk / eş sunucu ve seri tespiti.
 *
 * Arşiv üç ayrı adlandırma kuşağı taşıyor:
 *   1. erken KDS  →  "Konu with Buğra"          (düzenli eş sunucular)
 *   2. seriler    →  "GEEK KAFA #3|| Harry Potter Evreni"
 *   3. güncel KDS →  "Demir Demirkan ile Zamanda Saklı Hikayeler"
 */
import { trLower } from '../../src/lib/text.mjs';

const CAP = '[A-ZÇĞİÖŞÜ]';
const LOW = "[a-zçğıöşüâîû]";
const NAME = `${CAP}${LOW}+(?:\\s+${CAP}${LOW}+){0,3}`;

// "… with Buğra" — erken dönem eş sunucular; tek ad geçerlidir.
const WITH_RE = new RegExp(`\\bwith\\s+(${CAP}${LOW}+(?:\\s+${CAP}${LOW}+)?)\\s*$`, 'u');

// "Demir Demirkan ile …" / "Ahmet Uygur'la …" / "… Ahmet Uygur'un Perspektifinden"
const ILE_RE = new RegExp(`(${NAME})\\s+ile\\s`, 'u');
const APOS_RE = new RegExp(`(${NAME})['’‘](?:la|le)\\s`, 'u');
const PERSP_RE = new RegExp(
  `(${NAME})['’‘]?(?:n[ıiuü]n|[ıiuü]n)?\\s+(?:perspektifinden|gözünden|penceresinden|anlatımıyla)`, 'iu');

// Kalıba uyan ama kişi olmayan baş sözcükler.
const NOT_PEOPLE = new Set([
  'bilinç', 'kafamda', 'yapay', 'modern', 'büyük', 'entelektüel', 'kendini',
  'kendi', 'hayatın', 'insanın', 'dünyanın', 'zamanın', 'sanatın', 'aklın',
  'bir', 'iki', 'yeni', 'eski', 'son', 'ilk', 'her', 'tüm', 'bu', 'şu',
  'felsefi', 'psikolojik', 'sosyal', 'dijital', 'güçlü', 'derin', 'ortaya',
  'günümüz', 'olağan', 'aptal', 'kadim', 'hatırlı', 'ekşi', 'spor', 'geek',
  'doğduğun', 'verilerle', 'yükseliş', 'kuruluştan', 'komplo', 'popüler',
  'milliyetçilik', 'özgürlük', 'saygı', 'enerji', 'piyasa', 'kaygı',
  'farkında', 'inanmak', 'demokrasilerde', 'feministler', 'kaotik',
  'türkiyede', 'türkiye', 'islamiyet', 'osmanlı', 'corona', 'nedir',
]);

/** Adın gerçekten kişi adı gibi durup durmadığı. */
function plausibleName(name) {
  const first = trLower(name.split(/\s+/)[0]);
  if (NOT_PEOPLE.has(first)) return false;
  if (first.length < 3) return false;
  // Bağlaç içeren yakalama kişi değil, bir tamlamadır:
  // "Schopenhauer, Nietzsche ve Taoist Felsefe Perspektifinden" gibi.
  if (/\s(?:ve|veya|ile|ya da)\s/i.test(name)) return false;
  if (name.includes(',')) return false;
  return true;
}

/**
 * @param {string} title
 * @param {'es'|'kds'} [show] Yayın; ES denemelerinde tarihî figürler konuk sayılmaz.
 * @returns {{name:string, role:'konuk'|'es-sunucu'}|null}
 */
export function extractPerson(title, show = 'kds') {
  const t = title.trim();

  // 1) "with X" — kalıp satır sonunda olduğu için en güvenilir olanı.
  const w = t.match(WITH_RE);
  if (w && plausibleName(w[1])) return { name: w[1].trim(), role: 'konuk' };

  // 2) Başlık parçalara ayrılıp "X ile" aranır (çoğu kez iki nokta sonrası).
  //    "X'in gözünden" kalıbı yalnızca KDS'de konuk anlamına gelir; ES'te
  //    "Victor Hugo'nun Gözünden…" bir deneme başlığıdır, konuk değil.
  const patterns = show === 'kds' ? [ILE_RE, APOS_RE, PERSP_RE] : [ILE_RE, APOS_RE];
  const segments = t.split(/[:|—–]|\|\|/).map((s) => s.trim()).filter(Boolean);

  for (const seg of [...segments, t]) {
    for (const re of patterns) {
      const m = seg.match(re);
      if (!m) continue;
      const name = m[1].trim();
      if (!plausibleName(name)) continue;
      if (name.split(/\s+/).length < 2) continue; // "ile" kalıbında tek ad kabul edilmez
      return { name, role: 'konuk' };
    }
  }
  return null;
}

/**
 * Seri tespiti.
 * @returns {{title:string, kind:'numarali'|'baslik'|'parca', part:number|null}|null}
 */
export function extractSeries(title) {
  const t = title.trim();

  // "GEEK KAFA #3|| …", "Spor Akademisi #1 || …", "GÜÇ SAHİBİ … # 1.YASA : …"
  const numbered = t.match(/^(.{3,60}?)\s*#\s*(\d+)/u);
  if (numbered) {
    const name = numbered[1].replace(/[\s|/]+$/, '').trim();
    if (name.length >= 3) return { title: name, kind: 'numarali', part: Number(numbered[2]) };
  }

  // "Yükseliş (Bölüm 2) Osmanlı İmparatorluğu"
  const parted = t.match(/^(.{3,60}?)\s*\(\s*Bölüm\s*(\d+)\s*\)/iu);
  if (parted) {
    const name = parted[1].trim();
    if (name.length >= 3) return { title: name, kind: 'parca', part: Number(parted[2]) };
  }

  // "Ümit Akçakaya ile Jung'un Psikolojik Arketipleri: Self"
  const idx = t.lastIndexOf(':');
  if (idx >= 8) {
    const head = t.slice(0, idx).trim();
    if (head.split(/\s+/).length >= 3 && head.length <= 70) {
      return { title: head, kind: 'baslik', part: null };
    }
  }
  return null;
}
