export const SITE = {
  url: 'https://entelektuelsozluk.com',
  /** Site iki yayının adından ibarettir; üstüne bir şemsiye marka yok. */
  name: 'Entelektüel Sözlük & Kafamda Deli Sorular',
  author: 'Mert Can Taşlıyurt',
  email: 'entelektuelsozlukpodcast@gmail.com',
  description:
    'Entelektüel Sözlük ve Kafamda Deli Sorular. Kavramlar hap bilgi hâlinde, sorular uzun sohbetler hâlinde.',
  locale: 'tr_TR',
  lang: 'tr',
} as const;

export const SHOWS = {
  es: { name: 'Entelektüel Sözlük', short: 'Sözlük', path: '/sozluk' },
  kds: { name: 'Kafamda Deli Sorular', short: 'Sohbetler', path: '/sohbetler' },
} as const;

export const NAV = [
  { href: '/sozluk', label: 'Sözlük' },
  { href: '/sohbetler', label: 'Sohbetler' },
  { href: '/hakkinda', label: 'Hakkında' },
  { href: '/iletisim', label: 'İletişim' },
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
