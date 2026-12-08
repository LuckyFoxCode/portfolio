# Roadmap проекта `portfolio`

Цель проекта: личное портфолио для поиска работы в найм (инженерные кейсы проектов, раздел «О себе», мультиязычность EN/UK (+ опционально RU), форма обратной связи) с обучением в режиме сеньор-ментора (`.claude/rules/mentor-mode.md`).

## Текущая точка

- **Активная ветка:** `feat/responsive-a11y` (от `dev`)
- **Текущий шаг:** Этап 5 завершён (анимации, адаптив и a11y); следующий — Этап 6 (SEO, OG-картинки, `routeRules`, деплой на Vercel).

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

### Этап 6. SEO, тесты и деплой на Vercel

- [ ] `@nuxtjs/seo` (`sitemap.xml`, `robots.txt`, Schema.org, мета-теги)
- [ ] Динамические OG-картинки (`nuxt-og-image`)
- [ ] Разбор и настройка гибридного рендеринга (`routeRules`: SSG/ISR для страниц + Serverless для API и OG-image)
- [ ] Финальные тесты и деплой на Vercel (`dev` -> `main`)
