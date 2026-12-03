# perfumes

React store front end: home, ten perfume pages and a cart (USD).

```bash
npm install
npm run dev
npm test
npm run build
```

```
src/
  assets/      your photos
  components/  shared UI
  pages/       Home, Product, Cart
  lib/         cart logic, cart store, routing, image URLs
  data/        products (placeholder brand, names, notes, prices)
  styles/      tokens, base, page styles
tests/
```

Not set up: payment and hosting. Stripe will need a server that prices the cart itself.
