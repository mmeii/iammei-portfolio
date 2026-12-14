# iammei-portfolio

This repository now contains the source for the IAMMEI portfolio built with [Astro](https://astro.build), rendered on demand (SSR).

## Getting Started

```bash
npm install
npm run dev     # start local dev server
npm run build   # create production build in dist/
npm run preview # run the production build locally
```

The static assets (images, favicon, and `_redirects`) live in `public/` so they are copied directly into the production build.
The profile picture is loaded from the GitHub avatar at `github.com/mmeii.png`, so it follows GitHub.

## Deployment

The site is hosted on Cloudflare Workers at https://iammei.com, configured in `wrangler.jsonc`.
GitHub Actions (`.github/workflows/deploy.yml`) builds and deploys on every push to `main`, using the
repo secrets `CLOUDFLARE_API_TOKEN` and `CLOUDFLARE_ACCOUNT_ID`. To deploy by hand: `npm run deploy`.

`public/_redirects` forwards old project demo paths (`iammei.com/<repo>/`) to their GitHub Pages copies at `mmeii.github.io/<repo>/` (those are separate project repos; this repo is no longer served by GitHub Pages).

## License

Copyright (c) Mengmei Tu. All rights reserved.

Licensed under the [MIT](LICENSE) license.
