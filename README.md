# Düşünce Uzayı — entelektuelsozluk.com

Entelektüel Sözlük ve Kafamda Deli Sorular arşivini, liste yerine gezilebilir
bir düşünce haritası olarak sunan site.

**165 bölüm · 229 sayfa · 10 konu kümesi · 22 kişi · 20 oyun**

---

## Hızlı başlangıç

```bash
npm install
npm run data      # RSS'ten bölümleri çeker, haritayı hesaplar
npm run dev       # http://localhost:4321
```

Node 20+ gerekir. Bu makinede `~/.local/node` altına kuruldu ve `~/.zshrc`
içine `PATH` satırı eklendi; yeni bir terminalde `node -v` çalışır.

## Komutlar

| Komut | Ne yapar |
| --- | --- |
| `npm run data` | İki Anchor akışını çeker, normalize eder, konu/kişi/seri çıkarır, galaksi yerleşimini hesaplar |
| `npm run build` | Veriyi tazeler, OG görselini üretir, siteyi derler |
| `npm run build:offline` | Ağa çıkmadan derler (elde duran veriyle) |
| `npm run preview` | Derlenmiş siteyi 4321 portunda sunar |
| `npm test` | Gerçek Chromium'da 39 test: rotalar, sahne, oynatıcı, oyunlar, mobil, JS-kapalı |
| `npm run audit` | Kırık bağlantı, meta eksiği, sayfa ağırlığı, sitemap tutarlılığı |
| `npm run fonts` | Yazı tiplerini yeniden indirir (yalnızca gerekirse) |

Test ve denetim için önce `npm run preview` çalışıyor olmalı.

## Yapı

```
scripts/          build öncesi veri işleme
  fetch-feeds.mjs   RSS → src/data/episodes.json
  build-graph.mjs   sınıflandırma, kişi/seri tespiti, 3B yerleşim
  lib/topics.mjs    konu anahtar kelimeleri
  lib/match.mjs     Türkçe kelime sınırına saygılı eşleştirme
  lib/people.mjs    konuk ve seri kalıpları
  make-og.mjs       sosyal paylaşım görseli
  test-site.mjs     tarayıcı testleri
  audit.mjs         statik denetim

src/
  data/             üretilen JSON (depoya işlenir — ağ çökse de build çalışır)
  lib/              veri erişimi, metin yardımcıları, site sabitleri
  styles/           tokenlar, temel stiller, oyun stilleri
  components/       nav, footer, oynatıcı, takımyıldız, arama, kartlar
  scripts/          istemci modülleri (her biri astro:page-load'a bağlanır)
  games/            oyun motoru, içerik ve katalog
  pages/            rotalar

functions/api/    Cloudflare Pages Function — iletişim formu
worker/           zamanlanmış RSS gözcüsü
```

## Nasıl çalışıyor

**Veri build anında hazırlanır.** `npm run data` iki RSS akışını çeker,
açıklamaları temizler, başlıklardan konu/kişi/seri çıkarır ve 165 düğümün
3B koordinatını hesaplar. Tarayıcıya hiçbir hesap düşmez; sahne yalnızca
hazır koordinatları çizer.

**Harita kodlaması veriye bağlıdır:**

| Görsel kanal | Ne anlatır |
| --- | --- |
| Konum (sarmal kol) | Konu kümesi |
| Merkezden uzaklık | Eskilik — yeni bölümler içeride |
| Boyut | Bölüm süresi |
| Renk | Yayın (turuncu ES, yeşil KDS) |
| Çizgi | Ortak kavram, aynı seri veya aynı kişi |

**Takımyıldız tek kapı değil.** 165 bölüm sayfasının tamamı statik HTML;
sahne hiç yüklenmeden çalışırlar. Sahnenin tam klavye ve ekran okuyucu
eşdeğeri her zaman sayfada duruyor.

**Ses sayfa geçişinde kesilmez.** Oynatıcı `transition:persist` ile korunan
tek kalıcı adadır; gezinirken `<audio>` düğümü yeniden oluşturulmaz.

## Ölçülen değerler

| Ölçüt | Değer |
| --- | --- |
| Ana sayfa HTML | 19,8 KB gzip |
| İlk yük JS | 17,5 KB gzip |
| CSS (rota başına bölünmüş) | en çok 24,3 KB gzip |
| three.js | 125 KB — yalnızca `/uzay` ve ana sayfa sahnesi |
| Oyun motoru | 38 KB — yalnızca oyun rotaları |
| İç bağlantı | 10.601 denetlendi, kırık yok |

## Yayına alma

Cloudflare Pages, Git bağlantısıyla:

- **Build komutu:** `npm run build`
- **Çıktı dizini:** `dist`
- **Node sürümü:** 20 veya üzeri (`NODE_VERSION` değişkeni)

`public/_redirects` eski adresleri yeni rotalara 301 ile bağlar,
`public/_headers` önbellek ve güvenlik başlıklarını ayarlar.

### RSS otomasyonu

`worker/` altındaki zamanlanmış Worker her gün akışları kontrol eder ve yeni
bölüm varsa Pages dağıtımını tetikler.

```bash
cd worker
npx wrangler kv namespace create STATE     # çıkan id'yi wrangler.toml'a yaz
npx wrangler secret put DEPLOY_HOOK_URL    # Pages → Builds → Deploy hook adresi
npx wrangler deploy
```

Elle kontrol: `GET /check` (tetiklemez), `POST /run` (gerekiyorsa tetikler).

## Yapılandırılması gereken iki şey

Site bunlar olmadan da tam çalışır; yalnızca aşağıdaki iki özellik bekler.

**1. İletişim formu.** `RESEND_API_KEY` tanımlanana kadar form kullanıcıya
dürüstçe "sunucu üzerinden gönderim kapalı" der ve mesajı hazır hâlde
e-posta istemcisine aktarır. Anahtar girildiğinde doğrudan gönderir.
Değişkenler `.env.example` dosyasında listeli.

**2. Ziyaretçi ölçümü.** Analitik henüz bağlı değil. Cloudflare Web
Analytics (çerezsiz, tek satır) veya GA4 eklenebilir.

> Eski sitede bu ikisi yer tutucu değerlerle duruyordu: analitik hiç veri
> toplamamış, form hiçbir mesajı iletmemiş, bülten kaydı ise hiçbir yere
> gitmiyordu. Yeni sitede yapılandırılmamış bir özellik çalışıyormuş gibi
> davranmaz.

## Bakım

Yeni bölüm yayınladığınızda hiçbir şey yapmanız gerekmez — Worker akışı
görür ve site kendini tazeler. Elle tetiklemek isterseniz `npm run build`.

Konu sınıflandırmasını değiştirmek için `scripts/lib/topics.mjs` içindeki
anahtar kelimeleri düzenleyip `npm run data` çalıştırın. Eşleştirme kelime
sınırına saygılıdır: dört harften kısa anahtarlar tam, uzun olanlar ön ek
eşleşir — bu yüzden ekli biçimleri yazmanız gerekmez.
