# Drip — Hario V60 Recipes

A simple, frontend-only web app with the most popular [Hario V60](https://global.hario.com/) pour-over coffee recipes and an interactive brew timer.

🌐 **Live app:** [https://galczo5.github.io/drip-web/](https://galczo5.github.io/drip-web/)

> ⚡ **Vibecoded** — this project was written with an AI coding assistant (vibe coding), from the recipe research through to the UI.

## Features

- **4 popular V60 recipes** — James Hoffmann's "Ultimate V60 Technique", Tetsu Kasuya's "4:6 Method", Scott Rao's method, and Hario's starter recipe — each with coffee/water ratio, grind, temperature, and step-by-step pour timings (wait time + pour duration).
- **Interactive brew timer** — a count-up timer that prompts you when to pour (visual + beep), with start / pause / reset.
- **Fullscreen brew mode** — starting the timer expands the timer and step list to the full screen, and the step list auto-scrolls to keep the current action in view.
- **Screen wake lock** — keeps your phone screen on while brewing (where supported).
- **Recipe data** gathered from web sources (Hario's own pages, James Hoffmann, Tetsu Kasuya, Scott Rao).

## Tech stack

- [Vite](https://vite.dev/) + [React](https://react.dev/) + [TypeScript](https://www.typescriptlang.org/)
- [Tailwind CSS](https://tailwindcss.com/) v4
- [shadcn/ui](https://ui.shadcn.com/) (default styling, Base UI)

## Development

```bash
npm install
npm run dev
```

## Build & deploy

```bash
npm run build   # outputs to dist/
```

The app is deployed to GitHub Pages by a GitHub Actions workflow (`.github/workflows/deploy.yml`) on every push to `main`. The Vite `base` is set to the repository name in CI so assets resolve correctly under `https://galczo5.github.io/drip-web/`.
