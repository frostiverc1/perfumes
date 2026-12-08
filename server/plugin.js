// Serves /api/checkout and /api/stripe-webhook from `vite dev` and `vite preview`.
import { handle } from './handle.js';
import { handleWebhook } from './handleWebhook.js';

export default function api(env) {
  const mount = (handler, maxBody) => async (req, res) => {
    const send = (status, data) => { res.writeHead(status, { 'content-type': 'application/json' }); res.end(JSON.stringify(data)); };
    let body = '';
    for await (const chunk of req) {
      body += chunk;
      if (body.length > maxBody) return send(413, { error: 'Request too large.' });
    }
    const url = `${req.socket.encrypted ? 'https' : 'http'}://${req.headers.host}${req.originalUrl}`;
    const headers = new Headers();
    for (const [key, value] of Object.entries(req.headers)) {
      if (value) headers.set(key, Array.isArray(value) ? value.join(',') : value);
    }
    send(...await handler(new Request(url, { method: req.method, headers, body: req.method === 'POST' ? body : undefined }), env));
  };
  const use = (server) => {
    server.middlewares.use('/api/checkout', mount(handle, 10_000));
    server.middlewares.use('/api/stripe-webhook', mount(handleWebhook, 256_000));
  };
  return { name: 'checkout-api', configureServer: use, configurePreviewServer: use };
}
