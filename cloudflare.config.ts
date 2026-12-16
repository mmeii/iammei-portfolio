import { bindings, defineConfig } from "cf/config";

// The Cloudflare Worker that serves the site. The Astro adapter fills in the rest.
// Deployed by .github/workflows/deploy.yml on every push to main.
export default defineConfig({
	worker: {
		name: "iammei-portfolio",
		compatibilityDate: "2026-12-08",
		env: {
			// What visitors send through the tiny problem box.
			PROBLEMS: bindings.kv(),
			// Thumbs-ups for the ideas in the jar.
			VOTES: bindings.kv(),
			VOTE_LIMIT: bindings.rateLimit({ namespace: "1002", simple: { limit: 20, period: 60 } }),
			// Stops one visitor from filling the box.
			PROBLEM_LIMIT: bindings.rateLimit({ namespace: "1001", simple: { limit: 3, period: 60 } }),
		},
	},
});
