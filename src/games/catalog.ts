/**
 * Oyun kataloğu. Anahtarlar motor kayıt tablosuyla birebir eşleşir;
 * her oyun kendi rotasında yayınlanır: /kesif/<key>
 */

export const CATEGORIES = [
  { id: 'hepsi', name: 'Hepsi' },
  { id: 'kisilik', name: 'Kişilik' },
  { id: 'bulmaca', name: 'Bulmaca' },
  { id: 'hafiza', name: 'Hafıza' },
  { id: 'hiz', name: 'Hız' },
  { id: '3d', name: '3B' },
] as const;

export interface Game {
  key: string;
  title: string;
  cat: string;
  grad: string;
  desc: string;
}

/** Kart simgeleri — eski siteden taşındı, emoji yerine çizgi ikon. */
export const ICONS: Record<string, string> = {
  "filozof": "<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\"><circle cx=\"12\" cy=\"12\" r=\"10\"/><path d=\"M12 16v-4\"/><path d=\"M12 8h.01\"/></svg>",
  "gunun": "<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\"><path d=\"M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707\"/><circle cx=\"12\" cy=\"12\" r=\"4\"/></svg>",
  "kavram": "<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\"><rect x=\"3\" y=\"3\" width=\"18\" height=\"18\" rx=\"2\"/><path d=\"M9 3v18\"/><path d=\"M15 3v18\"/><path d=\"M3 9h18\"/><path d=\"M3 15h18\"/></svg>",
  "alinti": "<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\"><path d=\"M3 21c3 0 7-1 7-8V5c0-1.25-.756-2.017-2-2H4c-1.25 0-2 .75-2 1.972V11c0 1.25.75 2 2 2 1 0 1 0 1 1v1c0 1-1 2-2 2s-1 .008-1 1.031V21z\"/><path d=\"M15 21c3 0 7-1 7-8V5c0-1.25-.757-2.017-2-2h-4c-1.25 0-2 .75-2 1.972V11c0 1.25.75 2 2 2h.75c0 2.25.25 4-2.75 4v3c0 1 0 1 1 1z\"/></svg>",
  "kelime": "<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\"><path d=\"M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z\"/></svg>",
  "zincir": "<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\"><path d=\"M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71\"/><path d=\"M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71\"/></svg>",
  "sudoku": "<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\"><rect x=\"3\" y=\"3\" width=\"18\" height=\"18\" rx=\"1\"/><line x1=\"9\" y1=\"3\" x2=\"9\" y2=\"21\"/><line x1=\"15\" y1=\"3\" x2=\"15\" y2=\"21\"/><line x1=\"3\" y1=\"9\" x2=\"21\" y2=\"9\"/><line x1=\"3\" y1=\"15\" x2=\"21\" y2=\"15\"/></svg>",
  "sayi": "<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\"><circle cx=\"12\" cy=\"12\" r=\"10\"/><path d=\"M8 12h8\"/><path d=\"M12 8v8\"/></svg>",
  "hafiza": "<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\"><rect x=\"2\" y=\"4\" width=\"8\" height=\"8\" rx=\"1\"/><rect x=\"14\" y=\"4\" width=\"8\" height=\"8\" rx=\"1\"/><rect x=\"2\" y=\"14\" width=\"8\" height=\"8\" rx=\"1\"/><rect x=\"14\" y=\"14\" width=\"8\" height=\"8\" rx=\"1\"/></svg>",
  "felsefe2048": "<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\"><rect x=\"3\" y=\"3\" width=\"7\" height=\"7\" rx=\"1\"/><rect x=\"14\" y=\"3\" width=\"7\" height=\"7\" rx=\"1\"/><rect x=\"3\" y=\"14\" width=\"7\" height=\"7\" rx=\"1\"/><rect x=\"14\" y=\"14\" width=\"7\" height=\"7\" rx=\"1\"/></svg>",
  "zaman": "<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\"><circle cx=\"12\" cy=\"12\" r=\"10\"/><polyline points=\"12 6 12 12 16 14\"/></svg>",
  "portre": "<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\"><path d=\"M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2\"/><circle cx=\"12\" cy=\"7\" r=\"4\"/></svg>",
  "ikilem": "<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\"><path d=\"M12 3l9 4.5v9L12 21l-9-4.5v-9L12 3z\"/><path d=\"M12 12l9-4.5\"/><path d=\"M12 12v9\"/><path d=\"M12 12L3 7.5\"/></svg>",
  "hiz": "<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\"><path d=\"M13 2L3 14h9l-1 8 10-12h-9l1-8z\"/></svg>",
  "kelimecoz": "<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\"><path d=\"M4 7V4h16v3\"/><path d=\"M9 20h6\"/><path d=\"M12 4v16\"/></svg>",
  "felsefebilgi": "<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\"><path d=\"M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z\"/><path d=\"M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z\"/></svg>",
  "eslesme": "<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\"><path d=\"M8 3H5a2 2 0 00-2 2v3m18 0V5a2 2 0 00-2-2h-3m0 18h3a2 2 0 002-2v-3M3 16v3a2 2 0 002 2h3\"/></svg>",
  "kup": "<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M12 2l9 5v10l-9 5-9-5V7z\"/><path d=\"M12 12l9-5M12 12v10M12 12L3 7\"/></svg>",
  "labirent": "<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x=\"3\" y=\"3\" width=\"18\" height=\"18\" rx=\"2\"/><path d=\"M7 3v10h6V7h4\"/><path d=\"M7 17h10\"/></svg>"
};

export const GAMES: Game[] = [
  { key: 'filozof', title: 'Filozof Ruhu', cat: 'kisilik', grad: 'linear-gradient(135deg,#8B5CF6,#6D28D9)',
    desc: 'Hangi filozofa benziyorsun? Altı felsefi soruyla ruhunu keşfet.' },
  { key: 'gunun', title: 'Günün Sorusu', cat: 'kisilik', grad: 'linear-gradient(135deg,#F59E0B,#D97706)',
    desc: 'Her gün yeni bir felsefi soru. Topluluğun ne düşündüğünü gör.' },
  { key: 'kavram', title: 'Kavram Bulmacası', cat: 'bulmaca', grad: 'linear-gradient(135deg,#10B981,#059669)',
    desc: 'Günün beş harfli felsefi kavramını altı denemede bul.' },
  { key: 'alinti', title: 'Alıntı Kimin?', cat: 'hafiza', grad: 'linear-gradient(135deg,#EC4899,#DB2777)',
    desc: 'Ünlü alıntıları doğru düşünüre eşle. On tur, on beşer saniye.' },
  { key: 'kelime', title: 'Kelime Avı', cat: 'hafiza', grad: 'linear-gradient(135deg,#3B82F6,#2563EB)',
    desc: 'On çarpı on harf ızgarasında gizlenmiş felsefi terimleri bul.' },
  { key: 'zincir', title: 'Düşünce Zinciri', cat: 'hiz', grad: 'linear-gradient(135deg,#F97316,#EA580C)',
    desc: 'Altmış saniyede birbirine bağlanan kavramları arka arkaya yaz.' },
  { key: 'sudoku', title: 'Sudoku', cat: 'bulmaca', grad: 'linear-gradient(135deg,#06B6D4,#0891B2)',
    desc: 'Klasik dokuz çarpı dokuz Sudoku, üç zorluk seviyesiyle.' },
  { key: 'sayi', title: 'Sayı Tahmini', cat: 'bulmaca', grad: 'linear-gradient(135deg,#EF4444,#DC2626)',
    desc: 'Dört basamaklı gizli sayıyı ipuçlarıyla çöz. Mastermind kuralları.' },
  { key: 'hafiza', title: 'Hafıza Kartları', cat: 'hafiza', grad: 'linear-gradient(135deg,#A855F7,#9333EA)',
    desc: 'Filozof ve kavram çiftlerini eşleştir; hafızanı sına.' },
  { key: 'felsefe2048', title: '2048 Felsefe', cat: 'bulmaca', grad: 'linear-gradient(135deg,#84CC16,#65A30D)',
    desc: 'Kavramları birleştir, felsefi zirveye ulaş. Klasik 2048 mekaniği.' },
  { key: 'zaman', title: 'Zaman Çizelgesi', cat: 'hafiza', grad: 'linear-gradient(135deg,#D946EF,#A21CAF)',
    desc: 'Düşünürleri ve olayları doğru kronolojik sıraya yerleştir.' },
  { key: 'portre', title: 'Düşünür Portresi', cat: 'hafiza', grad: 'linear-gradient(135deg,#0EA5E9,#0369A1)',
    desc: 'İpuçlarından düşünürü bul. Ne kadar az ipucu, o kadar çok puan.' },
  { key: 'ikilem', title: 'Felsefi İkilem', cat: 'kisilik', grad: 'linear-gradient(135deg,#F43F5E,#BE123C)',
    desc: 'Tramvay problemi gibi klasik ikilemlerde tarafını seç.' },
  { key: 'hiz', title: 'Hız Testi', cat: 'hiz', grad: 'linear-gradient(135deg,#FB923C,#EA580C)',
    desc: 'Otuz saniyede kaç felsefe sorusunu doğru cevaplayabilirsin?' },
  { key: 'kelimecoz', title: 'Kelime Çözücü', cat: 'bulmaca', grad: 'linear-gradient(135deg,#14B8A6,#0D9488)',
    desc: 'Karışık harflerden felsefi kavramı çıkar. Anagram bulmacası.' },
  { key: 'felsefebilgi', title: 'Felsefe Bilgi Testi', cat: 'bulmaca', grad: 'linear-gradient(135deg,#7C3AED,#5B21B6)',
    desc: 'Felsefe tarihinden doğru–yanlış soruları. On soruluk kısa sınav.' },
  { key: 'kup', title: '3B Küp Bulmacası', cat: '3d', grad: 'linear-gradient(135deg,#6366F1,#4F46E5)',
    desc: 'Üç boyutlu küpü döndür ve felsefi kavramları eşleştir.' },
  { key: 'refleks', title: 'Refleks Testi', cat: 'hiz', grad: 'linear-gradient(135deg,#EF4444,#B91C1C)',
    desc: 'Doğru kategorideki kelimeleri yakala. Kırk beş saniyen var.' },
  { key: 'eslesme', title: 'Kavram Eşleştirme', cat: 'hafiza', grad: 'linear-gradient(135deg,#F59E0B,#D97706)',
    desc: 'Düşünürleri kavramlarıyla eşleştir. Üç tur, her turda beş çift.' },
  { key: 'labirent', title: 'Felsefe Labirenti', cat: '3d', grad: 'linear-gradient(135deg,#8B5CF6,#7C3AED)',
    desc: 'Labirentte yolunu bul; her kavşakta bir felsefi soru bekliyor.' },
];

export const getGame = (key: string) => GAMES.find((g) => g.key === key);
