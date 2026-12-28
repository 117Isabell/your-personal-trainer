# Proposal

## Why

Issue 1 needs a shared foundation before any homepage section can be built. The portfolio has no app yet, and later pages should inherit the same layout, type, color, and spacing instead of inventing them separately.

## What Changes

- Scaffold a static site that can host the portfolio pages.
- Add the Light design tokens: colors, type scale, and spacing.
- Add one shared page frame with a header, main region, and footer.
- Show a placeholder home page that uses that frame, without homepage sections.
- Track the work against GitHub issue 1.

## Capabilities

### New Capabilities

- `design-tokens`: Light theme colors, type, and spacing used by the site.
- `site-shell`: Shared document frame, header, main content slot, and footer.

### Modified Capabilities

- None. The project has no existing specs.

## Impact

- New application source, styles, and a local development script.
- No backend, forms, dark mode, localization, or homepage sections.
- Later issues should reuse the shell and tokens instead of adding a second layout.
