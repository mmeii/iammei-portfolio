# iammei-portfolio

This repository now contains the source for the IAMMEI portfolio built with React and Vite.  

## Getting Started

```bash
npm install
npm run dev   # start local dev server
npm run build # create production bundle in dist/
```

The static assets (images, favicon, and `_redirects`) live in `public/` so they are copied directly into the production build.

## Deployment

The site is hosted on Cloudflare Workers (static assets) at https://iammei.com, configured in `wrangler.jsonc`.
GitHub Actions (`.github/workflows/deploy.yml`) builds and deploys on every push to `main`, using the
repo secrets `CLOUDFLARE_API_TOKEN` and `CLOUDFLARE_ACCOUNT_ID`. To deploy by hand: `npm run deploy`.

`public/_redirects` forwards old project demo paths (`iammei.com/<repo>/`) to their GitHub Pages copies at `mmeii.github.io/<repo>/` (those are separate project repos; this repo is no longer served by GitHub Pages).

## License

Copyright (c) Mengmei Tu. All rights reserved.

Licensed under the [MIT](LICENSE) license.
