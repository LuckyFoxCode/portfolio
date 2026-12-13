# Impeccable Audit & Critique — `portfolio`

Сводный отчёт технического аудита (**Audit**) и UX/дизайн-критики (**Critique**) всего проекта.
Используется как рабочий бэклог для поэтапных правок.

---

## Часть 1. Impeccable Audit (Технический аудит)

### Audit Health Score

| #         | Измерение                |    Оценка | Ключевая находка                                                                                                                                                                                      |
| --------- | ------------------------ | --------: | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1         | Accessibility            |   **2/4** | Ловушка `opacity: 0` через `motion-ready` при сбое JS / переключении `prefers-reduced-motion`; невалидный `<dl>` в `CaseMetrics.vue`; контраст `< 4.5:1` в светлой теме                               |
| 2         | Performance              |   **2/4** | Безусловный `backdrop-blur-md` на всех карточках (до 8 слоёв одновременно); `HolidayGarland.vue` слушает `scroll`/`resize` круглый год; `getBoundingClientRect()` на каждом `rAF` в `useSpotlight.ts` |
| 3         | Theming                  |   **2/4** | Жёстко зашитые `zinc-*` / `emerald-*` / `rgba(...)` в 10+ файлах вместо семантических токенов Nuxt UI; `theme-color` зашит под тёмную тему (`#09090b`)                                                |
| 4         | Responsive Design        |   **2/4** | Ссылка Privacy в футере ~20px (нарушает WCAG 2.5.8 24×24px); тач-таргеты 28–32px в хедере/карточках; нет мобильного TOC; не стилизованы `code`/`pre`/`a`/`h3`/`table` в prose кейсов                  |
| 5         | Implementation Integrity |   **3/4** | Дрейф от `docs/DESIGN.md` (глассморфизм на длинных текстах); мёртвый экспорт `revealHero()` и неиспользуемые `data-motion="hero"` на 6 страницах                                                      |
| **Итого** |                          | **11/20** | **Acceptable (есть хорошая база, нужна системная доработка)**                                                                                                                                         |

### Implementation Integrity Verdict

**Условный Pass (с дрейфом от дизайн-дока).** Архитектура Nuxt 4, разделение слоёв (`app/` / `shared/` / `server/` / `content/`), security-заголовки и 100% паритет i18n (`144 / 144` ключей EN/UK) реализованы аккуратно. Но визуальный слой разошёлся с `docs/DESIGN.md`: глассморфизм (`backdrop-blur-md`) попал на текстовые карточки `/privacy` и `/about`, семантические токены Nuxt UI заменены сырыми классами Tailwind, а часть motion-атрибутов (`data-motion="hero"`) осталась без обработчика.

### Executive Summary

- **Audit Health Score:** **11/20** (Acceptable)
- **Верифицированных технических проблем:** **19** (**P0:** 0 · **P1:** 3 · **P2:** 11 · **P3:** 5)

### Детальные находки Audit

#### P1 — Major (исправить до релиза)

- [ ] **A1. [P1 · Accessibility / Resilience] Ловушка `motion-ready` с вечным `opacity: 0`**
  - **Где:** `nuxt.config.ts:64-69`, `app/assets/css/main.css:86-88, 166-189`, `app/composables/useMotion.ts:23-30`
  - **Проблема:** Inline-скрипт в `<head>` вешает класс `html.motion-ready`, скрывающий `[data-motion]` в `opacity: 0`. Снятие класса происходит только внутри `mm.add('(prefers-reduced-motion: no-preference)')`. При сбое загрузки JS или динамическом включении `prefers-reduced-motion: reduce` до гидрации секции навсегда остаются невидимыми.
  - **Стандарт:** WCAG 2.1 SC 2.3.3 / Progressive Enhancement
  - **Фикс:** Добавить в `@media (prefers-reduced-motion: reduce)` правило `html.motion-ready [data-motion] { opacity: 1 !important; }` и снимать `motion-ready` безусловно в `onMounted` (с безопасным fallback).
  - **Команда:** `/impeccable harden`

- [ ] **A2. [P1 · Accessibility] Невалидная семантика `<dl>` и перевёрнутый DOM-порядок `<dd>` / `<dt>`**
  - **Где:** `app/components/CaseMetrics.vue:14-38`
  - **Проблема:** Внутри `<div>` в `<dl>` по HTML Living Standard допустимы только `<dt>` и `<dd>` (`<p>` там невалиден), а `<dd>` идёт перед `<dt>`, из-за чего скринридеры озвучивают значение до названия метрики.
  - **Стандарт:** HTML Living Standard, WCAG 1.3.1 (Info and Relationships)
  - **Фикс:** Поставить `<dt>` первым в DOM (подняв `<dd>` визуально через `order-first`), а `item.detail` отрендерить вторым `<dd>` — либо заменить `<dl>` на `<ul>` с карточками `<li>`.
  - **Команда:** `/impeccable harden`

- [ ] **A3. [P1 · Performance / Design-System Drift] Массовый `backdrop-blur-md` на всех `.bento-card`, включая длинные тексты**
  - **Где:** `app/assets/css/main.css:25-31`, `app/pages/about.vue:108-243`, `app/pages/privacy.vue:40-52`, `app/pages/index.vue:259`, `app/components/CaseMetrics.vue:21`, `docs/DESIGN.md:14-15`
  - **Проблема:** На главной одновременно монтируется до 8+ слоёв с `backdrop-blur`, что нагружает GPU при скролле на мобильных и прямо нарушает правило из `docs/DESIGN.md` (не класть глассморфизм под длинные тексты).
  - **Фикс:** Убрать `backdrop-blur-md` из базового `.bento-card` (оставить плотную высококонтрастную подложку), оставив глассморфизм только на `.glass-surface` (хедер, форма, CTA).
  - **Команда:** `/impeccable optimize`

#### P2 — Minor (исправить в следующем проходе)

- [ ] **A4. [P2 · Accessibility / Contrast] Контраст `< 4.5:1` в светлой теме**
  - **Где:** `app/components/BrowserFrame.vue:28, 51` (`4.47:1`), `app/components/ProjectCard.vue:111-116` (`4.44:1`)
  - **Фикс:** Заменить `text-muted` на `text-zinc-600 dark:text-zinc-400` (или `text-toned`).
  - **Команда:** `/impeccable colorize`

- [ ] **A5. [P2 · Accessibility / Headings] Пропуск уровня заголовков `h1` → `h3` на `/projects`**
  - **Где:** `app/pages/projects/index.vue:35, 43-53`, `app/components/ProjectCard.vue:87-92`
  - **Фикс:** Добавить проп `headingTag?: 'h2' | 'h3'` в `ProjectCard.vue` (по умолчанию `'h3'`, на `/projects` передавать `'h2'`).
  - **Команда:** `/impeccable harden`

- [ ] **A6. [P2 · Accessibility / ARIA & Focus] Нет `aria-current="location"` в TOC и нет единого `focus-visible` на инлайн-ссылках**
  - **Где:** `app/components/CaseTableOfContents.vue:95-106`, `app/components/ContactForm.vue:166-171`, `app/pages/privacy.vue:63-68`
  - **Фикс:** Добавить `:aria-current="activeId === link.id ? 'location' : undefined"` и единый стиль `focus-visible:ring-2 focus-visible:ring-primary focus-visible:outline-none`.
  - **Команда:** `/impeccable harden`

- [ ] **A7. [P2 · Accessibility / ARIA] Декоративные `<UIcon>` без `aria-hidden="true"`**
  - **Где:** `app/components/ProjectCard.vue:81-84`, `app/pages/index.vue:264-267`, `app/pages/contact.vue:56-59`, `app/components/content/CaseCallout.vue:49-52`
  - **Фикс:** Добавить `aria-hidden="true"` на все декоративные иконки рядом с текстом.
  - **Команда:** `/impeccable harden`

- [ ] **A8. [P2 · Performance] `HolidayGarland.vue` слушает `scroll`/`resize` круглый год (а `ReadingProgress.vue` — в праздники)**
  - **Где:** `app/components/HolidayGarland.vue:65-84`, `app/components/ReadingProgress.vue:19-23`
  - **Фикс:** Вешать слушатели через `watch(isHoliday, ...)` с очисткой либо монтировать `<HolidayGarland v-if="isHoliday" />` на уровне layout.
  - **Команда:** `/impeccable optimize`

- [ ] **A9. [P2 · Performance] `getBoundingClientRect()` на каждом `rAF` при движении мыши**
  - **Где:** `app/composables/useSpotlight.ts:24-31`
  - **Фикс:** Кэшировать `rect` при входе курсора в карточку и сбрасывать кэш на `scroll`/`resize`.
  - **Команда:** `/impeccable optimize`

- [ ] **A10. [P2 · Performance / LCP] Безусловный `loading="lazy"` на первом `ProjectCard` и нет `fetchpriority="high"` на hero кейса**
  - **Где:** `app/components/ProjectCard.vue:56`, `app/pages/projects/[slug].vue:166-177`
  - **Фикс:** Добавить проп `eager?: boolean` в `ProjectCard.vue` (передавать `true` для `index === 0` на `/projects`) и `fetchpriority="high"` + `loading="eager"` в `[slug].vue`.
  - **Команда:** `/impeccable optimize`

- [ ] **A11. [P2 · Theming] `theme-color` зашит в `#09090b` для обеих тем**
  - **Где:** `nuxt.config.ts:63`
  - **Фикс:** Синхронизировать `theme-color` реактивно с `useColorMode()` (или задать пару мета-тегов с `media="(prefers-color-scheme: ...)"`).
  - **Команда:** `/impeccable colorize`

- [ ] **A12. [P2 · Theming] Сырые цвета Tailwind (`zinc-*`, `emerald-*`, `rgba(...)`) вместо семантических токенов Nuxt UI**
  - **Где:** `app/assets/css/main.css`, `app/layouts/default.vue`, `BrowserFrame.vue`, `CaseTableOfContents.vue`, `ReadingProgress.vue`, `index.vue`, `about.vue`, `contact.vue`, `AppFooter.vue` (10+ файлов)
  - **Фикс:** Постепенно перевести на семантические токены (`text-primary`, `ring-primary`, `border-default`, `bg-elevated`).
  - **Команда:** `/impeccable colorize`

- [ ] **A13. [P2 · Responsive / Touch Targets] Малые тач-таргеты и отсутствие мобильного TOC**
  - **Где:** `app/components/AppFooter.vue:12-17, 22-32`, `app/components/AppHeader.vue:37, 43-49`, `app/pages/index.vue:181-193`, `app/pages/projects/[slug].vue:74-84, 127-150, 198-206`
  - **Проблема:** Ссылка Privacy в футере ~20px (нарушает WCAG 2.5.8 24×24px); иконочные кнопки 28–32px (<44px); TOC скрыт на `<lg` (`hidden lg:block`).
  - **Фикс:** Добавить вертикальный padding ссылке Privacy (`py-1.5`), расширить мобильные тач-таргеты до ≥44px и добавить мобильный сворачиваемый `<details>`/`UCollapsible` TOC на странице кейса.
  - **Команда:** `/impeccable adapt`

- [ ] **A14. [P2 · Responsive / Prose] Нет prose-стилей для `code`, `pre`, `a`, `h3`, `table` в теле кейсов**
  - **Где:** `app/pages/projects/[slug].vue:190-195`
  - **Фикс:** Добавить стили для `[&_code]`, `[&_pre]:overflow-x-auto`, `[&_a]`, `[&_h3]`, `[&_table]` (с `break-words` для защиты от горизонтального скролла на 390px).
  - **Команда:** `/impeccable typeset`

#### P3 — Polish

- [ ] **A15. [P3 · Implementation Integrity]** Мёртвый экспорт `revealHero()` в `app/composables/useMotion.ts:43-63` и неиспользуемые `data-motion="hero"` на 6 страницах (`/impeccable distill`).
- [ ] **A16. [P3 · Accessibility]** `UAlert` с `role="status"` в `app/components/ContactForm.vue:121-129` монтируется через `v-if` без постоянного `aria-live="polite"` контейнера (`/impeccable harden`).
- [ ] **A17. [P3 · Performance]** `@nuxt/eslint` и `eslint` находятся в `dependencies` вместо `devDependencies` в `package.json:23, 30` (`/impeccable optimize`).
- [ ] **A18. [P3 · Theming]** Светлые блики `#fef3c7` / `#ffffff` в `app/components/HolidayGarland.vue:193, 259` почти незаметны в светлой теме (`/impeccable polish`).
- [ ] **A19. [P3 · Implementation Integrity]** Английский `jobTitle` в `definePerson` на `/uk` (`app/app.vue:13`); отсутствие `<NuxtRouteAnnouncer />` в `app/error.vue:38-40`; расхождение с `docs/DESIGN.md:32` (упомянута фильтрация на `/projects`, которой сейчас нет). _(Примечание: `https://luckyfoxcode.dev` в `nuxt.config.ts:13` — временный fallback, а реальный URL задаётся через `NUXT_SITE_URL` / домен Vercel)._

### Сильные стороны (Positive Findings)

- Грамотный `skip-to-content` (`app/layouts/default.vue:7-12`) + `<NuxtRouteAnnouncer />` + семантические landmarks.
- Единая Zod-схема клиент/сервер в `#shared/schemas/contact.ts`, honeypot, обработка `429` и сохранение черновика при ошибке.
- 100% паритет i18n (`144 / 144` ключей EN/UK) и всех 3 кейсов в `content/`.
- Оптимизированные `.webp`-скриншоты с `width`/`height`/`sizes`/`densities`, правильные `alt=""` на карточках-ссылках и security-заголовки в `nuxt.config.ts`.

---

## Часть 2. Impeccable Critique (Дизайн-критика и UX)

### Design Health Score (Эвристики Нильсена)

| #         | Эвристика                       |          Оценка | Ключевая проблема и путь к +1 баллу                                                                                                                                     |
| --------- | ------------------------------- | --------------: | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1         | Visibility of System Status     |         **3/4** | Нет `aria-live` и сброса статуса формы при правке; нет `aria-current` в TOC; нет активного маркера в дропдауне языка (`F7, F10, F14 → 4`)                               |
| 2         | Match System / Real World       |         **2/4** | Неочевидные иконки Telegram (`newspaper`) и Twitch (`tv`); сырые ISO-даты `2026-12-05`; формулировка `"English (technical docs)"` в Hero (`F3 → 3`; `F6, F15 → 4`)      |
| 3         | User Control and Freedom        |         **2/4** | Кейсы заканчиваются тупиком без Next/Prev и CTA; на `/contact` нет прямого email/DM-фоллбэка (`F1, F2 → 3`; `F10 → 4`)                                                  |
| 4         | Consistency and Standards       |         **3/4** | Невалидный `<dl>` в `CaseMetrics`; разный `focus-visible`; мёртвый `revealHero()` и захардкоженный стек в OG-картинке (`F11, F12, F17 → 4`)                             |
| 5         | Error Prevention                |         **3/4** | Нет счётчика символов и `maxlength="2000"` у сообщения; нет ориентира по сроку ответа (`F8 → 4`)                                                                        |
| 6         | Recognition Rather Than Recall  |         **2/4** | Иконки соцсетей без подписей/тултипов; стена из 17 тегов на `/about` и 6 тегов на карточке; нет мобильного TOC (`F3 → 3`; `F10, F13 → 4`)                               |
| 7         | Flexibility and Efficiency      |         **n/a** | Линейное портфолио (Experience/Persuade): шорткаты и batch-действия не применимы                                                                                        |
| 8         | Aesthetic and Minimalist Design |         **2/4** | Preloaded hero-скриншот кейса скрыт в `opacity: 0`; `/projects` дублирует `/` со 100% бейджами `Featured`; шаблонная визуальная оболочка (`F4 → 3`; `F5, F13, F16 → 4`) |
| 9         | Error Recovery                  |         **2/4** | При 429/500 в форме нет альтернативного способа связи; 500-страница `app/error.vue` просит «попробовать снова», но кнопки Retry нет (`F2 → 3`; `F9 → 4`)                |
| 10        | Help and Documentation          |         **n/a** | Самодостаточный 4-страничный сайт; справочный раздел не нужен                                                                                                           |
| **Итого** |                                 | **19/32 (59%)** | **Acceptable (прочная структура, заметные провалы в UX и конверсии)**                                                                                                   |

### Design Specificity Verdict

**Сильный, честный авторский голос внутри шаблонной dev-оболочки.** Визуальный слой сейчас на 95% повторяет типовой Nuxt/Vercel/Linear-шаблон (`emerald` + `zinc-950`, `.hero-dot-grid`, радиальный верхний glow, spotlight, градиентный H1, пульсирующая зелёная точка, фейковые 3 точки macOS). Единственный элемент с настоящим авторским характером — `HolidayGarland.vue`. При этом контент (история про Merge Rocks, возвращение после паузы 2022–2025, Twitch live-coding, честные `tradeoff`-каллауты) намного живее и убедительнее визуальной обёртки.

### Cognitive Load Assessment

**3 провала из 8 (Moderate):**

- **Chunking (≤4 items/group):** 17 тегов в узкой карточке стека на `/about` и до 6 пиллов на `ProjectCard`.
- **Minimal choices:** 12 интерактивных элементов одновременно на первом экране десктопа.
- **Progressive disclosure:** `/projects` повторяет главную; TOC исчезает на `<lg` вместо сворачиваемого блока.

### Persona Red Flags

- **Jordan (первый визит):** не узнаёт Telegram/Twitch по иконкам газеты/телевизора; попадает с «View projects» на копию главной; упирается в тупик в конце кейса.
- **Sam (клавиатура и скринридер):** перевёрнутый `<dl>` в `CaseMetrics.vue`; пропущенный `aria-live` в форме; нет `aria-current` в TOC и `focus-visible` на инлайн-ссылках; `:alt="project.title"` вместо описания скриншота.
- **Casey (мобильный 390px):** кнопки в хедере < 44×44px; 2 тапа для смены между 2 языками; нет мобильного TOC.
- **Olena (Hiring Manager / Tech Lead):** спотыкается о `"English (technical docs)"` в Hero; не может скопировать email для ATS; видит `Offline` / `Chart.js` / `Strict` в карточках «метрик».

### All Findings (Сводная таблица Critique — 17 находок)

| ID  | P   | H      | Где                                                                     | Что не так                                                                                                                         | Фикс                                                                                                                                                                         |
| --- | --- | ------ | ----------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| F1  | P1  | H3     | `app/pages/projects/[slug].vue:182-208`                                 | Тупик в конце кейса                                                                                                                | Добавить Prev/Next (`queryCollectionItemSurroundings`) + CTA `/contact`                                                                                                      |
| F2  | P1  | H9, H3 | `app/pages/contact.vue:46-64`, `ContactForm.vue:131-149`                | Нет email/DM-фоллбэка на странице и в ошибках формы                                                                                | Добавить строку Copy email + `mailto:` и ссылку-фоллбэк в `UAlert`                                                                                                           |
| F3  | P1  | H2, H6 | `app/pages/index.vue:182-192`, `AppFooter.vue:22-32`, `social.ts:25-37` | Иконки `newspaper`/`tv` без подписей и тултипов                                                                                    | `<UTooltip>` + узнаваемые бренд-иконки (или текстовые подписи)                                                                                                               |
| F4  | P1  | H8     | `app/pages/projects/[slug].vue:156-180`                                 | Preloaded скриншот скрыт в `opacity: 0` через `data-motion`                                                                        | Убрать `data-motion="case-body"` с обёртки `<BrowserFrame>`                                                                                                                  |
| F5  | P2  | H8     | `app/pages/projects/index.vue:39-54`, `ProjectCard.vue:65-72`           | `/projects` дублирует `/`; 100% карточек с бейджем `Featured`                                                                      | Скрыть `Featured` на `/projects`, развести подачу `/` и `/projects`                                                                                                          |
| F6  | P2  | H2     | `ProjectCard.vue:73-78`, `[slug].vue:91-96`                             | Сырые ISO-даты (`2026-12-05`)                                                                                                      | Форматировать через `Intl.DateTimeFormat(locale, { month: 'short', year: 'numeric' })`                                                                                       |
| F7  | P2  | H1     | `ContactForm.vue:25, 121-150`                                           | Нет `aria-live` контейнера; статус не сбрасывается при редактировании                                                              | Обернуть в `<div aria-live="polite" aria-atomic="true">` + `watch` на поля                                                                                                   |
| F8  | P2  | H5     | `ContactForm.vue:107-119, 151-174`                                      | Нет `maxlength="2000"`, счётчика символов и срока ответа                                                                           | Добавить `:maxlength="2000"`, счётчик в `#hint` и подпись со сроком ответа                                                                                                   |
| F9  | P2  | H9     | `app/error.vue:61-78`                                                   | 500-текст просит повторить, но кнопки Retry нет                                                                                    | Добавить кнопку Retry (`v-if="!isNotFound"`)                                                                                                                                 |
| F10 | P2  | H1, H6 | `[slug].vue:198-206`, `CaseTableOfContents.vue:95-106`                  | TOC скрыт на `<lg`; нет `aria-current` и `focus-visible`                                                                           | Добавить `aria-current="location"`, `focus-visible` и мобильный `<details>`/`UCollapsible`                                                                                   |
| F11 | P2  | H4, H8 | `CaseMetrics.vue:14-38`, `note-flow.md:16-25`                           | Невалидный `<dl>` (`<dd>` до `<dt>`, `<p>` внутри); баззворды вместо метрик                                                        | Починить семантику `<dl>`/`<ul>` и заменить `Offline`/`Strict` на реальные числа                                                                                             |
| F12 | P2  | H4     | `privacy.vue:63-68`, `ContactForm.vue:166-171`, `[slug].vue:168`        | Разный `focus-visible` на ссылках; неинформативный `alt` скриншота                                                                 | Единый класс `focus-visible` + поле `imageAlt` в frontmatter кейсов                                                                                                          |
| F13 | P2  | H8, H6 | `about.vue:35-56, 256-284`, `ProjectCard.vue:23`                        | 17 пиллов на `/about`, 6 пиллов на карточке                                                                                        | Уменьшить `MAX_VISIBLE_TAGS` до `3`, сгруппировать стек по ≤4 пункта                                                                                                         |
| F14 | P2  | H1     | `AppHeader.vue:8-10, 35-51`                                             | Дропдаун для 2 языков без активного маркера; кнопки < 44px                                                                         | Однокликовый переключатель `EN / UK` и `min-h-11 min-w-11` на мобильных                                                                                                      |
| F15 | P2  | H2     | `index.vue:158-165`, `en.json:31`                                       | `"English (technical docs)"` на первом экране EN-версии                                                                            | Заменить на сильный факт об опыте; языки перенести нейтрально на `/about`                                                                                                    |
| F16 | P3  | H8     | `BrowserFrame.vue:31-47`, `index.vue:78`                                | Шаблонные 3 точки macOS; затухающий градиент H1 в тёмной теме                                                                      | Упростить рамку на карточках; убрать тусклый `dark:to-zinc-400` с H1                                                                                                         |
| F17 | P3  | H4     | `useMotion.ts:43-63`, `PortfolioOg.satori.vue:85-90`                    | Мёртвый `revealHero()`; захардкоженный стек `Vue 3 · Nuxt 4 · TypeScript` в OG для всех страниц (включая `note-flow` и `/privacy`) | Удалить или подключить `revealHero()`; в OG-футер передавать хост динамически из `useSiteConfig().url` (`NUXT_SITE_URL`, без хардкода `luckyfoxcode.dev` и без чужого стека) |

---

## Рекомендуемый порядок проработки

1. **[P1] `/impeccable harden`** — `motion-ready`, `<dl>` в `CaseMetrics.vue`, `aria-live`, `aria-current`, единый `focus-visible`, `h1`→`h2` на `/projects`, кнопка Retry в `error.vue`, fallback-контакты в ошибках формы.
2. **[P1] `/impeccable optimize`** — убрать `backdrop-blur-md` с текстовых `.bento-card`, отключать скролл-листенеры `HolidayGarland` вне сезона, убрать `data-motion` с preloaded hero кейса, кэшировать `rect` в `useSpotlight`, поправить LCP-атрибуты картинок.
3. **[P1/P2] `/impeccable clarify`** — копируемый email на `/contact`, тултипы и бренд-иконки соцсетей, счётчик символов + срок ответа в форме, переформулировка Hero-карточки, локализованные даты.
4. **[P1/P2] `/impeccable layout` + `/impeccable adapt`** — блок Prev/Next + CTA в конце кейсов, мобильный TOC, тач-таргеты ≥44px (и ≥24px в футере), однокликовый переключатель `EN/UK`.
5. **[P2] `/impeccable colorize` + `/impeccable typeset`** — контраст в светлой теме, синхронизация `theme-color`, перевод сырых цветов на токены Nuxt UI, prose-стили для `code`/`pre`/`a`/`h3`/`table`.
6. **[P3] `/impeccable polish`** — `revealHero()`, динамический хост в OG-футере из `useSiteConfig().url`, светлая тема гирлянды.

---

## Заметки о прогоне (Run Notes)

- Метод Critique: dual-agent (изолированный Assessment A — дизайн-ревью, изолированный Assessment B — статический технический скан по 44 файлам с программным расчётом WCAG-контраста и проверкой паритета i18n).
- CLI-движок Impeccable (`0.1.46`) не был установлен в локальном кэше и недоступен из песочницы, поэтому `impeccable detect`, браузерные оверлеи и встроенный storage не запускались.
