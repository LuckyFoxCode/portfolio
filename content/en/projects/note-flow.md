---
title: Note Flow
description: Note management SPA built with Vue 3, TypeScript, Pinia, Tailwind CSS v4, and Chart.js analytics.
date: '2026-03-01'
featured: true
image: /images/projects/note-flow.webp
stack:
  - Vue 3
  - TypeScript
  - Pinia
  - Tailwind CSS v4
  - Chart.js
  - Vite
repoUrl: https://github.com/LuckyFoxCode/note-flow
liveUrl: https://luckyfoxcode.github.io/note-flow/
metrics:
  - value: Offline
    label: Zero-backend UX
    detail: Instant persistence via Pinia
  - value: Chart.js
    label: Activity analytics
    detail: Category & note trend charts
  - value: Strict
    label: Type & lint gates
    detail: vue-tsc, ESLint, Oxlint & Prettier
---

## Problem & Context

Everyday note-taking apps are often either too barebones or overloaded with nested workspaces. The goal of Note Flow was to design a fast, zero-backend note management SPA with clear categorization, archive workflows, and lightweight productivity analytics that works offline in the browser.

## Key Features

- **Structured notes & categories:** Create, edit, filter, and organize notes by category with dedicated active and archive views.
- **Instant local persistence:** Notes, categories, archive state, and theme preferences persist automatically across browser sessions.
- **Analytics dashboard:** Visualizes note activity and category distribution using `chart.js` and `vue-chartjs`.
- **Responsive dark/light UI:** Custom Tailwind CSS v4 components adapted for mobile and desktop viewports.

## Architecture, Challenges & Trade-offs

- **Client-side persistence vs. backend:** Choosing Pinia with `pinia-plugin-persistedstate` over a custom backend kept the app instant and deployable as a static site on GitHub Pages, with the trade-off of single-device storage.
- **Typed domain state:** Separating notes, categories, archive, and UI preferences into dedicated Pinia stores with strict TypeScript types kept mutations predictable and prevented coupling between views.
- **Quality gates in Vite:** Configured `vue-tsc`, ESLint, Oxlint, and Prettier so type and formatting issues surface before builds.
- **Hand-coded foundation:** Written entirely by hand without AI code generation to sharpen core Vue 3 Composition API, Pinia, and strict TypeScript fundamentals.

::case-callout{title="Key trade-off" variant="tradeoff"}
Chose **client-side Pinia persistence** (`pinia-plugin-persistedstate`) instead of a custom backend. That makes interactions instant and allows free static hosting on GitHub Pages, with the deliberate trade-off of single-device storage.
::

## Outcome

::case-callout{title="Key takeaway" variant="outcome"}
Shipped a live interactive demo on GitHub Pages with clean Vue 3 Composition API architecture, predictable Pinia state management, and strict TypeScript checking.
::
