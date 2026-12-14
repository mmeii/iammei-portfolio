import cloudflare from '@astrojs/cloudflare';
import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://iammei.com',
  output: 'server',
  // The site uses neither sessions nor image transforms, so skip the KV and Images bindings.
  session: false,
  adapter: cloudflare({ imageService: 'passthrough' }),
});
