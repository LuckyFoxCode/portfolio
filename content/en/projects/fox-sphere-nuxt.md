---
title: FoxSphere Overlay
description: Custom Twitch stream overlay, chat games, and control dashboard rebuilt on Nuxt 4 after simplifying an over-engineered monorepo.
date: '2026-11-20'
featured: true
image: /images/projects/fox-sphere-nuxt.webp
stack:
  - Nuxt 4
  - Vue 3
  - TypeScript
  - Tailwind CSS v4
  - Pinia
  - Socket.io
repoUrl: https://github.com/LuckyFoxCode/fox-sphere-nuxt
liveUrl: https://fox-sphere.duckdns.org
metrics:
  - value: '2'
    label: Runtime processes
    detail: Nuxt 4 app + standalone Twitch bot
  - value: Live
    label: WebSocket sync
    detail: Typed Socket.io events to OBS
  - value: SQLite
    label: Zero-container DB
    detail: Prisma + libSQL with simple backups
---

## Problem & Context

Running interactive coding streams on Twitch requires real-time overlays in OBS, chat commands, viewer alerts, and a control panel that stays reliable during live broadcasts. Third-party tools limit custom logic and branding, so FoxSphere was built as a dedicated real-time platform for the channel.

## Key Features

- **OBS browser-source overlay:** Renders live alerts, viewer interactions, and animated widgets synced over WebSockets.
- **Real-time Twitch chat integration:** Standalone bot process listens to chat events and triggers interactive games and on-screen reactions.
- **Admin control dashboard:** Nuxt UI panel to manage overlay states, viewer data, and stream triggers in real time.
- **Persistent state:** Shared SQLite database (Prisma + libSQL) stores viewer progress and channel settings.

## Architecture, Challenges & Trade-offs

- **Simplifying an over-engineered v1:** The first iteration used a multi-app monorepo with Docker, PostgreSQL, Express, and separate admin/API services. Maintaining that infrastructure solo slowed feature delivery, so the project was rebuilt around Nuxt 4 + one standalone bot process.
- **SQLite vs. PostgreSQL:** Moving to SQLite (Prisma + libSQL) eliminated database container overhead and simplified backups while easily handling single-channel stream concurrency.
- **Typed `Socket.io` events:** Sharing event payload contracts between the Nuxt app and the bot prevented silent mismatches when adding new stream interactions.
- **AI-assisted iteration with Claude Code:** Used Claude Code to accelerate the Nuxt 4 rebuild while owning the architectural simplification, typed `Socket.io` contracts, manual code review, and live verification on Twitch streams.

::case-callout{title="Key trade-off" variant="tradeoff"}
Replaced an over-engineered Docker + PostgreSQL + Express multi-service monorepo with **Nuxt 4 + SQLite (Prisma + libSQL) + one bot process**. Trading horizontal multi-tenant scaling for single-channel simplicity cut maintenance overhead dramatically and sped up shipping stream features.
::

## Outcome

::case-callout{title="Live impact" variant="outcome"}
Running live in production during Twitch streams, delivering faster iteration cycles and a practical engineering lesson on matching infrastructure complexity to actual product scope.
::
