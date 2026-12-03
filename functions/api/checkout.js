// Cloudflare Pages Function for /api/checkout. Keys come from the project's variables and secrets.
import { handle } from '../../server/handle.js';

export async function onRequest({ request, env }) {
  const [status, data] = await handle(request, env);
  return Response.json(data, { status });
}
