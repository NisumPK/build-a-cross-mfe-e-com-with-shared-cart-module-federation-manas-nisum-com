# Host

Shell application for the [Cross-MFE E-Commerce App](../README.md). Provides navigation, the currency selector, and the single Redux store — then loads Catalog and Cart at runtime via Module Federation.

- **Port:** 5100
- **Routes:** `/` → Catalog, `/cart` → Cart
- **Role:** Module Federation **consumer** — dynamically imports `catalog_mfe/CatalogApp` and `cart_mfe/CartApp`
- **Owns:** the shared Redux store (created in `src/store.js`, provided via `<Provider>`) and the `currency` cookie

## Run

```bash
npm install
npm run dev       # http://localhost:5100
```

For Catalog/Cart to actually load, run them separately with `npm run build && npm run preview` first (see the [root README](../README.md#running-the-application)) — `npm run dev` alone will show the Suspense fallback and fail to fetch their `remoteEntry.js`.

## Scripts

`dev` · `build` · `preview` · `lint`
