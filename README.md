# Balok Landing Page

Balok adalah landing page modern berbasis SvelteKit untuk produk AI productivity workspace.  
Project ini fokus pada pengalaman visual, motion, dan storytelling section-by-section dalam satu halaman.

## Project Overview

- App type: single-page marketing landing
- Main route: `src/routes/+page.svelte`
- Global layout: `src/routes/+layout.svelte`
- Styling system: Tailwind CSS v4 + design tokens di `src/app.css`
- State/data backend: tidak ada (frontend-only)
- Legacy archive (non-active): `code.html` dan `src/lib/content/landing.html`

## Features Implemented

- Scroll-aware navbar:
  - transparan di top
  - glass blur saat scroll
  - hide saat scroll down, show saat scroll up
  - responsive dropdown di tablet/mobile
- Hero section dengan custom ray-light visual
- Section reveal animations (once on first view) via reusable action
- Number count-up animation untuk KPI utama
- CTA email form dengan toast feedback (`svelte-sonner`) tanpa penyimpanan data
- Article carousel dengan image assets lokal dari `static/images/articles`
- Custom brand SVG icons (logo mark + feature icons)
- Anti-drag behavior untuk seluruh image

## Tech Stack

- SvelteKit 2
- Svelte 5
- TypeScript 5
- Vite 7
- Tailwind CSS 4 (`@tailwindcss/vite`)
- Bits UI + shadcn-svelte components
- Lucide Svelte (sebagian icon)
- `svelte-sonner` (toast)

## Folder Structure (Current)

```text
balok/
├─ docs/
├─ src/
│  ├─ lib/
│  │  ├─ actions/
│  │  │  ├─ count-up.ts
│  │  │  └─ reveal-once.ts
│  │  ├─ components/
│  │  │  ├─ brand/
│  │  │  └─ ui/
│  │  ├─ hooks/
│  │  └─ sections/
│  │     └─ landing/
│  ├─ routes/
│  │  ├─ +layout.svelte
│  │  └─ +page.svelte
│  └─ app.css
├─ static/
│  └─ images/
│     ├─ articles/
│     └─ partners/
└─ README.md
```

## Landing Sections

Komponen section utama ada di `src/lib/sections/landing/`:

- `BalokNavbar.svelte`
- `BalokHero.svelte`
- `BalokFeatureWorkflowSection.svelte`
- `BalokProductivityInsightsSection.svelte`
- `BalokAdoptionUsageSection.svelte`
- `BalokProductivityArticlesSection.svelte`
- `BalokFaqSection.svelte`
- `BalokCommunityCtaSection.svelte`
- `BalokFooter.svelte`

## Getting Started

### Prerequisites

- Node.js 20+
- npm 10+

### Install

```powershell
git clone https://github.com/akwancakra/balok.git
cd balok
npm install
```

### Run Development Server

```powershell
npm run dev
```

Default local URL: `http://localhost:5173`

## NPM Scripts

- `npm run dev` - start Vite dev server
- `npm run build` - build production bundle
- `npm run preview` - preview production build
- `npm run check` - Svelte/TypeScript diagnostics
- `npm run check:watch` - diagnostics in watch mode

## Styling & Design Tokens

- Token utama didefinisikan di `src/app.css` menggunakan variabel CSS + `@theme inline`.
- Gunakan token semantic classes:
  - `bg-background`, `bg-card`, `bg-muted`
  - `text-foreground`, `text-muted-foreground`
  - `border-border`, `bg-primary`, `text-primary-foreground`
- Hindari hardcoded color lama (`background-light`, `surface-dark`, dll).

## UI/Animation Utilities

- Reveal on first viewport:
  - `src/lib/actions/reveal-once.ts`
  - class pendukung: `.reveal-on-load` di `src/app.css`
- Count-up number animation:
  - `src/lib/actions/count-up.ts`
- Toast:
  - global toaster di `src/routes/+layout.svelte`
  - API: `toast.success(...)`, `toast.error(...)`

## Asset Conventions

- Static asset path dari Svelte:
  - `static/images/articles/...` -> dipakai sebagai `/images/articles/...`
- Article images:
  - simpan dan rename file dengan nama deskriptif per konten artikel
- Brand icon custom:
  - `src/lib/components/brand/`

## Known Issues

Saat ini `npm run check` masih memiliki issue existing yang belum ditangani:

- `src/lib/sections/landing/BalokFaqSection.svelte`
  - import path `.../index.ts` (non-relative `.ts` extension)
  - prop `collapsible` tidak cocok dengan tipe Accordion yang dipakai
- Warning existing:
  - `src/lib/components/ui/chart/chart-container.svelte` (`state_referenced_locally`)

## Documentation Index

- Inisialisasi project: `docs/project-initialization.md`
- Struktur project: `docs/project-structure.md`
- Detail tech stack & library: `docs/tech-stack.md`

## Credits

- Name: Akwan Cakra Tajimalela
- GitHub: https://github.com/akwancakra
- LinkedIn: https://www.linkedin.com/in/akwan-cakra-tajimalela
- Email: wanprojects20@gmail.com
