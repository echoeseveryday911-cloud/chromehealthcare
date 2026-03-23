# Chrome Healthcare Ltd Website

Production-ready static Next.js (App Router) website for Chrome Healthcare Ltd, built with
TypeScript, CSS Modules, accessible components, animated interactions, and multi-page SEO metadata.

## Prerequisites

- Node.js 20 or newer
- npm 10 or newer

## Setup

```bash
npm install
```

## Development

```bash
npm run dev
```

## Production Build

```bash
npm run build
```

This project uses `output: "export"` in `next.config.js`, so the static production output is
generated in the `out/` directory.

## File Structure

- `app/` - routes, root layout, global styles, route-level metadata
- `components/` - reusable UI sections and interactive client components
- `public/` - static assets
- `next.config.js` - static export and image config
- `README.md` - project guide

## Credits

- Fonts: Google Fonts via `next/font/google` (`Cormorant Garamond`, `Inter`)
- Placeholder imagery: [picsum.photos](https://picsum.photos), [placehold.co](https://placehold.co)
