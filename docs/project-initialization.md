# Balok - Project Initialization Guide

Dokumen ini menjelaskan cara inisialisasi dan menjalankan Balok setelah dimigrasikan ke SvelteKit.

## 1. Prerequisites

- Node.js 20+ (disarankan LTS terbaru)
- npm 10+

## 2. Install Dependencies

```powershell
cd D:\Codingan\svelte\balok
npm install
```

## 3. Run Development Server

```powershell
npm run dev
```

## 4. Validation

```powershell
npm run check
```

## 5. Build for Production

```powershell
npm run build
npm run preview
```

## 6. Where the Existing Landing Code Lives

- Original reference: `code.html`
- Archive markup: `src/lib/content/landing.html`
- Route render: `src/routes/+page.svelte`

## 7. Notes

- Project ini fokus ke landing page only.
- Tidak ada API/backend route pada tahap ini.
- Styling memakai Tailwind package-based setup (`@tailwindcss/vite`) lewat `src/app.css`.
