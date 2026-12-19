// https://nuxt.com/docs/api/configuration/nuxt-config
// Normalmodus (opt-out vom Art-Modus): Cookie 'normal-mode' (0/1), Klasse
// am Layout-Element (app/layouts/default.vue), CSS unter .normal-mode in
// app/assets/css/main.css. Button: app/components/layout/NormalModeButton.vue.
export default defineNuxtConfig({
  modules: ['@nuxt/content', '@nuxt/ui', '@nuxt/fonts', '@nuxtjs/sitemap', '@nuxtjs/i18n', '@nuxt/eslint'],
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },

  // Locale-Dateien: i18n/locales/{de,en}.json (Default-langDir des i18n-Moduls)
  // Projekt-Detailpfade: definePageMeta in app/pages/projekte/[slug].vue
  // Rechtsseiten: app/pages/impressum.vue + datenschutz.vue (Pfade via definePageMeta)

  css: ['~/assets/css/main.css'],

  // Komponenten ohne Pfad-Prefix (AppHeader statt LayoutAppHeader)
  components: [{ path: '~/components', pathPrefix: false }],

  // Zentrale URL fuer Sitemap/Canonical/OG — auf dem Server via NUXT_SITE_URL setzen
  site: {
    url: process.env.NUXT_SITE_URL || 'http://localhost:3000',
    name: 'Adrian Germeck',
  },

  // Self-hosted Fonts (Modul laedt sie beim Build lokal, keine externen Requests zur Laufzeit)
  fonts: {
    families: [
      { name: 'Inter', provider: 'google' },
      { name: 'Space Grotesk', provider: 'google' },
      { name: 'Caveat', provider: 'google' },
    ],
  },

  // Icons lokal aus @iconify-json/lucide bündeln — niemals externe Icon-API
  // kontaktieren (Datenschutz, plan.md 5.4). Paket muss installiert sein,
  // sonst schlagen fallbackToApi:false und serverBundle fehl.
  icon: {
    provider: 'server',
    fallbackToApi: false,
    serverBundle: { collections: ['lucide'] },
  },

  i18n: {
    strategy: 'prefix_except_default',
    defaultLocale: 'de',
    locales: [
      { code: 'de', language: 'de-DE', name: 'Deutsch', file: 'de.json' },
      { code: 'en', language: 'en-US', name: 'English', file: 'en.json' },
    ],
    detectBrowserLanguage: {
      useCookie: true,
      cookieKey: 'i18n_locale',
      redirectOn: 'root',
      fallbackLocale: 'de',
    },
    // Lokalisierte Pfade werden pro Seite via definePageMeta({ i18n: { paths } }) definiert (i18n v10)
  },
})
