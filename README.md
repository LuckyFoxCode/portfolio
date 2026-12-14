# LuckyFoxCode Portfolio

[![CI](https://img.shields.io/github/actions/workflow/status/LuckyFoxCode/portfolio/ci.yml?branch=main&style=flat&logo=githubactions&logoColor=white&label=CI)](https://github.com/LuckyFoxCode/portfolio/actions/workflows/ci.yml) ![Nuxt 4](https://img.shields.io/badge/Nuxt_4-00DC82?style=flat&logo=nuxt&logoColor=white) ![Vue 3](https://img.shields.io/badge/Vue_3-4FC08D?style=flat&logo=vuedotjs&logoColor=white) ![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=flat&logo=typescript&logoColor=white) ![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS_v4-06B6D4?style=flat&logo=tailwindcss&logoColor=white) ![Vitest](https://img.shields.io/badge/Vitest-6E9F18?style=flat&logo=vitest&logoColor=white) ![Vercel](https://img.shields.io/badge/Vercel-18181B?style=flat&logo=vercel&logoColor=white)

Personal frontend developer portfolio built with Nuxt 4, TypeScript, and Nuxt UI — featuring localized engineering case studies, an About page, a bilingual ATS-friendly CV page with downloadable PDFs, dark/light themes, dynamic Open Graph images, and a contact form backed by Nitro and Resend.

**Live:** [luckyfoxcode-portfolio.vercel.app](https://luckyfoxcode-portfolio.vercel.app)

## Tech Stack

- **Framework & Language:** Nuxt 4 + Vue 3 + TypeScript (`strict: true`)
- **UI & Styling:** Nuxt UI (Tailwind CSS v4, Reka UI, `@nuxt/fonts`, Lucide icons)
- **Content & Media:** `@nuxt/content` v3 (Markdown collections) + `@nuxt/image`
- **Localization:** `@nuxtjs/i18n` (`en` default, `uk` under `/uk`)
- **SEO & OG Images:** `@nuxtjs/seo` (`sitemap.xml`, `robots.txt`, Schema.org) + `nuxt-og-image` (`satori` + `@resvg/resvg-js`)
- **Motion:** GSAP (with `gsap.context()` cleanup and `prefers-reduced-motion` support) + View Transitions API
- **Validation & Email API:** Zod (`shared/schemas/contact.ts`) + Nitro `server/api/contact.post.ts` + Resend
- **Quality & CI:** `@nuxt/eslint`, Prettier (`prettier-plugin-tailwindcss`), Vitest (`@vitest/coverage-v8`), GitHub Actions
- **Deployment:** Vercel (hybrid rendering: prerendered pages via `routeRules` + Serverless API)

## Project Structure

```text
app/            # Pages, layouts, components, composables, plugins, utils, assets
content/        # Localized Markdown case studies (en/projects, uk/projects)
i18n/locales/   # Translation dictionaries (en.json, uk.json)
shared/         # Shared Zod schemas, types, and pure utilities used by client and server
server/         # Nitro API routes (contact form handler)
tests/          # Vitest unit tests
docs/           # Design notes and development roadmap
```

## Getting Started

Requires **Node.js >= 24** and **pnpm 12**.

```bash
pnpm install
cp .env.example .env
pnpm dev
```

### Environment Variables

See [`.env.example`](.env.example):

- `NUXT_SITE_URL` — canonical site URL (used for `sitemap.xml`, canonical links, and OG images)
- `NUXT_RESEND_API_KEY` — Resend API key for the contact form
- `NUXT_CONTACT_EMAIL_FROM` — sender address (e.g. `Portfolio <onboarding@resend.dev>`)
- `NUXT_CONTACT_EMAIL_TO` — recipient email address
- `NUXT_PUBLIC_CONTACT_EMAIL_USER` _(optional)_ — local part of the direct-contact email (assembled only on client click)
- `NUXT_PUBLIC_CONTACT_EMAIL_DOMAIN` _(optional)_ — domain part of the direct-contact email

## Scripts

```bash
pnpm dev             # Start Nuxt dev server
pnpm format:check    # Check Prettier formatting & Tailwind class sorting
pnpm lint            # Run ESLint
pnpm typecheck       # Run Nuxt TypeScript check
pnpm test            # Run Vitest unit tests
pnpm test:coverage   # Run tests with coverage thresholds for shared/
pnpm build           # Build for production
pnpm preview         # Preview production build locally
```
