/**
 * Türkçe için kelime sınırına saygılı anahtar kelime eşleştirme.
 *
 * Neden gerekli: düz `includes()` Türkçede sessizce yanlış eşleşir.
 * En pahalı örneği — her açıklamada geçen "bu bölümde" ifadesi,
 * "ölüm" anahtar kelimesini tetikleyip tüm arşivi Varoluş kümesine
 * sürüklüyordu. Ek almış sözcükleri yakalamak için ön ek eşleşmesi,
 * kısa sözcüklerde yanlış pozitifi önlemek için tam eşleşme kullanılır.
 */
import { trLower } from '../../src/lib/text.mjs';

const PREFIX_MIN = 4; // bu uzunluktan itibaren ön ek eşleşmesi güvenli

export function tokenize(text) {
  return trLower(text)
    .replace(/[^\p{L}\p{N}\s]+/gu, ' ')
    .split(/\s+/)
    .filter(Boolean);
}

/** Metni bir kez hazırlar; aynı metne karşı çok anahtar kelime denenecekse ucuzdur. */
export function prepare(text) {
  const tokens = tokenize(text);
  return { tokens, set: new Set(tokens), joined: ' ' + tokens.join(' ') + ' ' };
}

/** Tek bir anahtar kelimenin hazırlanmış metinde geçip geçmediği. */
export function matches(prepared, keyword) {
  const kw = trLower(keyword).trim();
  if (!kw) return false;

  // Çok sözcüklü kalıp: ayırt edici olduğu için doğrudan dizi araması yeterli.
  if (kw.includes(' ')) return prepared.joined.includes(' ' + kw + ' ')
    || prepared.joined.includes(' ' + kw);

  if (kw.length < PREFIX_MIN) return prepared.set.has(kw);

  if (prepared.set.has(kw)) return true;
  for (const t of prepared.tokens) if (t.startsWith(kw)) return true;
  return false;
}

/** Ağırlıklı [kelime, ağırlık] listesinden toplam puan. */
export function scoreKeywords(prepared, keywords) {
  let total = 0;
  const hits = [];
  for (const [kw, w] of keywords) {
    if (matches(prepared, kw)) { total += w; hits.push(kw); }
  }
  return { total, hits };
}
