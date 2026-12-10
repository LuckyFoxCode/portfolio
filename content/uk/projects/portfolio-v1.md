---
title: Сайт-портфоліо
description: Двомовне інженерне портфоліо на Nuxt 4, Nuxt UI, TypeScript, Zod, Resend, GSAP і гібридному рендерингу на Vercel.
date: '2026-12-05'
featured: true
image: /images/projects/portfolio-v1.svg
stack:
  - Nuxt 4
  - Vue 3
  - TypeScript
  - Nuxt UI
  - Tailwind CSS v4
  - Zod
  - Resend
  - GSAP
  - Vitest
  - '@nuxtjs/seo'
  - Vercel
repoUrl: https://github.com/LuckyFoxCode/portfolio
liveUrl: https://portfolio-luckyfoxcodes.vercel.app
---

## Задача та контекст

Потрібно було створити швидке, доступне й двомовне (EN/UK) портфоліо під пошук роботи в найм — із фокусом на реальні інженерні рішення та компроміси замість шаблонних карток, із робочою серверною контактною формою та повноцінним SEO.

## Ключові можливості

- **Двомовні Markdown-кейси:** локалізовані колекції проєктів EN/UK на базі `@nuxt/content` і `@nuxtjs/i18n` з автоматичною локалізацією маршрутів.
- **Наскрізна валідація контактної форми:** спільна Zod-схема перевіряє дані і на клієнті (`ContactForm.vue`), і на сервері Nitro (`server/api/contact.post.ts`) перед відправкою листів через Resend.
- **Анімації з повагою до доступності:** GSAP-анімації появи й скролу та View Transitions API з підтримкою `prefers-reduced-motion` і коректним очищенням через `gsap.context()`.
- **SEO та динамічні OG-картинки:** автоматичні `sitemap.xml`, `robots.txt`, мікророзмітка Schema.org (`WebSite` + `Person`) і динамічні Open Graph зображення на Satori через `@nuxtjs/seo`.

## Архітектура, виклики та компроміси

- **Чіткі межі шарів:** кодова база поділена на `app/`, `content/`, `shared/` і `server/`. Чиста логіка валідації й типи винесені в `shared/` без прив'язки до Nuxt-рантайму, що робить unit-тестування простим і швидким.
- **Гібридний рендеринг на Vercel:** через `routeRules` статичні сторінки й локалізовані маршрути пререндеряться під час збірки для миттєвого завантаження, а `/api/contact` і генерація OG-картинок працюють як Serverless-функції.
- **Покриття тестами та CI:** у Vitest зафіксовані пороги покриття 90%+ для `shared/` (фактично 100%), а в GitHub Actions автоматично проганяються Prettier, ESLint, `nuxt typecheck` і production build.

## Результат

Задеплоєно в продакшн на Vercel: 40 спререндерених маршрутів, 100% покриття unit-тестами спільних контрактів валідації та чиста база для поетапних покращень v1.1.
