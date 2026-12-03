// Serves /api/checkout from `vite dev` and `vite preview`.
// shortcut: no standalone backend; move this handler to one when hosting is chosen.
import { verifyToken } from '@clerk/backend';
import Stripe from 'stripe';
import { checkout } from './checkout.js';

export default function api(env) {
  const { STRIPE_SECRET_KEY: sk, CLERK_SECRET_KEY: secretKey } = env;
  const handle = async (req, res) => {
    const send = (status, data) => { res.writeHead(status, { 'content-type': 'application/json' }); res.end(JSON.stringify(data)); };
    try {
      if (!sk || !secretKey) return send(503, { error: 'Payment is not set up: add the keys to .env and restart.' });
      // Mock-up with other companies' brands: never take real money.
      if (!sk.startsWith('sk_test_')) return send(503, { error: 'Only Stripe test keys are allowed.' });
      const origin = `${req.socket.encrypted ? 'https' : 'http'}://${req.headers.host}`;
      const token = req.headers.authorization?.replace(/^Bearer /, '');
      const userId = token && await verifyToken(token, { secretKey, authorizedParties: [origin] }).then((t) => t.sub, () => null);
      let body = '';
      for await (const chunk of req) { body += chunk; if (body.length > 10_000) return send(413, { error: 'Request too large.' }); }
      const sessionId = new URL(req.url, origin).searchParams.get('session_id');
      send(...await checkout({ method: req.method, sessionId, lines: body ? JSON.parse(body).lines : [], userId, origin }, new Stripe(sk)));
    } catch (e) {
      console.error(e.message);
      send(500, { error: 'Checkout failed. You have not been charged.' });
    }
  };
  const use = (server) => { server.middlewares.use('/api/checkout', handle); };
  return { name: 'checkout-api', configureServer: use, configurePreviewServer: use };
}
