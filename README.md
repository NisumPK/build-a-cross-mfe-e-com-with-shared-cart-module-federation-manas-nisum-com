# Cross-MFE E-Commerce App with Shared Cart

A small e-commerce app built as independent Micro Frontends (Host, Catalog, Cart) wired together with Vite Module Federation, sharing cart state through one Redux store.

## Overview

Three independently-runnable apps:

- **Host** — shell that loads Catalog and Cart via Module Federation, provides nav + currency selector.
- **Catalog MFE** — product list, product detail, "Add to Cart".
- **Cart MFE** — cart items, quantities, totals, coupon.

Six cross-MFE data-sharing mechanisms are demonstrated, each for the use case it actually fits: `localStorage`, `sessionStorage`, cookies, query params, custom events, and a shared Redux store.

## Architecture

```
┌─────────────────────────────┐
│             Host             │  routes "/" and "/cart", owns the Redux store
│  ┌────────────┐ ┌──────────┐ │
│  │ Catalog MFE│ │ Cart MFE │ │  ← loaded at runtime via Module Federation
│  └────────────┘ └──────────┘ │
└───────────────┬───────────────┘
                │ imports slice + utilities
          ┌─────▼─────┐
          │  shared/  │  cartSlice, localStorage/cookie/query-param helpers
          └───────────┘
```

Catalog and Cart are **remotes** exposing their root component (`./CatalogApp`, `./CartApp`). Host is the **consumer**. `react`, `react-dom`, `react-redux`, `@reduxjs/toolkit` are shared as singletons so all three run against one React tree and one Redux store.

`shared/` is a plain package (not a Vite app) holding the Redux slice and the small data-sharing utilities — it has no bundler/dev server of its own, since each app resolves it directly from disk.

## Technologies Used

- React 19 + JavaScript
- Vite 5.4 (pinned — see [Architecture Decisions](#architecture-decisions)) + `@originjs/vite-plugin-federation`
- Redux Toolkit + React Redux
- React Router (Host only)
- Tailwind CSS v4

## Project Structure

```
├── host/            # shell app — port 5100
├── catalog-mfe/     # remote — port 5101
├── cart-mfe/        # remote — port 5102
├── shared/          # cart slice + data-sharing utilities (plain package)
└── README.md
```

Each app has its own `package.json`, `.npmrc`, and `node_modules` — no npm workspace. Every app runs standalone via `npm run dev`; Catalog and Cart also each ship a tiny local Redux store (used only in standalone dev) so they work without the Host present.

## Running the Application

Install and run each app in its own terminal:

```bash
cd shared && npm install
cd host && npm install && npm run dev        # http://localhost:5100
cd catalog-mfe && npm install && npm run build && npm run preview   # port 5101
cd cart-mfe && npm install && npm run build && npm run preview      # port 5102
```

Catalog and Cart must be **built and previewed**, not run with plain `npm run dev`, when you want Host to load them — `vite-plugin-federation` only emits a real `remoteEntry.js` from a production build. Each of them still supports `npm run dev` for standalone UI development.

## Module Federation Configuration

- `catalog-mfe` exposes `./CatalogApp` → `src/App.jsx`, `cart-mfe` exposes `./CartApp` → `src/App.jsx`.
- `host` consumes both via `remotes: { catalog_mfe: '.../remoteEntry.js', cart_mfe: '.../remoteEntry.js' }` and lazy-loads them with `React.lazy(() => import('catalog_mfe/CatalogApp'))`.
- Shared singletons: `react`, `react-dom`, `react-redux`, `@reduxjs/toolkit`.
- `build.target: 'esnext'`, `modulePreload: false`, `cssCodeSplit: false` on every app — required by the federation plugin's runtime.

## Catalog MFE

- 8 hardcoded products (`src/data/products.json`) — name, price, emoji image, description.
- Product list + product detail view, toggled by local state, deep-linkable via `?productId=`.
- "Add to Cart" dispatches the shared `addToCart` Redux action, fires a `cart:item-added` custom event, and shows a toast.
- "Recently Viewed" section (up to 4 products) below the catalog grid, backed by `sessionStorage`.

## Cart MFE

- Reads cart via `useSelector(state => state.cart)`.
- Increase/decrease quantity, remove item (with toast), clear cart.
- Total items and total price are derived from `items`, never hardcoded.
- Coupon code (`SAVE10`) applies a 10% discount and is reflected in `?coupon=`.
- Listens for `cart:item-added` and shows a toast — demonstrates the custom-event mechanism from the receiving side.

## Data-Sharing Toolbox

### localStorage
Cart persists across a refresh. `shared/src/cartStorage.js` reads it into `preloadedState` on store creation and writes on every `store.subscribe`; an empty cart removes the key instead of storing `{}`.

### sessionStorage
`recentlyViewedProducts` (max 4, most-recent-first, deduped) is written when a product detail is viewed and cleared automatically when the tab closes.

### Cookies
`currency` (USD/EUR/GBP) is set by a selector in Host and read by both Catalog and Cart to prefix prices — a small preference shared across MFEs, not shared React state. A `currency:changed` custom event keeps already-mounted components in sync after the cookie changes.

### Query Parameters
Catalog syncs `?productId=` (bookmarkable product detail links, with `popstate` handling); Cart syncs `?coupon=` (shareable coupon-applied URL).

### Custom Events
`cart:item-added` is dispatched on `window` by Catalog on every add-to-cart and consumed by Cart — the two MFEs never import each other.

### Shared Redux State
One `cartSlice` (`items`, `totalItems`, `totalPrice`) lives in `shared/`. A single store is created once in Host and provided via `<Provider>`; Catalog dispatches `addToCart`, Cart reads via `useSelector`. Verified empirically (not just assumed): instrumenting each app's `store.js` with a one-time log showed only Host's store is ever created when running federated — Catalog's and Cart's local `store.js` never execute in that path.

## Data-Sharing Mechanism Comparison

| Mechanism | Persistence | Communication | Coupling | Best Use Case | Limitations |
|---|---|---|---|---|---|
| localStorage | Long-term | Indirect (poll/read) | Low | Cart survives refresh | Same-origin only; no cross-tab push |
| sessionStorage | Tab session | Indirect | Low | Recently-viewed, short-lived UI state | Gone on tab close; not shared across tabs |
| Cookies | Configurable expiry | Indirect, sent same-origin | Low | Small shared preference (currency) | ~4KB, sent on requests, no structured data |
| Query Parameters | Until URL changes | Navigation | Low | Bookmarkable/shareable state | Visible, size-limited, no sensitive data |
| Custom Events | None (runtime only) | Direct, in-page | Low | Fire-and-forget cross-MFE notification | Only reaches listeners mounted right now |
| Shared Redux | Runtime (+ localStorage here) | Direct, reactive | Higher | Source-of-truth cart state | Requires exact-version shared singletons |

## Architecture Decisions

- **`@originjs/vite-plugin-federation` over Vite 8's default bundler.** The scaffolded Vite 8 uses Rolldown by default, which broke the plugin's CSS-loading codegen (`e.forEach is not a function` — a placeholder string never got replaced with a real array). Pinned `vite` to `5.4.21` (Rollup-based) and `@vitejs/plugin-react` to `4.7.0` across all three apps to fix it.
- **No npm workspace.** Apps stay fully independent (own `package.json`, own `node_modules`) per the assignment brief. `shared/` is resolved via a Vite `resolve.alias` (`shared` → `../shared/src`) plus `server.fs.allow`, not package linking — so `shared/` also carries its own tiny `node_modules` (just `@reduxjs/toolkit`) since Node module resolution starts from a file's real disk location.
- **Toasts live at the point of action, not only on the receiving custom-event listener.** Host swaps Catalog/Cart via routing rather than keeping both mounted, so a listener in Cart alone would miss "add to cart" feedback while the user is on the Catalog page. Catalog shows its own toast on add; Cart shows its own toast on remove; the `cart:item-added` listener in Cart remains as the literal cross-MFE demo.

## Testing

Jest + React Testing Library, installed independently per app (consistent with no-workspace setup). 32 tests total:

| Location | Tests | Covers |
|---|---|---|
| `shared/src/cartSlice.test.js` | 7 | reducer actions, totals recalculation |
| `shared/src/cartStorage.test.js` | 5 | localStorage save/load, empty-cart cleanup, corrupt data |
| `shared/src/queryParams.test.js` | 5 | get/set/remove query params |
| `shared/src/cookies.test.js` | 3 | cookie get/set roundtrip |
| `catalog-mfe/.../ProductList.test.jsx` | 4 | products render, Add to Cart → Redux action + custom event, Recently Viewed |
| `cart-mfe/src/App.test.jsx` | 7 | items render, qty +/-, remove, clear, derived totals, custom-event listener |

Run per app: `npm test` (inside `shared/`, `catalog-mfe/`, `cart-mfe/`).

## Screenshots / Demo

Not included in this repo — capture manually per the assignment brief (catalog → add to cart, cart totals, each mechanism in DevTools, an example query-param URL, Redux DevTools showing shared cart state).

## Challenges & Solutions

- **Vite 8 broke the federation plugin's CSS codegen.** Diagnosed by comparing the pre- and post-build `remoteEntry.js` output; fixed by pinning to Vite 5.4.21.
- **Sharing code across independently-installed apps without a workspace.** Solved with a Vite alias to `shared/src` plus a small `node_modules` inside `shared/` itself, so bare imports inside shared code (`@reduxjs/toolkit`) resolve regardless of which app is bundling it.
- **Proving the Redux store is a true singleton, not just consistent-looking state.** A UI test (add in Catalog, see it in Cart) doesn't rule out two stores with identical data. Confirmed with a one-time instrumentation pass showing Catalog/Cart's local `store.js` never executes when federated.

## Conclusion

The app demonstrates all six data-sharing mechanisms, each scoped to the case it fits rather than using Redux for everything: Redux owns the cart (the thing that must stay consistent everywhere), while localStorage, sessionStorage, cookies, query params, and custom events each handle a narrower, more appropriate slice of state.

---

## Architecture Justification

**1. Why Custom Events instead of Redux for MFE-to-MFE communication?**
Custom Events need no shared dependency or version alignment — just `window.dispatchEvent`/`addEventListener`. Good for one-off notifications (like "item added") where the sender doesn't need to know who's listening, or whether anyone is.

**2. When is `localStorage` better than Redux?**
When the data only needs to *survive a refresh*, not react live across components — e.g. a "recently viewed" list nobody else needs to observe in real time. Redux adds a subscription/re-render model that's overkill for write-once, read-on-load data.

**3. When should `sessionStorage` be used instead of `localStorage`?**
When the data is only relevant to the current tab/visit and shouldn't outlive it — recently-viewed products here. Using `localStorage` for that would leak stale state into future sessions.

**4. Why shouldn't sensitive data go in query parameters?**
URLs are logged (browser history, server access logs, proxies, `Referer` headers) and easily shared/bookmarked by accident. Anything sensitive there is effectively public and persisted outside your control.

**5. Advantages/disadvantages of a shared Redux store across MFEs?**
Advantage: one source of truth, synchronous and reactive — Cart updates the instant Catalog dispatches, no polling. Disadvantage: every MFE that touches it must load the exact same `react-redux`/`@reduxjs/toolkit` version (federation shares by exact version match, as this project's own vite.config.js `shared` list requires), which is a real coordination cost across independently-deployed teams.

**6. Does sharing Redux state increase coupling? **
Yes — Catalog and Cart both depend on the same slice shape defined in `shared/`. Changing `cartSlice`'s shape is a breaking change for both, unlike Custom Events where each side can evolve its own payload handling independently.

**7. Which mechanisms keep Catalog and Cart most independent if deployed separately?**
Custom Events and cookies/query params — both are contracts over primitive data (an event name + payload shape, a string), not a shared code dependency. Shared Redux is the opposite: it requires both sides to import the same `shared/` package and matching library versions, so it's the mechanism most likely to break across independent deploys if the contract drifts.

**8. What survives a page refresh, per mechanism?**
- `localStorage` — survives (that's its purpose here: cart persistence).
- `sessionStorage` — survives a refresh, but not a closed tab.
- Cookies — survive per their expiry (`currency` is set for 365 days).
- Query parameters — survive only if still present in the URL after reload (Catalog's `?productId=` does; a hard navigation to a bare `/` loses it).
- Custom Events — never survive; they're runtime-only and gone the instant the page reloads.
- Redux — in-memory state is wiped on refresh, but this app rehydrates the cart slice from `localStorage` on store creation, so from the user's perspective the cart still appears to persist.
