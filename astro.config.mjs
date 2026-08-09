import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://entelektuelsozluk.com',
  output: 'static',
  trailingSlash: 'never',

  // Bağlantılar görüş alanına girdiğinde sayfayı önden çeker; gezinme
  // View Transitions ile birleşince anında hissettirir.
  prefetch: { prefetchAll: true, defaultStrategy: 'viewport' },

  build: {
    // .html uzantısız temiz adresler — eski sitedeki 307 turunu ortadan kaldırır.
    format: 'file',
    inlineStylesheets: 'auto',
    assets: '_astro',
  },

  image: {
    // Konuk fotoğrafları henüz kendi depomuzda değil; bu alanlara izin ver.
    domains: ['d3t3ozftmdmh3i.cloudfront.net'],
    remotePatterns: [{ protocol: 'https' }],
  },

  vite: {
    build: {
      cssCodeSplit: true,
      rollupOptions: {
        output: {
          manualChunks(id) {
            // three.js yalnızca takımyıldız rotasında; kendi parçasında kalsın.
            if (id.includes('node_modules/three')) return 'three';
          },
        },
      },
    },
  },
});
