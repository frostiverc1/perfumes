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

`server/` prices the cart itself. It runs inside `vite dev` and `vite preview`, and on Cloudflare Pages through `functions/api/checkout.js`.
Not set up: order records, shipping and tax.

### Stripe redirect feels slow after you pay?

If Stripe Checkout stays on **checkout.stripe.com** for several seconds, you usually have a **`checkout.session.completed` webhook** in the Stripe Dashboard that is missing, failing, or doing slow work. Stripe waits **up to 10 seconds** for a **2xx** on that event before sending customers to your `success_url`.

1. In [Stripe → Developers → Webhooks](https://dashboard.stripe.com/webhooks), add an endpoint: `https://YOUR_SITE/api/stripe-webhook` with event **`checkout.session.completed`** (remove any other slow or broken endpoints listening to the same event).
2. Copy the **signing secret** (`whsec_…`) into `STRIPE_WEBHOOK_SECRET` in `.env` and in Cloudflare.
3. Redeploy. The handler answers immediately; confirmation email runs in the background.

If you **do not** want webhooks, delete every Dashboard endpoint that listens for `checkout.session.completed` — then Stripe redirects right away.

### Order emails
[Pijlo](https://pijlo.com) sends a confirmation to the email typed on Stripe's page when the buyer returns to the site after paying. Verify a domain (or connect Gmail) there, create a template using `{{order_id}}`, `{{items}}` and `{{total}}`, then set `PIJLO_API_KEY`, `PIJLO_FROM` and `PIJLO_TEMPLATE_ID` in `.env` and in Cloudflare's variables and secrets. Without them no email is sent.

### Cloudflare Pages
Build command `npm run build`, output `dist` (see `wrangler.toml`). In the project's variables and secrets set `VITE_CLERK_PUBLISHABLE_KEY` (used at build time), `CLERK_SECRET_KEY`, `STRIPE_SECRET_KEY` (test key), and `STRIPE_WEBHOOK_SECRET` if you use a Stripe webhook endpoint.
Local check: `npm run build`, then `npx wrangler pages dev`.
