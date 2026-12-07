---
title: FoxSphere Overlay
description: Кастомний оверлей для Twitch-стрімів, інтерактиви в чаті та панель керування на Nuxt 4 після спрощення переускладненої монорепи.
date: '2026-11-20'
featured: true
image: /images/projects/fox-sphere-nuxt.jpeg
stack:
  - Nuxt 4
  - Vue 3
  - TypeScript
  - Tailwind CSS v4
  - Pinia
  - Socket.io
repoUrl: https://github.com/LuckyFoxCode/fox-sphere-nuxt
liveUrl: https://fox-sphere.duckdns.org
---

## Задача

Зробити живий OBS-оверлей і сайт для власного Twitch-каналу (`luckyfoxcode`) з подіями чату в реальному часі, алертами та інтерактивами для глядачів.

## Архітектура та компроміси

- **Чому переписали:** Перша версія (`fox-sphere`) будувалася як велика монорепа з Docker, PostgreSQL, Express та окремими сервісами — її стало занадто важко підтримувати одному.
- **Спрощений стек:** Проєкт перезібрали на Nuxt 4 + окремому процесі бота зі спільною SQLite (Prisma + libSQL), типізованими подіями `Socket.io` та адмінкою на Nuxt UI.

## Результат

Працює в продакшні на реальних стрімах і дав чіткий практичний урок: складність архітектури має відповідати реальним задачам проєкту.
