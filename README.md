# Supasheet Documentation

Source for [docs.supasheet.app](https://docs.supasheet.app), the documentation for [Supasheet](https://github.com/supasheet/supasheet), a SQL-first application platform built on Supabase.

Built with [Fumadocs](https://fumadocs.dev/docs/astro) on [Astro](https://astro.build), statically generated and hosted on GitHub Pages. The theme uses the same tokens, font (Inter) and logo as the Supasheet app.

## Development

Requires Node.js 22.12+ and pnpm 12.

```bash
pnpm install
pnpm dev        # http://localhost:4321
pnpm build      # static output in dist/
pnpm preview    # serve dist/ locally
pnpm typecheck
```

## Deploy

Every push to `main` runs `.github/workflows/deploy.yml`, which typechecks, builds and publishes `dist/` to GitHub Pages. It can also be run by hand from the Actions tab.

The custom domain `docs.supasheet.app` is set in the repository's **Settings → Pages**, with **Source** set to **GitHub Actions**. Unknown paths are served `404.html`.

## Content

Pages are MDX files in `content/docs`. Navigation comes from each folder's `meta.json`.

| Section | Folder | URL |
| --- | --- | --- |
| Guide | `content/docs/(guide)` | `/` |
| Self-Host | `content/docs/self-host` | `/self-host` |
| Managed Solution | `content/docs/managed` | `/managed` |

`Callout`, `Card`, `Cards`, `Steps`, `Step`, `Tabs` and `Tab` are available in every page without imports (`src/components/mdx.tsx`).

## Generated files

Each build also produces:

- `/llms.txt`, `/llms-full.txt`, and `llms-full.txt` per section, for AI agents
- `<page>.md`, the Markdown of each page (`/index.md` for the home page)
- `/og/<page>/image.webp`, the Open Graph image of each page
- `/api/search`, the static search index

## Structure

```
content/docs/        MDX pages and meta.json
public/              favicons, logo and images
src/components/      docs layout, MDX components, search, logo
src/lib/             content source, shared config, llms helpers
src/pages/           routes: pages, search, OG images, llms files, 404
src/styles/          theme (shared tokens with the Supasheet app)
```
