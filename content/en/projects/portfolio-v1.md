---
title: Portfolio Website
description: Bilingual engineering portfolio built with Nuxt 4, Nuxt UI, TypeScript, Zod, Resend, GSAP, and hybrid rendering on Vercel.
date: '2026-12-05'
featured: true
image: /images/projects/portfolio-v1.webp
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
liveUrl: https://luckyfoxcode-portfolio.vercel.app
metrics:
  - value: '46'
    label: Prerendered routes
    detail: Static pages, i18n & OG assets
  - value: '100%'
    label: Shared test coverage
    detail: Enforced 90%+ Vitest threshold
  - value: EN / UK
    label: Bilingual SEO
    detail: Sitemap, Schema.org & Satori OG
---

## Problem & Context

Needed a fast, accessible, bilingual (EN/UK) portfolio designed specifically for technical hiring — showcasing real engineering decisions and trade-offs instead of generic template cards, with a working server-side contact flow and strong SEO defaults.

## Key Features

- **Bilingual Markdown case studies:** Localized EN/UK project collections managed via `@nuxt/content` and `@nuxtjs/i18n` with automatic route localization.
- **End-to-end validated contact form:** Shared Zod schema validates payloads on both the client (`ContactForm.vue`) and Nitro server (`server/api/contact.post.ts`) before sending emails through Resend.
- **Motion with accessibility guardrails:** GSAP entrance and scroll animations plus View Transitions API, all respecting `prefers-reduced-motion` and cleaned up via `gsap.context()`.
- **Full SEO & dynamic OG images:** Automated `sitemap.xml`, `robots.txt`, Schema.org (`WebSite` + `Person`), and Satori-based dynamic Open Graph images via `@nuxtjs/seo`.

## Architecture, Challenges & Trade-offs

- **Strict layer boundaries:** Separated code into `app/`, `content/`, `shared/`, and `server/`. Pure validation logic and types live in `shared/` with zero Nuxt/runtime coupling, making unit testing straightforward.
- **Hybrid rendering on Vercel:** Configured `routeRules` to prerender static pages and localized routes at build time for instant loads, while keeping `/api/contact` and dynamic OG images running as Serverless functions.
- **Test coverage & CI:** Enforced 90%+ Vitest coverage thresholds on `shared/` (currently 100%) alongside Prettier, ESLint, `nuxt typecheck`, and production build checks in GitHub Actions.
- **Structured AI-assisted workflow:** Built with Antigravity under explicit project rules, layer boundaries, and reusable skills (`CLAUDE.md`, `AGENTS.md`, `.claude/rules/`), paired with manual code review of every change and automated TypeScript, lint, test, and CI gates.

::case-callout{title="Key trade-off" variant="tradeoff"}
Chose **hybrid rendering** (`routeRules` prerendering for content pages + Serverless Nitro functions for `/api/contact` and dynamic OG images) over a purely static bundle. This adds a thin server layer on Vercel, but keeps Resend API keys strictly server-side and enables real-time rate limiting and honeypot filtering.
::

## Outcome

::case-callout{title="In production" variant="outcome"}
Deployed to production on Vercel with 46 prerendered routes, 100% unit test coverage on shared validation contracts, and automated CI gates on every pull request.
::
