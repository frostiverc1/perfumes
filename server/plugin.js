// Serves /api/checkout from `vite dev` and `vite preview`.
import { handle } from './handle.js';

export default function api(env) {
  const serve = async (req, res) => {
    const send = (status, data) => { res.writeHead(status, { 'content-type': 'application/json' }); res.end(JSON.stringify(data)); };
    let body = '';
    for await (const chunk of req) { body += chunk; if (body.length > 10_000) return send(413, { error: 'Request too large.' }); }
    const url = `${req.socket.encrypted ? 'https' : 'http'}://${req.headers.host}${req.originalUrl}`;
    const headers = req.headers.authorization ? { authorization: req.headers.authorization } : {};
    send(...await handle(new Request(url, { method: req.method, headers, body: req.method === 'POST' ? body : undefined }), env));
  };
  const use = (server) => { server.middlewares.use('/api/checkout', serve); };
  return { name: 'checkout-api', configureServer: use, configurePreviewServer: use };
}
