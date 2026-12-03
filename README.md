# Notre Secret New York

React store front end: home, shop by line, ten product pages, bag and story (USD).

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
  data/        products (prices are samples)
  styles/      tokens, base, page styles
tests/
```

## Sign-in and payment

Clerk handles sign-in and sign-up; Stripe Checkout takes payment, in test mode only.
Copy `.env.example` to `.env`, add your keys, restart `npm run dev`, then pay with card `4242 4242 4242 4242`.

`server/` prices the cart itself and runs inside `vite dev` and `vite preview`.
Not set up: hosting (a static host will not run `server/`), order records, webhooks, shipping and tax.
