---
title: FoxSphere Overlay
description: Custom Twitch stream overlay, chat games, and control dashboard rebuilt on Nuxt 4 after simplifying an over-engineered monorepo.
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

## Problem

Create a live OBS browser-source overlay and companion site for my Twitch channel (`luckyfoxcode`) with real-time chat events, alerts, and interactive viewer features.

## Architecture & Trade-offs

- **Why the rewrite happened:** The first iteration (`fox-sphere`) used a multi-app monorepo with Docker, PostgreSQL, Express, and separate admin/API services — which became too heavy to maintain solo.
- **Simpler stack:** Rebuilt on Nuxt 4 + a standalone Twitch bot process sharing SQLite (Prisma + libSQL) and a typed `Socket.io` event layer, with Nuxt UI for the admin panel.

## Outcome

Running live in production for streams, with an honest lesson learned about matching architecture complexity to actual product scope.
