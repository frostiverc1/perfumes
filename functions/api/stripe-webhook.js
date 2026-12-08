import { handleWebhook } from '../../server/handleWebhook.js';

export async function onRequest(context) {
  const { request, env, waitUntil } = context;
  const [status, data] = await handleWebhook(request, env, { waitUntil });
  return Response.json(data, { status });
}