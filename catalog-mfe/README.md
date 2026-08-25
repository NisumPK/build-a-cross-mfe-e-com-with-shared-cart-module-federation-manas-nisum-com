# Catalog MFE

Product catalog for the [Cross-MFE E-Commerce App](../README.md). Product list, product detail view, and "Add to Cart".

- **Port:** 5101
- **Role:** Module Federation **remote** — exposes `./CatalogApp` (`src/App.jsx`)
- **Data:** 8 hardcoded products in `src/data/products.json`
- **On Add to Cart:** dispatches the shared `addToCart` Redux action and fires a `cart:item-added` custom event on `window`
- Also demonstrates: `sessionStorage` (Recently Viewed), `?productId=` query param for deep-linking, and the `currency` cookie for price display

## Run

Standalone (own local Redux store, for UI dev):

```bash
npm install
npm run dev       # http://localhost:5101
```

As a federated remote (consumed by Host):

```bash
npm run build && npm run preview
```

## Scripts

`dev` · `build` · `preview` · `lint` · `test`
