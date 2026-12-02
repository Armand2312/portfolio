# Armand Oral — Portfolio

My personal portfolio site, available in English and Turkish.

Built with Next.js (App Router), React, Tailwind CSS and Lucide icons. Both language versions are pre-rendered at build time.

## Running locally

```bash
npm install
npm run dev
```

Then open [http://localhost:3000](http://localhost:3000). It redirects to `/en`.

## Project structure

```
app/[locale]/   page, layout, metadata and link-preview image for /en and /tr
components/     sections, cards, layout (nav, footer) and shared UI
data/           projects, experience, education and contact links
dictionaries/   all site text, one JSON file per language
lib/            locale, dictionary, link and site-URL helpers
```

## Editing content

- **Text**: `dictionaries/en.json` and `dictionaries/tr.json`. Keep the same keys in both.
- **Projects, experience, education, contact links**: the files in `data/`. Text for each item lives in the dictionaries under the same id.
- **Adding a language**: add it to `supportedLocales` in `lib/locales.js`, add a dictionary, and register it in `lib/dictionaries.js`.

## Deployment

Hosted on Vercel. The production URL is picked up automatically for metadata, the sitemap and robots.txt. With a custom domain, set the `SITE_URL` environment variable (e.g. `https://example.com`).
