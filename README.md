# Uma Companion

A personal **Progressive Web App** companion that runs on **iOS, Android, and desktop**.

Chat with Uma, log your mood, and keep private notes — all offline-capable, installable as a standalone app, with data stored only on your device.

[![License: MIT](https://img.shields.io/badge/License-MIT-6c5ce7.svg)](./LICENSE)

## Features

- **Chat** — lightweight companion replies that work fully offline
- **Mood check-ins** — quick daily tracking with history
- **Notes** — private scribbles saved in the browser
- **PWA install** — home-screen / desktop app with service worker caching
- **Privacy-first** — no backend required; everything stays in `localStorage`

## Stack

| Layer | Tech |
|-------|------|
| UI | React 19 + TypeScript |
| Build | Vite 8 |
| PWA | `vite-plugin-pwa` + Workbox |
| Storage | Browser `localStorage` |

## Requirements

- **Node.js** 20+ (18+ may work)
- **npm** 10+ (or compatible package manager)
- A modern browser (Chrome, Edge, Safari, Firefox)
- **HTTPS** or **localhost** for install + service worker in production

## Quick start

```bash
git clone <your-repo-url> uma-companion
cd uma-companion
npm install
npm run dev
```

Open the URL Vite prints (default `http://localhost:5173`).

On a phone on the same network, use the LAN address Vite shows (e.g. `http://192.168.x.x:5173`).

## Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start dev server (PWA enabled in dev) |
| `npm run build` | Typecheck + production build → `dist/` |
| `npm run preview` | Serve the production build locally |
| `npm start` | Preview with `--host` (reachable on LAN) |
| `npm run lint` | Run oxlint |

## Production

```bash
npm run build
npm run preview
```

Deploy the contents of `dist/` to any static host (Netlify, Cloudflare Pages, GitHub Pages, nginx, etc.). Serve over **HTTPS** so:

- the service worker registers
- the app can be installed
- offline caching works reliably

## Install on devices

| Platform | How |
|----------|-----|
| **iPhone / iPad** | Safari → **Share** → **Add to Home Screen** |
| **Android** | Chrome → menu ⋮ → **Install app** / **Add to Home screen** |
| **Desktop** | Chrome / Edge / Firefox → install icon in the address bar, or the in-app **Install** button |

After install, Uma opens full-screen (standalone) and can load from cache when offline.

> **Note:** iOS Safari does not fire `beforeinstallprompt`. The app shows Share → Add to Home Screen instructions instead.

## Project layout

```text
public/
  icons/                 App icons (PNG any + maskable, SVG)
  apple-touch-icon.png   iOS home-screen icon
  screenshots/           Store / install UI screenshots
src/
  components/            Home, Chat, Mood, Notes, Install banner
  hooks/                 PWA install + local state
  lib/                   Companion replies + storage helpers
  App.tsx                Shell, navigation, views
  main.tsx               Entry + service worker registration
vite.config.ts           Vite + PWA manifest / Workbox
LICENSE
README.md
```

## Privacy

- Chat, mood, and notes are stored only in the browser’s **localStorage** under the `uma:` prefix.
- Clearing site data removes them.
- There is no analytics or remote API in the default app.

## Optional: real AI later

The built-in chat is rule-based and offline. To add a live model later:

1. Keep API keys **server-side** (never in the client bundle).
2. Prefer SpaceXAI / xAI (`XAI_API_KEY`, `https://api.x.ai/v1`) or another OpenAI-compatible gateway.

## License

This project is licensed under the [MIT License](./LICENSE).

Copyright (c) 2026 David Logan
