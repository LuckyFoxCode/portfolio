// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  modules: [
    '@nuxt/eslint',
    '@nuxtjs/i18n',
    '@nuxt/ui',
    '@nuxt/content',
    '@nuxt/image',
    '@nuxtjs/seo',
    '@vercel/analytics/nuxt',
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
    '/cv': { prerender: true },
    '/contact': { prerender: true },
    '/privacy': { prerender: true },
    '/projects/**': { prerender: true },
    '/uk': { prerender: true },
    '/uk/**': { prerender: true },
    '/downloads/**': {
      headers: {
        'Cache-Control': 'public, max-age=3600, must-revalidate',
      },
    },
    '/_vercel/**': { prerender: false },
  },
  nitro: {
    prerender: {
      crawlLinks: true,
      ignore: ['/_vercel', '/downloads'],
    },
  },
  runtimeConfig: {
    resendApiKey: '',
    contactEmailFrom: 'Portfolio <onboarding@resend.dev>',
    contactEmailTo: '',
    public: {
      contactEmailUser: '',
      contactEmailDomain: '',
    },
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
      link: [
        { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' },
        { rel: 'icon', type: 'image/x-icon', href: '/favicon.ico', sizes: '32x32' },
        { rel: 'apple-touch-icon', sizes: '180x180', href: '/apple-touch-icon.png' },
        { rel: 'manifest', href: '/site.webmanifest' },
      ],
      meta: [
        { name: 'theme-color', media: '(prefers-color-scheme: light)', content: '#ffffff' },
        { name: 'theme-color', media: '(prefers-color-scheme: dark)', content: '#09090b' },
      ],
      script: [
        {
          innerHTML:
            "if(!window.matchMedia('(prefers-reduced-motion: reduce)').matches){document.documentElement.classList.add('motion-ready');setTimeout(function(){document.documentElement.classList.remove('motion-ready')},2500)}",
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
