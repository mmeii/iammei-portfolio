# iammei-portfolio

This repository now contains the source for the IAMMEI portfolio built with [Astro](https://astro.build), rendered on demand (SSR).

## Getting Started

```bash
npm install
npm run dev     # start local dev server
npm run build   # create production build in dist/
npm run preview # run the production build locally
```

The static assets (favicon and `_redirects`) live in `public/` so they are copied directly into the production build.
The profile picture is loaded from the GitHub avatar at `github.com/mmeii.png`, so it follows GitHub.

## Adding a card

The home page is a board of cards, newest first. The quickest way to add one:

```bash
npm run card
```

It asks for a type, title, words, link and picture, then writes the file for you. Pictures are shrunk and
stripped of hidden details, such as location, on the way in.

Or add a Markdown file to `src/content/cards/` yourself:

```md
---
title: Something I figured out
type: note   # now, note, toy, find or photo
date: 2026-12-14
---

A few sentences.
```

To add a picture, put the file in `public/` and write `![what it shows](/file-name.jpg)` in the card.
The newest `now` card is pinned first and shown double width.

## Making it yours

- Button wishes and avatar lines: `src/data/constants.js`
- Stickers thrown by the button: `src/data/stickers.js`

## Deployment

The site is hosted on Cloudflare Workers at https://iammei.com, configured in `cloudflare.config.ts`.
GitHub Actions (`.github/workflows/deploy.yml`) builds and deploys on every push to `main`, using the
repo secrets `CLOUDFLARE_API_TOKEN` and `CLOUDFLARE_ACCOUNT_ID`. To deploy by hand: `npm run deploy`.

`public/_redirects` forwards old project demo paths (`iammei.com/<repo>/`) to their GitHub Pages copies at `mmeii.github.io/<repo>/` (those are separate project repos; this repo is no longer served by GitHub Pages).

## License

Copyright (c) Mengmei Tu. All rights reserved.

Licensed under the [MIT](LICENSE) license.
