// Cloudflare Pages Function for /api/checkout. Keys come from the project's variables and secrets.
import { handle } from '../../server/handle.js';

export async function onRequest(context) {
  const { request, env, waitUntil } = context;
  const [status, data] = await handle(request, env, { waitUntil });
  return Response.json(data, { status });
}
