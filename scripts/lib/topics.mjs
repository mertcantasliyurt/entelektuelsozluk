// Konu sınıflandırma sözlüğü ve Türkçe durak kelimeler.
//
// Eşleştirme match.mjs üzerinden yapılır: 4 harften kısa anahtarlar tam,
// uzun olanlar ön ek eşleşir. Bu yüzden burada ekli biçimleri (…nin, …ler)
// yazmaya gerek yoktur; kökü yazmak yeterlidir.

export const TOPICS = [
  { id: 'felsefe',   name: 'Felsefe',       blurb: 'Varlık, bilgi, ahlak ve düşünce tarihinin büyük soruları.' },
  { id: 'varolus',   name: 'Varoluş',       blurb: 'Anlam, özgürlük, ölüm ve absürt karşısında insan.' },
  { id: 'psikoloji', name: 'Psikoloji',     blurb: 'Zihin, bilinçaltı, arketipler ve davranışın kökleri.' },
  { id: 'norobilim', name: 'Nörobilim',     blurb: 'Beyin, bilinç, uyku ve sinirbilimin sınırları.' },
  { id: 'bilim',     name: 'Bilim',         blurb: 'Fizik, matematik, evrim, kaos ve doğanın yasaları.' },
  { id: 'toplum',    name: 'Toplum',        blurb: 'Siyaset, ekonomi, kimlik, medya ve birlikte yaşama.' },
  { id: 'sanat',     name: 'Sanat',         blurb: 'Edebiyat, resim, müzik, sinema ve yaratıcılığın hâlleri.' },
  { id: 'tarih',     name: 'Tarih',         blurb: 'Uygarlıklar, dönüm noktaları ve geçmişin bugüne izleri.' },
  { id: 'inanc',     name: 'İnanç',         blurb: 'Din, maneviyat, ezoterizm ve inancın insandaki yeri.' },
  { id: 'popkultur', name: 'Popüler Kültür', blurb: 'Fantastik evrenler, spor, oyun ve gündelik kültür.' },
  { id: 'sohbet',    name: 'Sohbet',        blurb: 'Konuklarla açık uçlu, doğal akan konuşmalar.' },
];

export const TOPIC_IDS = TOPICS.map((t) => t.id);

export const TOPIC_KEYWORDS = {
  felsefe: [
    ['felsefe', 6], ['filozof', 6], ['sokrates', 6], ['platon', 6], ['aristo', 6],
    ['kant', 5], ['hegel', 6], ['nietzsche', 6], ['schopenhauer', 6], ['spinoza', 6],
    ['descartes', 6], ['kierkegaard', 6], ['sartre', 6], ['camus', 6], ['heidegger', 6],
    ['epistemoloji', 6], ['ontoloji', 6], ['metafizik', 6], ['etik', 3],
    ['pragmatizm', 6], ['stoacı', 6], ['nihilizm', 6], ['determinizm', 6],
    ['skeptisizm', 6], ['şüphecilik', 5], ['tümevarım', 6], ['tümdengelim', 6],
    ['nedensellik', 6], ['modalite', 6], ['postmodernizm', 5], ['idealizm', 5],
    ['rasyonalizm', 6], ['ampirizm', 6], ['diyalektik', 6], ['aydınlanma', 3],
    ['düşünür', 4], ['bilgelik', 3], ['dogma', 3], ['düalist', 5],
    ['ayn rand', 6], ['pisagor', 5], ['öğreti', 3], ['ahlak', 3],
    ['hakikat', 4], ['merak', 3], ['sorgula', 3], ['erdem', 4],
  ],
  varolus: [
    ['varoluş', 7], ['anlam krizi', 7], ['absürt', 6], ['yabancılaşma', 6],
    ['yalnızlık', 4], ['özgürlük', 3], ['kader', 4], ['ölüm', 4], ['hiçlik', 6],
    ['umutsuzluk', 5], ['endişe', 4], ['anlam arayışı', 6], ['kimlik arayışı', 4],
    ['benlik', 4], ['irade', 4], ['sıradanlık', 4], ['aidiyet', 4],
    ['overthink', 4], ['sıkışmışlık', 5], ['kabullenme', 4],
  ],
  psikoloji: [
    ['psikoloji', 7], ['psikolojik', 6], ['jung', 7], ['freud', 7], ['arketip', 7],
    ['bilinçaltı', 6], ['bilinçdışı', 6], ['persona', 5], ['anima', 6], ['animus', 6],
    ['travma', 6], ['terapi', 6], ['psikoterapi', 7], ['motivasyon', 5],
    ['davranış', 3], ['kişilik', 5], ['empati', 5], ['narsis', 6], ['bağlanma', 4],
    ['plasebo', 7], ['milgram', 7], ['itaat', 4], ['öz saygı', 5], ['duygusal', 3],
    ['korku', 3], ['kaygı', 4], ['mükemmeliyetçi', 5], ['alışkanlık', 4],
    ['bağımlılık', 5], ['tükenmişlik', 6], ['farkındalık', 4], ['gölge', 3],
    ['kişisel gelişim', 4], ['mutluluk', 4], ['başarı', 4], ['ilişki', 3],
    ['aşk', 4], ['saygı', 3], ['özgüven', 5], ['utanç', 4], ['suçluluk', 4],
  ],
  norobilim: [
    ['nörobilim', 7], ['nörolog', 7], ['beyin', 6], ['nöron', 7], ['dopamin', 7],
    ['serotonin', 7], ['bilinç', 4], ['hafıza', 4], ['bellek', 5], ['uyku', 5],
    ['rüya', 5], ['nefes', 4], ['meditasyon', 5], ['plastisite', 7], ['sinir sistemi', 6],
    ['algı', 3], ['dikkat', 3],
  ],
  bilim: [
    ['bilim', 4], ['fizik', 6], ['kuantum', 7], ['evrim', 6], ['matematik', 7],
    ['kaos teorisi', 7], ['kelebek etkisi', 7], ['fraktal', 7], ['franktal', 7],
    ['entropi', 7], ['termodinamik', 7], ['görelilik', 7], ['güneş sistemi', 7],
    ['astronomi', 7], ['genetik', 6], ['fotokimya', 7], ['kimya', 5],
    ['biyoloji', 6], ['yapay zeka', 5], ['yapay zekâ', 5], ['algoritma', 6],
    ['şifreleme', 6], ['pisagor teoremi', 7], ['olasılık', 4], ['istatistik', 5],
    ['kan', 4], ['virüs', 5], ['iklim', 5], ['darwin', 6], ['teknoloji', 3],
    ['simülasyon', 4],
  ],
  toplum: [
    ['toplum', 5], ['sosyal medya', 6], ['siyaset', 6], ['ekonomi', 6],
    ['kapitalizm', 7], ['komünizm', 7], ['liberalizm', 7], ['sosyalizm', 7],
    ['siyonizm', 7], ['köktencilik', 7], ['nativizm', 7], ['luddist', 7],
    ['ludizm', 7], ['sığınmacı', 7], ['mülteci', 7], ['bireysellik', 6],
    ['kolektivizm', 7], ['influencer', 6], ['dijital çağ', 5], ['eğitim', 5],
    ['girişimcilik', 6], ['bitcoin', 7], ['finans', 6], ['yatırım', 5],
    ['çokkültürlülük', 7], ['aktivizm', 6], ['propaganda', 6], ['hukuk', 5],
    ['demokrasi', 6], ['milliyetçilik', 6], ['feminist', 6], ['komplo', 5],
    ['kimlik', 3],
    ['medya', 4], ['piyasa', 4], ['göç', 4],
  ],
  sanat: [
    ['sanat', 5], ['edebiyat', 7], ['şiir', 6], ['senfoni', 7], ['beethoven', 7],
    ['van gogh', 7], ['frida kahlo', 7], ['leonardo', 7], ['da vinci', 7],
    ['shakespeare', 7], ['dostoyevski', 7], ['victor hugo', 7], ['orwell', 7],
    ['oğuz atay', 7], ['yaşar kemal', 7], ['oscar wilde', 7], ['dante', 6],
    ['kafka', 6], ['tolstoy', 7], ['sinema', 6], ['matrix', 6],
    ['tiyatro', 6], ['romantizm', 6], ['estetik', 6], ['yaratıcılık', 4],
    ['yazarlık', 6], ['destan', 4], ['ilahi komedya', 7], ['cesur yeni dünya', 7],
    ['arabesk', 6], ['demirkubuz', 7], ['ressam', 6], ['besteci', 6],
    ['roman', 4], ['müzik', 4], ['film', 4],
  ],
  tarih: [
    ['tarih', 5], ['atatürk', 7], ['mustafa kemal', 7], ['cumhuriyet', 7],
    ['osmanlı', 7], ['ayasofya', 7], ['sezar', 6], ['antik', 5],
    ['imparatorluk', 6], ['uygarlık', 6], ['medeniyet', 6], ['devrim', 4],
    ['islamın yayılışı', 7], ['30 ağustos', 7], ['kadim', 4], ['selçuklu', 7],
    ['türk tarihi', 6], ['savaş', 3], ['zafer', 3],
  ],
  inanc: [
    ['astroloji', 7], ['burç', 6], ['fal', 5], ['ezoterik', 7], ['kabala', 7],
    ['mehdi', 7], ['selefilik', 7], ['tarikat', 6], ['sufizm', 7], ['tasavvuf', 7],
    ['zerdüşt', 6], ['budizm', 6], ['taoist', 6], ['dört asil hakikat', 7],
    ['sekülerizm', 6], ['ateizm', 7], ['deizm', 7], ['tanrı', 5], ['ilahi', 4],
    ['maneviyat', 6], ['ruhsal', 4], ['reenkarnasyon', 7], ['karma', 5],
    ['theta', 6], ['zero limit', 6], ['şifa', 5], ['islamiyet', 6],
    ['din', 4], ['islam', 5], ['inanç', 4], ['dua', 5], ['peygamber', 6],
  ],
  popkultur: [
    ['tolkien', 7], ['harry potter', 7], ['orta dünya', 7], ['fantastik', 6],
    ['futbol', 7], ['galatasaray', 7], ['fenerbahçe', 7], ['beşiktaş', 7],
    ['formula', 7], ['motor sporları', 7], ['nba', 7], ['basketbol', 7],
    ['spor', 4], ['popüler kültür', 7], ['spotify', 6], ['tidal', 7],
    ['dizi', 4], ['oyun', 3], ['geek', 7], ['evren', 3], ['fight club', 6],
    ['ekşi', 6], ['sosyal medya fenomeni', 5],
  ],
  sohbet: [
    ['sohbet', 4], ['söyleşi', 5], ['röportaj', 5], ['muhabbet', 5],
    ['bilinç akışı', 4], ['spontane', 4],
  ],
};

export const STOPWORDS = new Set(`
ve veya ile ama fakat ancak çünkü ki de da ise için gibi kadar daha çok az
bir bu şu o ben sen biz siz onlar bunlar şunlar hangi nasıl neden niçin ne
her hep hiç bazı tüm bütün kendi kendine kendini kendisi
mi mı mu mü mıydı miydi değil var yok olan olarak olur oldu olmak
ya yani iken üzere göre doğru karşı önce sonra arada
en pek çokça oldukça hem
bölüm bölümde bölümünde bölümün podcast konu konuya konusunda konuyu
şey şeyler birçok birkaç
sadece yalnızca ayrıca özellikle mesela örneğin
bugün dün yarın şimdi artık henüz zaten
evet hayır tamam peki
bunu şunu onu bize size onlara
dair üzerine hakkında birlikte
nedir kimdir nelerdir mıdır midir
bizim sizin onun benim senin
edilir edilen eden yapan yapılan ediyoruz ediyor yapıyor
alt üst dış yan ara
büyük küçük yeni eski iyi kötü güzel
insan insanın insanlar hayat hayatın yaşam dünya dünyanın
ele alıyoruz bakıyoruz konuşuyoruz anlatıyoruz tartışıyoruz
with
`.trim().split(/\s+/));
