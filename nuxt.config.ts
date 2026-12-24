// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-01-01',
  devtools: { enabled: false },
  modules: ['@pinia/nuxt'],
  css: ['~/assets/css/main.css'],
  typescript: { strict: true, typeCheck: false },

  // Atomic Design klasörleri: <AtomsButton>, <MoleculesSearchBar>, <OrganismsSiteHeader> ...
  components: [{ path: '~/components', pathPrefix: true }],

  runtimeConfig: {
    // Yalnızca sunucuda (SSR) kullanılan API adresi
    apiBase: process.env.NUXT_API_BASE ?? 'http://localhost:3001/api',
    public: {
      apiBase: process.env.NUXT_PUBLIC_API_BASE ?? 'http://localhost:3001/api',
      siteUrl: process.env.NUXT_PUBLIC_SITE_URL ?? 'http://localhost:3000',
      firebase: {
        apiKey: process.env.NUXT_PUBLIC_FIREBASE_API_KEY ?? '',
        authDomain: process.env.NUXT_PUBLIC_FIREBASE_AUTH_DOMAIN ?? '',
        projectId: process.env.NUXT_PUBLIC_FIREBASE_PROJECT_ID ?? '',
        storageBucket: process.env.NUXT_PUBLIC_FIREBASE_STORAGE_BUCKET ?? '',
        messagingSenderId: process.env.NUXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID ?? '',
        appId: process.env.NUXT_PUBLIC_FIREBASE_APP_ID ?? '',
      },
    },
  },

  /**
   * Sayfa bazlı render modları (gerekçeler README.md → "Render stratejisi").
   * SSR: SEO + sık değişen katalog içeriği
   * SSG (prerender): nadiren değişen bilgilendirme sayfaları
   * CSR (ssr:false): kullanıcıya özel, giriş gerektiren, SEO gerekmeyen sayfalar
   */
  routeRules: {
    // SSR (7)
    '/': { ssr: true },
    '/shop/**': { ssr: true },
    '/product/**': { ssr: true },
    '/search': { ssr: true },
    '/brand/**': { ssr: true },
    '/campaign/**': { ssr: true },
    '/stores': { ssr: true },
    // SSG (6)
    '/about': { prerender: true },
    '/help': { prerender: true },
    '/contact': { prerender: true },
    '/privacy': { prerender: true },
    '/returns': { prerender: true },
    '/terms': { prerender: true },
    // CSR (7 grup)
    '/cart': { ssr: false },
    '/checkout/**': { ssr: false },
    '/checkout': { ssr: false },
    '/order/**': { ssr: false },
    '/account/**': { ssr: false },
    '/account': { ssr: false },
    '/login': { ssr: false },
    '/register': { ssr: false },
    '/forgot-password': { ssr: false },
  },

  nitro: {
    prerender: {
      // Statik sayfalar API'ye ihtiyaç duymaz; katalog sayfaları build sırasında taranmaz.
      crawlLinks: false,
      routes: ['/about', '/help', '/contact', '/privacy', '/returns', '/terms'],
      // Yalnızca kök '/' hariç (API gerektirir). Dizi içinde '/' yazmak TÜM rotaları eşler — bu yüzden regex.
      ignore: [/^\/$/],
    },
  },

  vite: {
    // En büyük parça yalnızca Firebase yapılandırıldığında tembel (lazy) yüklenen Firebase SDK'sıdır
    build: { chunkSizeWarningLimit: 650 },
  },

  app: {
    head: {
      htmlAttrs: { lang: 'en-GB' },
      titleTemplate: '%s | COACH UK (demo clone)',
      meta: [
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        { name: 'theme-color', content: '#0a0a0a' },
      ],
      link: [{ rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' }],
    },
    pageTransition: { name: 'page', mode: 'out-in' },
  },
})
