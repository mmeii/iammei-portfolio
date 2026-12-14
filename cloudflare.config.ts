import { defineConfig } from "cf/config";

// The Cloudflare Worker that serves the site. The Astro adapter fills in the rest.
// Deployed by .github/workflows/deploy.yml on every push to main.
export default defineConfig({
	worker: {
		name: "iammei-portfolio",
		compatibilityDate: "2026-12-08",
	},
});
