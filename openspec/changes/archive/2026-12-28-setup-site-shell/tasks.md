# Tasks

## 1. Project scaffold

- [x] 1.1 Create the Vite, React, and TypeScript app in the repo root and verify `package.json` has `dev`, `build`, and `preview` scripts
- [x] 1.2 Install dependencies and verify `npm run build` completes and writes a static output directory

## 2. Design tokens

- [x] 2.1 Add `src/styles/tokens.css` with the Light color, type, and 8-pixel spacing variables from `design.md`, and verify the primary color variable is `#F9652F`
- [x] 2.2 Load Covered By Your Grace for the script token with a `cursive` fallback, and verify the sans stack names General Sans before the fallbacks

## 3. Shared shell

- [x] 3.1 Add the document language, viewport, and title "Trainer", and verify the built index contains `lang="en"` and the viewport meta tag
- [x] 3.2 Add `SiteShell` with header, main slot, and footer, and verify the home page shows the site name, Home, Contact, and the in-progress footer line
- [x] 3.3 Mark the current nav item and cap frame content at 1120 pixels, and verify Home is current on `/` and the content wrapper uses that max width
- [x] 3.4 Keep the shell readable below desktop width, and verify a 390-pixel viewport has no horizontal page scroll

## 4. Placeholder pages

- [x] 4.1 Add the home route with a placeholder title and one sentence, and verify the main region does not contain hero, stats, about, testimonial, coaching, or contact sections
- [x] 4.2 Add the `/contact` placeholder inside the same shell, and verify it shows "Contact comes in a later issue" while the header and footer stay in place

## 5. Integration check

- [x] 5.1 Run `npm run build` and open the home and contact routes, and verify both use the shared frame and the build still succeeds

## Workflow follow-up

- Archive the change after the user reviews the built shell.
- Leave GitHub issue 1 open until that review, then close it when the shell is accepted.
