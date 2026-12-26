import type { Context } from '@netlify/functions';
import { verifyNetlifyAdmin } from './lib/auth';

export default async function handler(req: Request, context: Context): Promise<Response> {
  const auth = await verifyNetlifyAdmin(req, context);

  if (!auth.ok) {
    return new Response(JSON.stringify({ error: auth.error }), {
      status: auth.status,
      headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' },
    });
  }

  return new Response(null, {
    status: 204,
    headers: { 'Cache-Control': 'no-store' },
  });
}
