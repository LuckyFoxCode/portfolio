// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  modules: [
    '@nuxt/eslint',
    '@nuxtjs/i18n',
    '@nuxt/ui',
    '@nuxt/content',
    '@nuxt/image',
    '@nuxtjs/seo',
  ],
  site: {
    url: process.env.NUXT_SITE_URL || 'https://luckyfoxcode.dev',
    name: 'LuckyFoxCode',
  },
  ogImage: {
    includeTwitter: false,
  },
  routeRules: {
    '/**': {
      headers: {
        'X-Content-Type-Options': 'nosniff',
        'X-Frame-Options': 'DENY',
        'Referrer-Policy': 'strict-origin-when-cross-origin',
        'Permissions-Policy': 'camera=(), microphone=(), geolocation=()',
      },
    },
    '/': { prerender: true },
    '/about': { prerender: true },
    '/contact': { prerender: true },
    '/privacy': { prerender: true },
    '/projects/**': { prerender: true },
    '/uk': { prerender: true },
    '/uk/**': { prerender: true },
  },
  runtimeConfig: {
    resendApiKey: '',
    contactEmailFrom: 'Portfolio <onboarding@resend.dev>',
    contactEmailTo: '',
  },
  content: {
    experimental: {
      sqliteConnector: 'native',
    },
  },
  css: ['~/assets/css/main.css'],
  compatibilityDate: '2025-07-15',
  app: {
    head: {
      script: [
        {
          innerHTML:
            "if(!window.matchMedia('(prefers-reduced-motion: reduce)').matches){document.documentElement.classList.add('motion-ready')}",
        },
      ],
    },
  },
  experimental: {
    viewTransition: true,
  },
  devtools: { enabled: true },
  typescript: {
    strict: true,
  },
  colorMode: {
    preference: 'dark',
  },
  i18n: {
    defaultLocale: 'en',
    strategy: 'prefix_except_default',
    locales: [
      { code: 'en', language: 'en-US', name: 'English', file: 'en.json' },
      { code: 'uk', language: 'uk-UA', name: 'Українська', file: 'uk.json' },
    ],
  },
});
