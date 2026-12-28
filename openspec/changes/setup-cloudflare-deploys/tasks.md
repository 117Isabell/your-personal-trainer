# Tasks

## 1. Wrangler project

- [x] 1.1 Add `wrangler` as a dev dependency and a `deploy` script that runs `wrangler deploy`, and verify `package.json` lists both
- [x] 1.2 Add `wrangler.jsonc` named `your-personal-trainer`, with `assets.directory` set to `./dist` and `not_found_handling` set to `single-page-application`, and verify the file has no `main` script
- [x] 1.3 Run `npm run build` and verify `dist/index.html` exists for the assets directory

## 2. Workers Builds connection

- [x] 2.1 Give the account owner the dashboard settings: repository `117Isabell/your-personal-trainer`, Worker name `your-personal-trainer`, production branch `main`, build command `npm run build`, deploy command `npx wrangler deploy`, and the default preview command. Verify those settings are written in the change notes before asking the owner to connect the repo
- [ ] 2.2 After the owner connects Workers Builds, verify a push to `main` produces a production `workers.dev` URL that serves the built home page

## 3. Route and preview checks

- [ ] 3.1 Open the production URL at `/contact` and refresh it, and verify the contact placeholder renders instead of a 404
- [ ] 3.2 Open a non-main branch pull request, and verify it has a preview URL that is different from the production URL

## Workflow follow-up

- Archive the change after the production URL and one preview URL are confirmed.
- Leave GitHub issue 9 open until that review, then close it when the deploys are accepted.
