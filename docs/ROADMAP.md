# Roadmap проекта `portfolio`

Цель проекта: личное портфолио для поиска работы в найм (инженерные кейсы проектов, раздел «О себе», мультиязычность EN/UK (+ опционально RU), форма обратной связи) с обучением в режиме сеньор-ментора (`.claude/rules/mentor-mode.md`).

## Текущая точка

- **Активная ветка:** `dev`
- **Текущий шаг:** Выполнены этапы 7–10 (v1.1), включая двуязычную страницу `/cv` и статические PDF-резюме; после выкатки `dev` → `main` остаётся финальный аудит Lighthouse на продакшен-URL.

## Этапы

### Этап 1. Фундамент и стандарты — готово (`main`)

- [x] Nuxt 4 + TypeScript (`strict: true`, 6.0.3 под `vue-tsc`) + Node 24+ + pnpm 12
- [x] `@nuxt/eslint` + Prettier (`prettier-plugin-tailwindcss` + `eslint-config-prettier`) + `.prettierignore`
- [x] Vitest (`@vitest/coverage-v8`, пороги покрытия 90% / 90% / 90% / 90% для `shared/`)
- [x] `AGENTS.md`, `CLAUDE.md`, `.claude/rules/{workflow,architecture,mentor-mode}.md`
- [x] GitHub Actions CI (`.github/workflows/ci.yml`)

### Этап 2. UI-система и Layout — готово (`feat/nuxt-ui-layout`)

- [x] Подключение `@nuxt/ui` (Tailwind CSS v4, Reka UI, `@nuxt/fonts`, `@iconify-json/lucide`)
- [x] Палитра `emerald` + `zinc` (`app/app.config.ts`) и шрифты `Inter` / `Rubik` / `JetBrains Mono` (`app/assets/css/main.css`)
- [x] Обёртка `<UApp>` в `app/app.vue` и базовая заготовка `app/layouts/default.vue`
- [x] `app/components/AppHeader.vue` (навигация, `<UColorModeButton />`, мобильное меню)
- [x] `app/components/AppFooter.vue` и страницы-заглушки (`projects/index.vue`, `about.vue`, `contact.vue`)

### Этап 3. Контент и мультиязычность — готово (`feat/nuxt-image`)

- [x] `@nuxtjs/i18n` (EN + UK, опционально RU) и переключатель языка в `AppHeader`
- [x] `@nuxt/content` — схема коллекций для кейсов проектов (по языкам) и динамический маршрут `projects/[slug].vue`
- [x] `@nuxt/image` для оптимизации превью и медиа

### Этап 4. Серверная часть (Nitro) и форма обратной связи — готово (`feat/contact-form`)

- [x] Zod-схема и типы контракта в `shared/` (+ unit-тесты в `tests/` с покрытием >= 90%)
- [x] Форма обратной связи на `/contact` (Nuxt UI Form + Zod)
- [x] Nitro API `server/api/contact.post.ts` с повторной валидацией, `runtimeConfig` (`.env.example`) и отправкой через Resend

### Этап 5. Анимации и полировка UI — готово

- [x] GSAP (`timeline`, `ScrollTrigger`, корректная очистка через `gsap.context()` в `onMounted`/`onUnmounted`)
- [x] View Transitions API для переходов между страницами и проверка `prefers-reduced-motion`
- [x] Адаптив (390 px — десктоп) и доступность (a11y) в стиле Refactoring UI

### Этап 6. SEO, тесты и деплой на Vercel — готово

- [x] `@nuxtjs/seo` (`sitemap.xml`, `robots.txt`, Schema.org, мета-теги)
- [x] Динамические OG-картинки (`nuxt-og-image`)
- [x] Разбор и настройка гибридного рендеринга (`routeRules`: SSG/ISR для страниц + Serverless для API и OG-image)
- [x] Финальные тесты и деплой на Vercel (`dev` -> `main`)

## Пост-релизные улучшения (v1.1)

Каждая задача/этап выполняется в отдельной ветке от `dev` (`feat/...`, `content/...`, `fix/...`, `test/...`). Подробное ТЗ, договорённости и разбивка на ветки — в [`docs/V1_1_PLAN.md`](V1_1_PLAN.md).

### Этап 7. Контент и позиционирование под найм — готово

- [x] Расширить кейсы проектов (`content/{en,uk}/projects/*.md`): продуктовая задача, ключевые фичи, инженерные вызовы и компромиссы, конкретные результаты
- [x] Актуализировать `portfolio-v1.md`: обновить стек (`Zod`, `Resend`, `GSAP`, `Vitest`, `@nuxtjs/seo`, Vercel) и добавить `liveUrl`
- [x] Обновить копирайт и позиционирование (`i18n/locales/{en,uk}.json`, `app/pages/about.vue`): убрать занижающие формулировки (`Trainee`, `internship`, `pet projects`), пересмотреть `learningStack` и раскрыть коммерческий опыт в Merge Rocks конкретными задачами
- [x] Добавить реальное имя (`Serhii Shabala`), `jobTitle` в `definePerson` и LinkedIn
- [x] Заменить SVG-заглушку `public/images/projects/portfolio-v1.svg` на реальный скриншот (`public/images/projects/portfolio-v1.webp`)
- [x] Добавить двуязычную ATS-страницу `/cv` (`/uk/cv`), статические PDF (`public/downloads/`) со скачиванием и прямой email с копированием в буфер (`useDirectEmail.ts`)

### Этап 8. Приватность, обработка ошибок и безопасность — готово

- [x] Добавить страницу `/privacy` (EN + UK) с описанием обработки данных контактной формы и Resend, ссылку в `AppFooter.vue` и короткую сноску в `ContactForm.vue`
- [x] Создать кастомную страницу ошибок `app/error.vue` (404 / 500 в стиле сайта с возвратом на главную)
- [x] Добавить антиспам в `server/api/contact.post.ts` (honeypot-поле + rate limiting по IP) и локализовать сообщения ошибок Zod-валидации для EN/UK
- [x] Настроить базовые security headers (`X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy`)
- [ ] _В долге (когда появится свой домен):_ верифицировать домен отправителя в Resend и задать `NUXT_CONTACT_EMAIL_FROM` в Vercel (сейчас работает через `onboarding@resend.dev`)

### Этап 9. UI-полировка и микро-интеракции (Apple Pro × Linear) — готово

- [x] Усилить Hero и статус: более выразительный заголовок с деликатным градиентом в dark mode и живой индикатор статуса `Open to work` (`motion-safe:animate-ping`)
- [x] Добавить контраст масштабов внутри Bento-сетки (`index.vue`, `about.vue`): витринные акценты и цифры/метрики вместо однообразных текстовых карточек
- [x] Добавить cursor spotlight на `.bento-card-interactive` и `.bento-card-spotlight` (мягкий `emerald`-блик за курсором через CSS-переменные и `radial-gradient`, с уважением к `prefers-reduced-motion`)
- [x] Оформить превью проектов в аккуратной рамке окна (`BrowserFrame.vue`) с мягким свечением позади и лёгким `scrub`-масштабированием на странице кейса
- [x] Добавить скролл-интеракции: тонкий reading progress bar (`2px` под `AppHeader`) и Table of Contents с подсветкой активного раздела на `/projects/[slug]`, а также scroll-прорисовку линии таймлайна на `/about`
- [x] Разнообразить вёрстку кейсов callout-блоками (`CaseCallout.vue`) и мини-карточками метрик (`CaseMetrics.vue`), плюс добавить сезонную скролл-гирлянду (`HolidayGarland.vue`, 10 дек — 10 янв)
- [ ] _В долге (когда проектов станет 4+):_ добавить фильтр проектов по стеку на `/projects`

### Этап 10. Аналитика, иконки, тесты и аудит — в завершении

- [x] Подключить privacy-friendly аналитику без cookies (`@vercel/analytics/nuxt`) и обновить `/privacy`
- [x] Добавить полный набор иконок и манифест (`favicon.svg`, `apple-touch-icon.png`, `site.webmanifest`)
- [x] Написать unit-тесты для `server/api/contact.post.ts` (валидация, honeypot, rate limit, коды 200/400/500/502, санитизация `\r\n`) и отключить `passWithNoTests` в `vitest.config.ts`
- [ ] Провести финальный аудит Lighthouse (Performance / Accessibility / Best Practices / SEO) на продакшен-URL после выкатки v1.1 (`dev` → `main`)
