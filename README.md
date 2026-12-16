# TPO Lite

Trade Promotion Optimisation, lite: **Post Event Analysis** (how each promotion performed against
baseline) and **Recommendations** (an optimised promo calendar for the next planning year) for RGM leads.

All figures in the app are illustrative sample data; `[BRACKETED]` text marks values still to be supplied.

## Versions

The site carries two versions of the app, with a **Version 1 | Version 2** toggle at the top of every
screen (`assets/js/version-switch.js`). Switching keeps you on the matching screen where one exists.

- **Version 1**: the multi-page app at the site root (screens below).
- **Version 2**: the Kenvue-styled single-page app in `v2/index.html` (hash routes such as
  `v2/#Main`, `v2/#RecEvents`). It is kept exactly as supplied, plus the toggle's script tag.
  It has no "Constraints used" screen, so that page's toggle opens the v2 Recommendations summary.

## Screens (version 1)

| Page | File |
| --- | --- |
| Sign in (region choice) | `index.html` |
| Post Event Analysis · Performance | `pea-performance.html` |
| Post Event Analysis · Promo calendar | `pea-calendar.html` |
| Recommendations · Summary | `recommendations.html` |
| Recommendations · Calendars | `rec-calendars.html` |
| Recommendations · Plan breakdown | `rec-breakdown.html` |
| Recommendations · Event detail | `rec-events.html` |
| Recommendations · Constraints used | `rec-constraints.html` |

## How it is built

A static site with no build step and no runtime dependencies.

- `assets/css/app.css` — shared tokens, app shell and table styles.
- `assets/js/shell.js` — the shared top bar and section sidebar (nav lives in `NAV`).
- `assets/js/view.js` — a ~200-line reactive template runtime. Each page keeps its markup in
  `<template id="view">` and its logic in `assets/js/pages/<page>.js` as a `Page` class with
  `state` and `renderVals()`; `setState()` re-renders by morphing the DOM in place.
  Template syntax: `{{path}}` holes, `<template data-for="list" data-as="item">`,
  `<template data-if="flag">`, and `data-on-click="{{handler}}"` (also `change`, `input`).

## Develop

```bash
npm install
npm start            # http://localhost:4173
npm run lint         # JS syntax, broken links, template syntax
npm test             # Playwright end-to-end tests (desktop + phone)
npm run build        # assembles dist/ for deployment
```

## CI / CD

`.github/workflows/ci-cd.yml` runs on every push and pull request: static checks, then the
Playwright suite. On `main`, a passing run builds `dist/` and deploys it to **GitHub Pages**.

### Vercel

`vercel.json` holds the build settings (`npm run build`, output `dist/`), so importing the repo in
Vercel (Add New → Project) needs no manual configuration. Vercel then deploys `main` to production
and gives every pull request a preview URL.
