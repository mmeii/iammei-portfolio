# iammei.com

My personal site: a board of cards with notes, experiments and photos.

**Visit:** https://iammei.com

Built with [Astro](https://astro.build), hosted on Cloudflare Workers and deployed by GitHub Actions on every push to `main`.

## Run it

Requires Node 26+.

```bash
npm install
npm run dev
```

## Add a card

```bash
npm run card
```

It asks for the details and writes the file to `src/content/cards/`. Pictures are resized and stripped of location data.

A `toy` card with a link is an app: it shows as a tile under "Things to play with" and links straight to the app.

Every other card also gets its own page at `/cards/<file-name>`, listed in the sitemap automatically. Renaming a file changes its address.

## Tiny problems

The box on the home page saves what visitors send in Cloudflare KV. Read it with:

```bash
npm run problems
```

It needs you to be signed in with `npx cf auth login`. Add `-- --local` to read what you sent while running `npm run dev`.

## License

[MIT](LICENSE)
