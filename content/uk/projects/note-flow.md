---
title: Note Flow
description: SPA для роботи з нотатками на Vue 3, TypeScript, Pinia, Tailwind CSS v4 та графіками Chart.js.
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
---

## Задача

Створити повноцінний SPA-додаток на Vue 3, щоб перейти від вправ на чистому DOM до типізованої компонентної архітектури, роутингу та збереження стану.

## Архітектура

- **Стан і збереження:** Pinia-стори з `pinia-plugin-persistedstate` для нотаток, категорій, архіву та перемикання теми.
- **UI і візуалізація:** Адаптивні компоненти на Tailwind CSS v4, світла/темна тема та дашборд статистики на `chart.js` / `vue-chartjs`.
- **Інструменти:** Перевірка типів через `vue-tsc`, лінтинг ESLint + Oxlint і форматування Prettier у збірці Vite.

## Результат

Задеплоєно робоче Live Demo на GitHub Pages, закріплено практику з Vue 3 Composition API, Pinia та TypeScript.
