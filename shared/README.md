# shared

Plain package (not a Vite app — no dev server) holding the code that must behave identically wherever it runs: the [Cross-MFE E-Commerce App](../README.md)'s cart slice and its data-sharing utilities.

- `cartSlice.js` — the single Redux Toolkit slice (`items`, `totalItems`, `totalPrice`, and the add/remove/increment/decrement/clear actions). Host creates the one store from this reducer; Catalog and Cart both consume it.
- `cartStorage.js` — `loadCart`/`saveCart` (localStorage persistence)
- `cookies.js`, `currency.js` — `getCookie`/`setCookie` + the currency symbol map
- `queryParams.js` — `getQueryParam`/`setQueryParam`/`removeQueryParam`

Consuming apps resolve this package via a Vite `resolve.alias` (`shared` → `shared/src`), not an npm workspace — see [Architecture Decisions](../README.md#architecture-decisions) in the root README for why.

## Run

```bash
npm install
npm test
```
