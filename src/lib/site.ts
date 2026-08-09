export const SITE = {
  url: 'https://entelektuelsozluk.com',
  name: 'Entelektüel Sözlük & Kafamda Deli Sorular',
  shortName: 'Düşünce Uzayı',
  author: 'Mert Can Taşlıyurt',
  email: 'entelektuelsozlukpodcast@gmail.com',
  description:
    'İki podcast, tek arşiv: 165 bölümlük düşünce evreninde gezinin. Felsefeden psikolojiye, bilimden varoluşa.',
  locale: 'tr_TR',
  lang: 'tr',
} as const;

export const NAV = [
  { href: '/', label: 'Uzay', hint: 'Arşivin haritası' },
  { href: '/sozluk', label: 'Sözlük', hint: 'Entelektüel Sözlük' },
  { href: '/sohbetler', label: 'Sohbetler', hint: 'Kafamda Deli Sorular' },
  { href: '/kesif', label: 'Keşfet', hint: 'Oyunlar ve testler' },
  { href: '/hakkinda', label: 'Hakkında', hint: 'Mert Can Taşlıyurt' },
  { href: '/iletisim', label: 'İletişim', hint: 'Bize ulaşın' },
] as const;

export const SOCIAL = {
  instagramEs: 'https://www.instagram.com/entelektuelsozlukk/',
  instagramKds: 'https://www.instagram.com/kafamdadelisorularpodcast/',
  youtube: 'https://www.youtube.com/channel/UCfFMEELrpQiBOyDjMrx_VaQ',
  spotifyEs: 'https://open.spotify.com/show/2d67mimzHgUzFKcQ7LFiPs',
  spotifyKds: 'https://open.spotify.com/show/3LMz7tiX1PJBcyXNSXPt7c',
  appleKds: 'https://podcasts.apple.com/us/podcast/kafamda-deli-sorular-podcast/id1501863215',
  amazonKds: 'https://www.amazon.com/Kafamda-Deli-Sorular-Podcast/dp/B08JJPTNQM',
} as const;

/** Ana sayfadaki dinleme platformu kartları. */
export const PLATFORMS = [
  { name: 'Spotify', es: SOCIAL.spotifyEs, kds: SOCIAL.spotifyKds },
  { name: 'Apple Podcasts', es: null, kds: SOCIAL.appleKds },
  { name: 'YouTube', es: SOCIAL.youtube, kds: SOCIAL.youtube },
  { name: 'Amazon Music', es: null, kds: SOCIAL.amazonKds },
] as const;
