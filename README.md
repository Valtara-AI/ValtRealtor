# ValtRealtor Property Management SaaS

![Valtara AI logo](./assets/Valtara_AI_Logo.svg "Valtara AI")

This repository contains the ValtRealtor frontend built with Next.js (App Router) and a set of UI components used by the product.

## Quick summary

- Framework: Next.js (App Router)
- Language: TypeScript
- Styling: Tailwind CSS + CSS variables (`src/styles/globals.css`)
- UI primitives: Radix + custom components (`src/components/ui`)
- Theming: `next-themes`
- Toasts: `sonner`

## Project layout

```text
app/                # Next.js App Router routes and layouts
  layout.tsx        # Root layout (providers, global css import)
  page.tsx          # Marketing / landing page (homepage)
  app/              # Authenticated app shell (all /app/* pages)
src/
  components/       # Feature components and UI primitives
  lib/               # Shared utilities
  styles/            # Global styles (Tailwind output)
package.json
```

## Getting started

1. Install dependencies

```bash
npm install
```

1. Start the dev server

```bash
npm run dev
```

1. Open the site in your browser: [Localhost 3000](http://localhost:3000)

## Scripts

- `npm run dev` — start dev server
- `npm run build` — build production assets
- `npm run start` — start production server

## Branding

Product name: **ValtRealtor**. Consider updating the package name in `package.json` to `valtrealtor-property-management-saas`.

Consider centralizing the product name in `src/lib/constants.ts`:

```ts
export const PRODUCT_NAME = 'ValtRealtor'
```

## Theming & cleanup

- Prefer `next-themes` for persisted theme preferences and system preference handling.
- Remove or add legacy Vite files (`src/main.tsx`, `vite.config.ts`) to `tsconfig.json` `exclude` if you keep them.

## Maintenance tips

- After renames or package changes, restart the dev server to regenerate the `.next` cache.

## Where to change header/logo

- `src/components/layout/app-layout.tsx`
- `src/components/auth/homepage.tsx`
