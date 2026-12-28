# Design

## Context

The repo has OpenSpec and GitHub issue tracking, and no application yet. Issue 1 asks for the site stack, Light visual tokens, and a shared layout. Homepage sections, dark mode, forms, real copy, and localization belong to later issues. See `proposal.md` for the change and `specs/` for the behavior.

The Light desktop frame is 1440 wide. The palette and type scale below come from that design. General Sans is the design's sans face and is not assumed to be licensed in the repo. Covered By Your Grace is the script face used for the display line.

## Goals / Non-Goals

**Goals:**

- One static front-end project that runs locally and builds to static files.
- Tokens and the page frame live in one place so later pages reuse them.
- The home route proves the frame without building homepage sections.
- A second placeholder route proves that page content can change while the header and footer stay.

**Non-Goals:**

- Implementing the responsive tablet and mobile frames from the design. The shell only has to stay readable and avoid horizontal page scroll.
- Loading a paid or unlicensed copy of General Sans.
- Choosing the trainer's real name, contact destination, or languages.

## Decisions

### Vite, React, and TypeScript

Use Vite with React and TypeScript for the site. The portfolio is a small multi-page front end, and this stack gives a local dev server, a static build, and typed components without a server.

Alternatives considered:

- Plain HTML and CSS. Fewer dependencies, but the shared frame and later sections would be copied between pages.
- Next.js. Useful later if the site needs server routes, and heavier than this shell needs.
- Astro. Strong for content pages, and a second framework to learn before any content exists.

### CSS variables, no component library

Put color, type, and spacing tokens in global CSS custom properties. Components read those variables. Do not add a CSS framework or component library for the shell.

The spacing scale is 8, 16, 24, 32, 48, 64, and 96 pixels.

### Fonts

Set the sans token to `General Sans`, then `Avenir Next`, `Nunito Sans`, and `sans-serif`. Do not download General Sans in this change. Load Covered By Your Grace from Google Fonts for the script token. If that request fails, the script token falls back to `cursive`.

### Routes

Use client-side routes:

- `/` renders the placeholder home inside the shell.
- `/contact` renders one sentence, "Contact comes in a later issue," inside the same shell. It is not a form.

The header marks the route that matches the current path. The site name links to `/`.

The visible site name is "Trainer" until issue 7 replaces template content.

### Page frame

The document sets `lang="en"` and a viewport meta tag. The title is "Trainer".

The frame is a column: header, main, footer. Main grows to fill the viewport when content is short. Content inside the header, main, and footer is capped at 1120 pixels and centered. The page background is white and the default text color is black. The header uses a light surface (`#F8F8F8`) and a bottom border in `#E5E5E5`. The current nav item uses the primary color `#F9652F`.

### Project layout

Keep source under `src/`:

- `src/styles/tokens.css` for the variables
- `src/styles/global.css` for the document and frame
- `src/shell/SiteShell.tsx` for header, main slot, and footer
- `src/pages/HomePage.tsx` and `src/pages/ContactPlaceholderPage.tsx`
- `src/main.tsx` for the router

Add `npm run dev`, `npm run build`, and `npm run preview` scripts.

## Risks / Trade-offs

- [General Sans is missing] → The shell uses the fallback stack and still matches the scale, weight, and spacing. Issue 7 can add a licensed font file.
- [Vite and React are more than a one-page site needs] → The later homepage sections are component-sized, so the cost is paid once.
- [The contact route is only a placeholder] → It proves the shared slot. Issue 4 replaces that page with the real form.
- ["Trainer" is not the real name] → It is a single string in the shell, replaced in issue 7.

## Migration Plan

This is the first application commit. Deploy is a static build of the Vite output. Rollback is reverting that commit. No data migration.

## Open Questions

- The real trainer name and contact destination stay open until later issues. They do not change the shell structure.
