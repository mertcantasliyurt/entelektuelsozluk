# Entelektüel Sözlük & Kafamda Deli Sorular

İki podcast'in arşivini tek bir yerde toplayan site.
Kavramlar hap bilgi hâlinde, sorular uzun sohbetler hâlinde.

**[entelektuelsozluk.com](https://entelektuelsozluk.com)**

165 bölüm · 197 sayfa · 22 kişi · 4 seri

---

## Tasarım

Site tek bir malzeme üzerine kurulu: **kelime**.

Arşiv zaten bir sözlük — kimi bölüm tek bir kelimeden ibaret: *Zaman*, *Kan*,
*Uyku*, *Kabala*, *Spinoza*. Bu yüzden tasarım kartlar ve ızgaralar yerine
tipografiyi malzeme olarak kullanıyor: devasa ölçekli serif, neredeyse siyah
zemin, ve yalnızca iki yayını ayırt etmek için kullanılan iki renk.

Kart yok, rozet yok, kenar çubuğu yok. Yazı, çizgi ve boşluk.

### Hareket

Tek bir `requestAnimationFrame` döngüsü var; her etki oradan besleniyor.
Ayrı döngüler yerine tek döngü, hem kare bütçesini ölçülebilir kılıyor hem de
sitenin "tek fizik" hissini veriyor.

| Etki | Ne yapar |
| --- | --- |
| Kaydırma hızı → eğilme | Sayfa hızlandığında yazı hafifçe yatar, durunca yerine oturur |
| İmleç alanı | İmlece yaklaşan kelimeler ondan kaçar |
| Sürüklenen şerit | Sözlük maddeleri hiç durmadan akar; kaydırma yönü ve hızı akışı değiştirir |
| Satır / harf açılımı | Başlıklar maskeden satır satır ya da harf harf çıkar |
| Perde geçişi | Sayfa kararır, yeni sayfa yazısıyla birlikte açılır |

Kaydırma bilinçli olarak **yerel** bırakıldı. Transform tabanlı yumuşak
kaydırma `position: fixed`'i bozuyor, klavye ve mobil ivmeyi zayıflatıyor.
Bunun yerine kaydırmanın *hızı* okunup tipografiye aktarılıyor — kinetik his
korunuyor, erişilebilirlik bozulmuyor.

`prefers-reduced-motion` açıkken tüm hareket durur, hiçbir içerik kaybolmaz.

---

## Hızlı başlangıç

```bash
npm install
npm run data      # RSS'ten bölümleri çeker
npm run dev       # http://localhost:4321
```

Node 20+ gerekir.

| Komut | Ne yapar |
| --- | --- |
| `npm run data` | İki Anchor akışını çeker, normalize eder, konu/kişi/seri çıkarır |
| `npm run build` | Veriyi tazeler, OG görselini üretir, siteyi derler |
| `npm run build:offline` | Ağa çıkmadan derler |
| `npm run preview` | Derlenmiş siteyi 4321 portunda sunar |
| `npm test` | Gerçek Chromium'da rota, oynatıcı, erişilebilirlik ve mobil testleri |
| `npm run audit` | Kırık bağlantı, meta eksiği, sayfa ağırlığı, sitemap tutarlılığı |

Test ve denetim için önce `npm run preview` çalışıyor olmalı.

---

## Yapı

```
scripts/            build öncesi veri işleme
  fetch-feeds.mjs     RSS → src/data/episodes.json
  build-graph.mjs     sınıflandırma, kişi ve seri tespiti
  lib/topics.mjs      konu anahtar kelimeleri
  lib/match.mjs       Türkçe kelime sınırına saygılı eşleştirme
  lib/people.mjs      konuk ve seri kalıpları
  test-site.mjs       tarayıcı testleri
  audit.mjs           statik denetim

src/
  data/               üretilen JSON (depoya işlenir — ağ çökse de build çalışır)
  lib/                veri erişimi, metin yardımcıları, site sabitleri
  styles/             tokenlar ve temel katman
  components/         gezinme, oynatıcı, alt bilgi, satır listesi
  scripts/            motion, player, contact, share
  layouts/            Base
  pages/              rotalar

server/index.ts     site Worker'ı: statik varlıklar + /api/contact
worker/             zamanlanmış RSS gözcüsü
```

### Veri katmanı

`npm run data` iki RSS akışını çeker, açıklamaları temizler, başlıklardan konu,
kişi ve seri çıkarır.

Türkçe eşleştirme özel dikkat istiyor: düz `includes()` sessizce yanlış
eşleşiyor. En pahalı örneği — her açıklamada geçen "bu bölümde" ifadesi
"ölüm" anahtar kelimesini tetikleyip arşivin dörtte birini yanlış kümeye
sürüklüyordu. `lib/match.mjs` bu yüzden kelime sınırına saygılı: dört harften
kısa anahtarlar tam, uzun olanlar ön ek eşleşir.

Kişi tespiti üç adlandırma kuşağını tanıyor: erken KDS'nin `… with Buğra`
kalıbı, `GEEK KAFA #3||` biçimli seriler, ve güncel `Demir Demirkan ile …`
kalıbı.

---

## Yayına alma

Site Cloudflare'de **Worker** olarak yayınlanıyor (Pages değil):

```bash
npm run build
npx wrangler deploy
```

Alan adı Cloudflare'de "Worker özel alan adı" olarak bağlı. Başka bir Worker'a
çevirmek gerekirse `PUT /accounts/{acc}/workers/domains` gövdesine
`override_existing_origin: true` koymak yeterli — bağlama silinmeden atomik
olarak devredilir, DNS'e dokunulmaz, kesinti olmaz.

`public/_redirects` eski adresleri 301 ile yeni rotalara bağlar,
`public/_headers` önbellek ve güvenlik başlıklarını ayarlar.

### RSS otomasyonu

`worker/` altındaki zamanlanmış Worker her gün akışları kontrol eder ve yeni
bölüm varsa dağıtımı tetikler.

```bash
cd worker
npx wrangler kv namespace create STATE     # çıkan id'yi wrangler.toml'a yaz
npx wrangler secret put DEPLOY_HOOK_URL
npx wrangler deploy
```

---

## Yapılandırılması gerekenler

Site bunlar olmadan da tam çalışır.

**İletişim formu.** `RESEND_API_KEY` tanımlanana kadar form kullanıcıya
dürüstçe "sunucu üzerinden gönderim kapalı" der ve mesajı hazır hâlde e-posta
istemcisine aktarır. Anahtar girildiğinde doğrudan gönderir.

**Ziyaretçi ölçümü.** Henüz bağlı değil.

> Yapılandırılmamış bir özellik burada çalışıyormuş gibi davranmaz — sessizce
> başarısız olmaktansa ne olduğunu söyler.

---

## Lisans

Kod MIT. Bölüm içeriği, ses kayıtları ve metinler Mert Can Taşlıyurt'a aittir.
