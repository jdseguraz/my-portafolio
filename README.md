# Juan Segura — Personal Portfolio

A personal portfolio built with Next.js 16, Tailwind CSS v4 and next-intl (EN/ES). Projects live in local files: there is no database and no admin panel.

See [PRD.md](./PRD.md) for product context, vision, and technical decisions.

## Setup

1. Optionally set `NEXT_PUBLIC_SITE_URL` in `.env.local` (see below).

2. Install dependencies:

```bash
npm install
```

3. Start the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) — it will redirect to `/en` by default.

## Available Commands

| Command | Description |
|---------|-------------|
| `npm run dev` | Start the Next.js dev server |
| `npm run build` | Create a production build |
| `npm run start` | Start the production server |
| `npm run lint` | Run ESLint |
| `npm run test` | Run Vitest in watch mode |
| `npm run test:run` | Run Vitest once and exit |
| `npm run analyze` | Build with bundle analyzer (opens treemap in browser) |

## Adding or editing a project

Each project is one file in `src/content/projects/<slug>.ts`, and its images live in
`public/projects/<slug>/`.

1. Copy an existing file in `src/content/projects/` to `<new-slug>.ts` and fill it in:
   titles and subtitles in `_en`/`_es`, `description_en`/`description_es` in Markdown,
   `tags` (technologies here also feed the technology strip on the home page),
   `live_url` / `repo_url` or `null`.
2. Put the cover and gallery images in `public/projects/<new-slug>/` and reference them
   as `/projects/<new-slug>/cover.png`, `/projects/<new-slug>/gallery-01.png`, …
3. Import the file in `src/content/projects/index.ts` at the position it should appear.
   The order of that list is the order on the site; the first eight ride the featured ring.
4. To hide a project without deleting it, add `draft: true`.

`npm run test:run` checks that every slug is unique and every image path exists.

## Stack

- **Next.js 16** — App Router, TypeScript, Server Components
- **Tailwind CSS v4** — CSS-native configuration, dark mode via `class`
- **next-intl** — Locale routing (`/en`, `/es`)
- **next-themes** — Dark/light toggle, persisted in localStorage
- **Vitest + React Testing Library** — Unit tests

## Environment Variables

### Public (used in browser + server)

| Variable | Description | Local dev | Vercel production |
|---|---|---|---|
| `NEXT_PUBLIC_SITE_URL` | Canonical site URL used for `metadataBase`, sitemap, and robots.txt | `http://localhost:3000` | `https://jdseguraz.com` |

> `NEXT_PUBLIC_SITE_URL` is required for correct canonical URLs in social shares and search engine indexing. If unset, all URLs fall back to `https://jdseguraz.com` (production safe, incorrect for previews).

## Deploy Checklist

Before going live at `jdseguraz.com`:

1. **Set `NEXT_PUBLIC_SITE_URL` in Vercel**: Add `NEXT_PUBLIC_SITE_URL=https://jdseguraz.com` to the Vercel project environment variables (Production + Preview environments). Verify this is set before the first production deploy.

2. **Verify DNS**: Confirm `jdseguraz.com` A/CNAME records point to Vercel's IP or `cname.vercel-dns.com`.

3. **Run Lighthouse audit**: After the first production deploy, run Lighthouse (Chrome DevTools or PageSpeed Insights) on `https://jdseguraz.com/en`. Target ≥ 90 on Performance, Accessibility, Best Practices, and SEO.

4. **Verify metadataBase resolves correctly**: Check that `<link rel="canonical">` in the page source points to `https://jdseguraz.com/en` (not `localhost` or a preview URL).

5. **Check sitemap and robots**: Visit `https://jdseguraz.com/sitemap.xml` and `https://jdseguraz.com/robots.txt` to confirm they render correctly with real project slugs.
