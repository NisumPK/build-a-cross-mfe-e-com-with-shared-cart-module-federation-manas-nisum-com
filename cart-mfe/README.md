# Cart MFE

Shopping cart for the [Cross-MFE E-Commerce App](../README.md). Items, quantities, totals.

- **Port:** 5102
- **Role:** Module Federation **remote** — exposes `./CartApp` (`src/App.jsx`)
- **Reads cart state via** `useSelector(state => state.cart)` — no local cart logic, no duplicated state
- **Actions:** increase/decrease quantity, remove item, clear cart — total items and total price are always derived, never hardcoded
- Also demonstrates: `?coupon=SAVE10` query param, a toast driven by the `cart:item-added` custom event, and the `currency` cookie for price display

## Run

Standalone (own local Redux store, for UI dev):

```bash
npm install
npm run dev       # http://localhost:5102
```

As a federated remote (consumed by Host):

```bash
npm run build && npm run preview
```

## Scripts

`dev` · `build` · `preview` · `lint` · `test`
