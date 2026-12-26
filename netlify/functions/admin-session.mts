import type { Context } from '@netlify/functions';

interface IdentityUser {
  sub?: string;
  email?: string;
  app_metadata?: {
    roles?: string[];
  };
}

export default async function handler(_req: Request, context: Context): Promise<Response> {
  const clientContext = (context as unknown as { clientContext?: { user?: IdentityUser } }).clientContext;
  const user = clientContext?.user;

  if (!user) {
    return new Response(JSON.stringify({ error: 'Authentication required' }), {
      status: 401,
      headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' },
    });
  }

  const roles = Array.isArray(user.app_metadata?.roles) ? user.app_metadata.roles : [];
  if (!roles.includes('admin')) {
    return new Response(JSON.stringify({ error: 'Admin role required' }), {
      status: 403,
      headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' },
    });
  }

  return new Response(null, {
    status: 204,
    headers: { 'Cache-Control': 'no-store' },
  });
}
