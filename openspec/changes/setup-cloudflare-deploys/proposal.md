# Proposal

## Why

Issue 9 needs the portfolio published from GitHub. The site can build locally, and a visitor still has no public URL, and a refresh of `/contact` would 404 once the static files are hosted as separate paths.

## What Changes

- Publish the Vite build as static assets on the free Cloudflare Workers plan.
- Deploy `main` to the production `workers.dev` URL.
- Give other branches and pull requests their own preview URL.
- Serve the app shell for client routes such as `/contact` when the path is refreshed.
- Track the work against GitHub issue 9.

## Capabilities

### New Capabilities

- `site-publishing`: Production and preview publication of the static site, including client-route refresh.

### Modified Capabilities

- None. `design-tokens` and `site-shell` keep their current requirements.

## Impact

- A Wrangler project file and the Wrangler package.
- A Cloudflare Workers Builds connection that the account owner creates in the Cloudflare dashboard.
- No custom domain, server routes, contact-form backend, or paid Workers features.
