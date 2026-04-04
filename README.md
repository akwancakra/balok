# Balok

Landing page marketing untuk **Balok AI** — workspace produktivitas berbasis AI yang menonjolkan deep work, alur kerja tim, dan integrasi alat dalam satu halaman yang cepat dan mudah dirawat.

**Live:** [balok.akwancakra.my.id](https://balok.akwancakra.my.id)

---

## Cuplikan

<p align="center">
  <img src="./static/images/balok-screenshot.png" alt="Cuplikan landing page Balok AI: hero dengan headline Do More Deep Work, navigasi, CTA Start Free dan View Demo, serta bar logo mitra" width="780" />
</p>

<p align="center"><em>Hero, navigasi, value proposition, dan social proof — dark mode dengan aksen brand.</em></p>

---

## Ringkasan proyek

| Aspek               | Detail                                                               |
| ------------------- | -------------------------------------------------------------------- |
| **Tipe**            | Single-page marketing (frontend-only, tanpa API backend di repo ini) |
| **Entry**           | `src/routes/+page.svelte`                                            |
| **Layout global**   | `src/routes/+layout.svelte`                                          |
| **Aset statis**     | `static/` → dilayani dari root URL (`/images/...`)                   |
| **Arsip non-aktif** | `code.html`, `src/lib/content/landing.html`                          |

## Fitur utama

- Navbar responsif: transparan di atas, glass saat scroll, sembunyi saat scroll ke bawah / muncul saat scroll ke atas, menu mobile
- Hero dengan visual ray-light, headline gradient, dual CTA (Start Free / View Demo)
- Animasi reveal sekali saat masuk viewport (`reveal-once`)
- Count-up untuk angka KPI
- Form CTA email dengan toast (`svelte-sonner`), tanpa persistensi server
- Carousel artikel dengan gambar lokal di `static/images/articles`
- Section fitur workflow dengan ilustrasi kartu (`static/images/components/`)
- Ikon brand SVG kustom
- Gambar dengan perilaku anti-drag di mana relevan

## Tech stack

- **Framework:** SvelteKit 2, Svelte 5
- **Bahasa:** TypeScript 5
- **Build:** Vite 7
- **Styling:** Tailwind CSS v4 (`@tailwindcss/vite`), `tw-animate-css`, token di `src/app.css`
- **UI:** Bits UI, pola komponen shadcn-svelte
- **Ikon:** Lucide (Svelte)
- **Lainnya:** `mode-watcher`, `svelte-sonner`, `tailwind-merge` / `clsx` / `tailwind-variants`, `layerchart` (jika dipakai)
- **Deploy:** `@sveltejs/adapter-node` → `node build` (lihat juga `ecosystem.config.cjs` untuk PM2 dan `deploy/nginx-balok.conf` untuk reverse proxy)

## Struktur folder (ringkas)

```text
balok/
├─ deploy/                 # contoh konfigurasi nginx
├─ docs/
├─ src/
│  ├─ lib/
│  │  ├─ actions/         # reveal-once, count-up, dll.
│  │  ├─ components/       # brand, ui (bits-ui / shadcn)
│  │  └─ sections/landing/ # blok halaman utama
│  ├─ routes/
│  │  ├─ +layout.svelte
│  │  └─ +page.svelte
│  └─ app.css
├─ static/
│  └─ images/
│     ├─ articles/
│     ├─ components/       # ilustrasi kartu workflow landing
│     ├─ partners/
│     └─ balok-screenshot.png   # cuplikan untuk README
├─ ecosystem.config.cjs   # contoh PM2
└─ README.md
```

## Section landing

Komponen di `src/lib/sections/landing/`:

- `BalokNavbar.svelte`
- `BalokHero.svelte`
- `BalokFeatureWorkflowSection.svelte`
- `BalokProductivityInsightsSection.svelte`
- `BalokAdoptionUsageSection.svelte`
- `BalokProductivityArticlesSection.svelte`
- `BalokFaqSection.svelte`
- `BalokCommunityCtaSection.svelte`
- `BalokFooter.svelte`

## Memulai

### Prasyarat

- Node.js 20+
- npm 10+

### Install & dev

```powershell
git clone https://github.com/akwancakra/balok.git
cd balok
npm install
npm run dev
```

Buka `http://localhost:5173`.

### Build & preview

```powershell
npm run build
npm run preview
```

## Skrip npm

| Skrip                 | Fungsi                                  |
| --------------------- | --------------------------------------- |
| `npm run dev`         | Server pengembangan Vite                |
| `npm run build`       | Build produksi                          |
| `npm run preview`     | Pratinjau build produksi                |
| `npm run start`       | Menjalankan adapter Node (`node build`) |
| `npm run check`       | Diagnostik Svelte/TypeScript            |
| `npm run check:watch` | `check` mode watch                      |

## Styling & token

- Token semantic di `src/app.css` (`@theme inline`, variabel CSS).
- Utamakan kelas seperti `bg-background`, `text-foreground`, `border-border`, `bg-primary`, dll.
- Hindari warna hardcode lama (`background-light`, `surface-dark`, …).

## Utilitas UI & animasi

- **Reveal:** `src/lib/actions/reveal-once.ts` + kelas `.reveal-on-load` di `app.css`
- **Count-up:** `src/lib/actions/count-up.ts`
- **Toast:** toaster global di `+layout.svelte` — `toast.success` / `toast.error`

## Konvensi aset

- File di `static/foo/bar.png` → URL `/foo/bar.png`
- Artikel: `static/images/articles/`
- Cuplikan README / marketing: `static/images/balok-screenshot.png`
- Workflow cards: `static/images/components/`

## CI/CD

Workflow GitHub Actions (`.github/workflows/deploy.yml`): build pada push ke `main`, lalu deploy ke VPS via SSH. Variabel lingkungan build memakai `PUBLIC_SITE_URL` sesuai domain produksi.

## Known issues

`npm run check` dapat masih melaporkan hal berikut (perlu pembersihan terpisah):

- `BalokFaqSection.svelte`: import `index.ts` non-relative; prop `collapsible` vs tipe Accordion
- Peringatan: `chart-container.svelte` (`state_referenced_locally`)

## Dokumentasi tambahan

- `docs/project-initialization.md`
- `docs/project-structure.md`
- `docs/tech-stack.md`

## Credits

- **Akwan Cakra Tajimalela** — [GitHub](https://github.com/akwancakra) · [LinkedIn](https://www.linkedin.com/in/akwan-cakra-tajimalela) · [Email](mailto:wanprojects20@gmail.com)
