# portfolio

Личный сайт-портфолио для поиска работы в найм: витрина инженерных кейсов, раздел «О себе», мультиязычность и форма обратной связи.

## Стек

- **База:** Nuxt 4 + TypeScript (strict, 6.x для совместимости с `vue-tsc`) + Node 24+ + pnpm 12
- **Качество кода:** `@nuxt/eslint` + Prettier (`prettier-plugin-tailwindcss` + `eslint-config-prettier`) + Vitest (`@vitest/coverage-v8`)
- **Планируется по этапам:** Nuxt UI (Tailwind CSS v4, Reka UI, Icon, Fonts), `@nuxt/content`, `@nuxt/image`, `@nuxtjs/i18n` (EN/UK, опционально RU), `@nuxtjs/seo` (sitemap, robots, og-image), Zod, Nitro API + Resend, GSAP + View Transitions API
- **Хостинг:** Vercel (гибридный рендеринг: SSG/ISR для страниц + Serverless для API и OG-картинок)

## Как запускать

Нужны Node 24+ и pnpm 12.

```bash
pnpm install
pnpm dev              # dev-сервер Nuxt
pnpm format:check     # проверка форматирования Prettier + сортировки Tailwind
pnpm lint             # проверка ESLint
pnpm typecheck        # проверка типов (nuxt typecheck / vue-tsc)
pnpm test             # запуск тестов Vitest
pnpm test:coverage    # тесты + пороги покрытия для shared/
pnpm build            # production-сборка
```

## Правила

- Без нативных зависимостей, требующих компиляции на Windows/Mac.
- Секреты и `.env` не коммитить; в git попадает только `.env.example` (когда появятся переменные окружения).
- Общение с владельцем — на русском, в формате сеньор-ментора (см. `.claude/rules/mentor-mode.md`).
- Не делать `git commit` / `git push`, пока владелец явно не попросил.

## Коммиты и ветки

Формат коммитов — Conventional Commits: `type(scope): subject`, например `feat(ui): add project card component`, `fix(contact): validate email schema`.

- `type`: `feat`, `fix`, `docs`, `style`, `refactor`, `test`, `chore`, `ci`, `build`, `perf`.
- `scope` — область в скобках строчными (`ui`, `content`, `i18n`, `seo`, `api`, `ci`, `docs` и т. п.) или без области для общих изменений.
- `subject` — по-английски, с маленькой буквы, в повелительном наклонении (`add`, `fix`, `update`), без точки в конце.
- Имя ветки — `type/short-description` (`feat/nuxt-ui-layout`, `fix/og-image-locale`). В `main` напрямую не работаем (после начальной инициализации).
- `git commit` и `git push` — только по явной просьбе владельца и только от его имени.
