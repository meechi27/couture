# Spec: Static Front-End Scaffold — V1

> Status: proposed — awaiting owner approval.

## Objective

Create a self-contained, dependency-free front-end starter under `front-end/` at the repository root, with exactly this shape:

```
front-end/
├── index.html
├── css/
│   └── style.css
├── js/
│   ├── app.js
│   └── mock-data.js
└── assets/
    └── icons/
```

The starter must load and render real content (a small product grid) from `mock-data.js` via `app.js`, so the structure is demonstrably wired rather than empty files.

- **User:** the repository owner, who wants a plain HTML/CSS/JS playground that does not depend on the existing Next.js toolchain.
- **Why now:** a lightweight prototype space is needed for UI experiments without touching the production app.
- **Success:** opening `front-end/index.html` in a browser shows a styled product grid built from mock data; no console errors; no changes to existing `src/` code.

## Relationship to Existing Code

This is **additive only**. The existing Next.js app (`src/`, `package.json`, configs) remains untouched. `front-end/` is its own static site with no build step and no imports from `src/`.

## Assumptions (correct these or the spec is wrong)

1. `front-end/` lives at the repository root as a sibling of `src/`.
2. The theme is the existing "couture" storefront: product name, price, category, image placeholder.
3. Vanilla ES modules are acceptable; no bundler, framework, or npm dependency is added.
4. `assets/icons/` is created with a `.gitkeep` since no real icon assets exist yet.
5. "Initiate" means a working starter, not a production feature.

## Tech Stack

- HTML5 + CSS3 (no framework)
- JavaScript (ES2022, ES modules loaded with `<script type="module">`)
- No build tool, no package manager changes

## Commands

```bash
Dev preview: python3 -m http.server 8000 --directory front-end
Open:        http://localhost:8000
Lint/Build:  none — the starter is plain static files
```

(Opening `front-end/index.html` directly also works; the local server is only to verify module loading behaves like production.)

## Project Structure

```
front-end/
├── index.html          Page shell: header, product grid mount point, script tag
├── css/style.css       Layout, card styling, responsive grid, basic tokens
├── js/mock-data.js     Exported array of product objects (named export)
├── js/app.js           Imports mock data, renders cards into the grid
└── assets/icons/       Placeholder folder (.gitkeep)
```

## Code Style

Small, named, single-purpose exports; no globals; DOM built with `document.createElement` (no `innerHTML` with data).

```js
// js/mock-data.js
export const products = [
  { id: 1, name: "Linen Shirt", price: 120, category: "Tops" },
];

// js/app.js
import { products } from "./mock-data.js";

function renderProduct(product) {
  const card = document.createElement("article");
  card.className = "product-card";
  const name = document.createElement("h2");
  name.textContent = product.name;
  card.append(name);
  return card;
}
```

- Files: kebab-case. JS identifiers: camelCase. CSS classes: kebab-case.
- No inline styles, no `!important`.

## Testing Strategy

No automated test framework in V1 (adding one would violate the "no dependencies" constraint).

Manual verification checklist:

1. Serve `front-end/` and open the page.
2. Product grid renders one card per mock product.
3. Browser console shows zero errors.
4. Layout responds down to 375 px width and up to 1440 px.
5. `git status` shows no modifications to files outside `front-end/`.

## Boundaries

- **Always:** keep `front-end/` self-contained; escape/render data via `textContent`; verify the page loads without console errors before declaring done.
- **Ask first:** adding any dependency, changing files outside `front-end/`, changing the folder layout given above.
- **Never:** modify the existing Next.js app to accommodate this starter; commit real secrets; use `innerHTML` with mock data.

## Success Criteria

- [ ] `front-end/index.html`, `front-end/css/style.css`, `front-end/js/app.js`, `front-end/js/mock-data.js` all exist with valid, non-empty content.
- [ ] `front-end/assets/icons/` exists and is tracked in git.
- [ ] Page loads with no console errors and renders one card per mock product.
- [ ] No existing file outside `front-end/` is modified.
- [ ] No new npm dependency or build step is introduced.

## Out of Scope (Deferred)

- Real icon assets — no design assets exist yet.
- Filtering, search, cart, or routing — V2 if the prototype is kept.
- Automated tests or CI for `front-end/` — conflicts with the zero-dependency goal for V1.
- Integrating or replacing the Next.js app — explicitly additive only.

## Open Questions

1. Should `front-end/` stay at the repo root, or live under a different folder (e.g. `prototypes/`)?
2. Is the couture storefront theme correct for the demo content, or should it be neutral placeholders?
