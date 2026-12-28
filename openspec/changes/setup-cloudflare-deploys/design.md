# Design

## Context

Issue 1 is merged. `npm run build` writes the Vite site to `dist/`. Routes are client-side, so `/contact` exists only after `index.html` loads. See `proposal.md` for why this change exists and `specs/site-publishing/spec.md` for the behavior.

Issue 9 chooses Cloudflare Workers static assets and Workers Builds, on the free plan. The Cloudflare account connection cannot be stored in the repo.

## Goals / Non-Goals

**Goals:**

- One assets-only Wrangler config that publishes `dist/`.
- Workers Builds deploys `main` to production and other branches to a preview URL.
- A direct request for `/contact` returns the app shell.
- The repo declares the Wrangler version Workers Builds will run.

**Non-Goals:**

- A GitHub Actions deploy workflow. Workers Builds is the CI.
- A Worker script, binding, or server route.
- Cloudflare Pages, a custom domain, or a paid plan.
- Guessing the account subdomain before the first deploy.

## Decisions

### Assets-only Wrangler config

Add `wrangler.jsonc` at the repo root:

- `name`: `your-personal-trainer`
- `compatibility_date`: `2026-12-28`
- `assets.directory`: `./dist`
- `assets.not_found_handling`: `single-page-application`

Do not set `main`. An unmatched path, including a refreshed `/contact`, then serves `index.html` with a success status.

Add Wrangler 4 as a dev dependency and a `deploy` script that runs `wrangler deploy`. Workers Builds uses that version. Wrangler 3 rejects the preview command Cloudflare runs for pull requests. Include an empty `previews` block so that command can create a preview without copying the asset settings.

Do not set Wrangler's own `build.command`. Workers Builds ignores that field, and a second build command would compile the site twice.

### Workers Builds settings

The account owner connects `117Isabell/your-personal-trainer` in the Cloudflare dashboard. The Worker name there must be `your-personal-trainer`, matching the config file.

Build settings:

- Production branch: `main`
- Build command: `npm run build`
- Deploy command: `npx wrangler deploy`
- Preview command: the default `npx wrangler preview`
- Root directory: the repository root
- API token: the token Cloudflare generates for Workers Builds

Non-production branches, including pull requests, use the preview command and stay off the production URL.

### Node version

Vite 5 runs on Node 18 and Node 20. The local machine has Node 18, so Wrangler 4 cannot run there. Workers Builds uses Node 24, which satisfies Wrangler 4. Do not change the app stack for the deploy.

## Risks / Trade-offs

- [The dashboard Worker name differs from `your-personal-trainer`] → The build fails. The task checks the names match before the first deploy.
- [The GitHub connection needs the account owner] → The repo can be ready first. The deploy is verified only after that dashboard step.
- [The `workers.dev` URL is public on the free plan] → That is the intended production URL until a later custom-domain change.
- [Preview deploys publish branch content] → Previews are separate from `main`. Do not put secrets in the static build.

## Migration Plan

This is the first deploy. Rollback is reverting the commit and disconnecting the Worker from the repository. No data migration.

## Open Questions

- The account's `workers.dev` subdomain is assigned at the first successful deploy. It does not change the config or the tasks.
