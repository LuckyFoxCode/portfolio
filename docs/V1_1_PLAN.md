# План пост-релизных улучшений `portfolio` (v1.1)

Детальное ТЗ к этапам 7–10 из [`docs/ROADMAP.md`](ROADMAP.md). Документ фиксирует решения и договорённости после релиза v1.0 на Vercel, чтобы ни одна деталь не потерялась при работе в новых сессиях и отдельных ветках от `dev`.

---

## Рекомендуемая разбивка на ветки (от `dev`)

Каждая логическая задача делается отдельной веткой и PR в `dev`:

1. `feat/recruiter-links-cv` — контакты под найм (реальное имя, LinkedIn, прямой email с копированием, кнопка CV PDF).
2. `content/case-studies-copy` — расширение кейсов `en`/`uk`, актуализация `portfolio-v1.md`, чистка копирайта и опыта Merge Rocks.
3. `feat/privacy-and-error-page` — страница `/privacy` (EN + UK) и кастомная страница ошибок `app/error.vue`.
4. `feat/contact-security` — антиспам (honeypot + rate limit) в `contact.post.ts`, локализация ошибок Zod, security headers.
5. `feat/ui-apple-linear-polish` — UI-полировка и микро-интеракции (Apple Pro × Linear).
6. `feat/analytics-icons-tests` — аналитика без cookies, набор иконок/манифест, тесты для `contact.post.ts` и финальный Lighthouse.

---

## Этап 7. Контент и позиционирование под найм

### 7.1. Контакты и позиционирование для рекрутеров

- **Реальное имя и роль:** добавить реальное имя (рядом с ником `LuckyFoxCode`) в Hero / `/about` и обновить `definePerson` в `app/app.vue` (`name`, `jobTitle: 'Frontend Developer'`, актуальный `sameAs`).
- **LinkedIn и прямой Email:** добавить LinkedIn и прямой контактный email в `app/utils/social.ts` и на `app/pages/contact.vue`. Для email предусмотреть `mailto:` и кнопку копирования в буфер со сменой иконки (`copy` -> `check` + подтверждение `Copied!`).
- **CV / Resume (PDF):** добавить кнопку `Download CV` в Hero и/или на `app/pages/about.vue` (сам PDF хранится в `public/`).

### 7.2. Копирайт (`i18n/locales/en.json`, `i18n/locales/uk.json`, `app/pages/about.vue`)

- **Убрать занижающие формулировки:** заменить `Junior / Trainee`, `internship`, `pet projects`, `practicing now` на уверенное позиционирование **Frontend Developer (Vue / Nuxt / TypeScript)** или **Junior Frontend Developer**.
- **Пересмотреть `learningStack` в `app/pages/about.vue`:** технологии, на которых уже собраны реальные проекты в проде (`Nuxt 4`, `Nuxt UI`, `Zod`, `Vitest`, `GitHub Actions CI`), не должны выглядеть как «только начал учить».
- **Раскрыть коммерческий опыт в Merge Rocks:** вместо одного общего предложения расписать 3–4 конкретных пункта (задачи на React/Webflow, вёрстка по Figma, командный Git/code review workflow, вклад в продукт).

### 7.3. Расширение кейсов проектов (`content/{en,uk}/projects/*.md`)

Каждый кейс должен показывать инженерное мышление, а не читаться как «учебный отчёт». Структура кейса:

1. **Продуктовая задача и контекст** — без формулировок вроде «move beyond vanilla DOM exercises» в `note-flow.md`; подавать от реальной задачи продукта.
2. **Ключевые фичи (Key Features)** — 3–5 конкретных возможностей приложения.
3. **Архитектура, инженерные вызовы и компромиссы (Challenges & Trade-offs)** — какие нетривиальные проблемы решались и почему выбрано именно это решение (например: упрощение монорепо и типизация `Socket.io` в `FoxSphere`; гибридный рендеринг SSG + Serverless, единая Zod-схема и `prefers-reduced-motion` в `portfolio`).
4. **Визуальные доказательства** — 2–3 реальных скриншота (или короткое демо) вместо одной превью-картинки.
5. **Результат / метрики** — конкретные факты (работа в проде на стримах, Lighthouse, покрытие тестами, количество экранов/фич).

Отдельно для **`portfolio-v1.md`**:

- Актуализировать стек (`Zod`, `Resend`, `GSAP`, `Vitest`, `@nuxtjs/seo`, динамические OG-картинки, Vercel).
- Заменить SVG-заглушку `public/images/projects/portfolio-v1.svg` на реальный скриншот.
- Добавить `liveUrl: https://luckyfoxcode.dev`.

---

## Этап 8. Приватность, обработка ошибок и безопасность

### 8.1. Страница `/privacy` (EN + UK)

- **Зачем нужна:** на сайте есть контактная форма (`ContactForm.vue` -> `server/api/contact.post.ts`), передающая персональные данные (`name`, `email`, `message`) стороннему обработчику (Resend).
- **Cookie-баннер не нужен**, так как рекламные и трекинговые cookies не используются.
- **Содержание страницы (5 коротких разделов):**
  1. Какие данные собираются (только поля контактной формы).
  2. Цель обработки (ответ на обращение).
  3. Третьи стороны (Resend для доставки писем + технические логи хостинга Vercel).
  4. Cookies и аналитика (трекинговые cookies не используются; только техническое хранение настроек интерфейса вроде темы).
  5. Срок хранения и права пользователя (удаление данных по запросу на контактный email).
- Добавить ссылку на `/privacy` в `app/components/AppFooter.vue`, короткую сноску под кнопкой отправки в `app/components/ContactForm.vue` и `prerender: true` в `routeRules` (`nuxt.config.ts`).

### 8.2. Кастомная страница ошибок (`app/error.vue`)

- Оформить 404 и 500 в стиле сайта (с поддержкой i18n, тёмной/светлой темы и кнопкой возврата на главную через `clearError({ redirect: ... })`).
- Проверить сценарий несуществующего slug в `app/pages/projects/[slug].vue`.

### 8.3. Безопасность контактной формы (`server/api/contact.post.ts`, `ContactForm.vue`, `shared/schemas/contact.ts`)

- **Honeypot-поле:** скрытое поле (визуально скрыто и `tabindex="-1"`, `autocomplete="off"`). Если бот его заполняет — сервер тихо возвращает `{ ok: true }` (`200 OK`), но письмо в Resend **не отправляет**.
- **Rate limiting по IP:** ограничение частоты запросов на `POST /api/contact` (например, не более 3–5 запросов за 10–15 минут с одного IP) с ответом `429 Too Many Requests` и понятным сообщением на фронте.
- **Локализация ошибок валидации Zod:** на `/uk/contact` ошибки валидации полей должны отображаться на украинском, а не стандартными английскими строками Zod.
- **Security headers:** добавить базовые заголовки через `routeRules` или `vercel.json`:
  - `X-Content-Type-Options: nosniff`
  - `X-Frame-Options: DENY`
  - `Referrer-Policy: strict-origin-when-cross-origin`
  - `Permissions-Policy: camera=(), microphone=(), geolocation=()`
- **Домен отправителя в Resend:** верифицировать `luckyfoxcode.dev` в Resend и задать `NUXT_CONTACT_EMAIL_FROM` в env Vercel вместо дефолтного `onboarding@resend.dev`.

---

## Этап 9. UI-полировка и микро-интеракции (Apple Pro × Linear)

**Принцип меры:** сохраняем спокойный стиль Linear/Vercel + точечные акценты Apple Pro. **Не делаем** scroll-jacking, тяжёлый 3D/WebGL, летающие частицы и долгие задержки появления текста. Все эффекты обязаны уважать `prefers-reduced-motion`.

1. **Hero и живой статус:**
   - Сделать Hero-заголовок чуть крупнее и выразительнее на десктопе + деликатный текстовый градиент в dark mode (`from-white via-zinc-100 to-zinc-400`).
   - Добавить лёгкую пульсацию (`animate-ping`) на зелёной точке статуса `Open to work` в Hero и на `/about`.
2. **Контраст масштабов внутри Bento-сетки (`index.vue`, `about.vue`):**
   - Уйти от однообразных текстовых карточек: добавить пару «витринных» акцентов с крупной типографикой/метриками (например, коммерческий опыт, фокус, Lighthouse / покрытие).
3. **Cursor spotlight на `.bento-card-interactive`:**
   - Мягкий `emerald`-блик (прозрачность ~10–15%), следующий за курсором по поверхности/границе карточки через CSS-переменные (`--mouse-x`, `--mouse-y`) и `radial-gradient` (только для `pointer: fine`).
4. **Эффектные превью проектов:**
   - Оформлять скриншоты в аккуратной рамке окна (macOS / браузер) с мягким `emerald`-свечением позади.
   - На странице кейса `/projects/[slug]` добавить лёгкое плавное масштабирование главного визуала при скролле (GSAP `ScrollTrigger` с `scrub`).
5. **Скролл-интеракции с пользой:**
   - Тонкий **Reading Progress Bar** (`2px` `emerald`-линия под `AppHeader`) на странице кейса `/projects/[slug]`.
   - **Table of Contents** (оглавление) справа на десктопе для длинных кейсов с подсветкой активного раздела при скролле.
   - **Scroll-прорисовка линии таймлайна** на `/about` (постепенное заполнение вертикальной линии `emerald`-цветом при скролле).
6. **Богатая вёрстка кейсов и фильтр:**
   - Добавить callout-блоки («Главный компромисс», «Результат») и мини-карточки метрик для контента кейсов.
   - Добавить фильтр проектов по стеку на `/projects` (особенно актуально, когда проектов станет 4+).

---

## Этап 10. Аналитика, иконки, тесты и финальный аудит

1. **Privacy-friendly аналитика без cookies:** подключить Vercel Web Analytics (или Umami), чтобы видеть реальные переходы, популярные кейсы и языки без cookie-баннера.
2. **Полный набор иконок и манифест:** добавить в `public/` и подключить в `nuxt.config.ts` файлы `favicon.svg`, `apple-touch-icon.png` (180×180) и `site.webmanifest`.
3. **Тесты:**
   - Написать unit-тесты для `server/api/contact.post.ts` (валидация 400, срабатывание honeypot, rate limit 429, отсутствие env 500, ошибка Resend 502, успешная отправка 200, очистка `\r\n`).
   - Изменить `passWithNoTests: true` -> `false` в `vitest.config.ts`.
   - Опционально: добавить базовый E2E smoke-тест на Playwright (открытие страниц, смена языка, валидация формы).
4. **Финальный аудит Lighthouse:** прогнать Performance / Accessibility / Best Practices / SEO на продакшен-URL после выкатки v1.1 и зафиксировать результаты.
