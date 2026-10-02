# Carmen Tilley – portfolio

Built with [Astro](https://astro.build). Static site, no backend.

## Run it locally

```sh
npm install
npm run dev      # http://localhost:4321
```

## Edit the content

| What | Where |
| --- | --- |
| Name, tagline, email, social links, CV | `src/data/site.ts` |
| Bio and artist statement | `src/data/site.ts` (`about`) |
| Exhibitions | `src/data/exhibitions.json` |
| Artworks | `src/content/work/` (one `.md` file per piece) |

### Adding a piece of work

1. Put the photo in `src/content/work/images/` (JPG or PNG, as large as you like; Astro resizes it).
2. Copy any `.md` file in `src/content/work/`, rename it (the file name becomes the URL, e.g. `soft-glitch-i.md` → `/work/soft-glitch-i/`) and fill in the details:

```md
---
title: "Soft glitch I"
year: 2025
series: "Soft Glitch"          # optional, used for the filter buttons
medium: "Tufted wool rug"
dimensions: "120 × 90 cm"      # optional
image: ./images/soft-glitch-i.jpg
alt: "A rug of pink and mint stripes broken by pixel blocks"
featured: true                 # shows on the home page
order: 5                       # higher shows first within a year
---

A few sentences about the piece.
```

Extra photos of the same piece (installation views, details) go in a `views` list. See `untitled-stitch.md` for an example.

### Placeholders still to replace

- The three works use Carmen's images, but their titles, years and materials are guesses. Each file is marked `PLACEHOLDER`.
- Bio, statement, email and social links in `src/data/site.ts`.
- Every exhibition except the 2026 degree show, in `src/data/exhibitions.json`.
- The portrait block on the About page.

## Deploying

Push to a GitHub repo and import it on Vercel; it detects Astro automatically. Update `site` in `astro.config.mjs` to the real domain.
