# rleal.me

Personal website / portfolio for Rogerio Leal.

Built with [Nuxt 4](https://nuxt.com) and [Tailwind CSS 4](https://tailwindcss.com). Deployed as a static site (SSG) behind Nginx.

## Stack

- Nuxt 4 (Vue 3, TypeScript)
- Tailwind CSS 4 (Vite plugin)
- i18n: EN / PT / ES (custom composable, no extra deps)
- Theme: light / dark (CSS variables, persisted in `localStorage`)

## Setup

```bash
npm install
```

## Development

```bash
npm run dev
```

Runs on `http://localhost:3000`.

## Build

Static generation:

```bash
npm run generate   # outputs to .output/public
```

SSR build (if ever needed):

```bash
npm run build
npm run preview
```
