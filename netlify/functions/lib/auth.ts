import type { Context } from '@netlify/functions';

export interface IdentityUser {
  id?: string;
  sub?: string;
  email?: string;
  app_metadata?: {
    roles?: string[];
  };
}

export interface AdminAuthResult {
  ok: boolean;
  status: 200 | 401 | 403;
  user?: IdentityUser;
  error?: string;
}

export async function verifyNetlifyAdmin(
  req: Request,
  context: Context
): Promise<AdminAuthResult> {
  // 1. Check clientContext if populated (e.g., Netlify dev / v1 bridge)
  const clientContext = (
    context as unknown as { clientContext?: { user?: IdentityUser } }
  ).clientContext;

  let user: IdentityUser | undefined = clientContext?.user;

  // 2. In Netlify Functions v2, verify the Bearer JWT directly against Netlify Identity GoTrue
  if (!user) {
    const authHeader = req.headers.get('authorization') || req.headers.get('Authorization') || '';
    const match = authHeader.match(/^Bearer\s+(.+)$/i);
    if (!match || !match[1]) {
      return { ok: false, status: 401, error: 'Authentication required' };
    }

    const token = match[1].trim();
    const origin = (() => {
      try {
        return new URL(req.url).origin;
      } catch {
        return '';
      }
    })();

    const identityBase =
      process.env.URL || process.env.DEPLOY_PRIME_URL || process.env.DEPLOY_URL || origin;

    if (!identityBase) {
      return { ok: false, status: 401, error: 'Unable to resolve Netlify Identity URL' };
    }

    try {
      const verifyRes = await fetch(`${identityBase.replace(/\/$/, '')}/.netlify/identity/user`, {
        method: 'GET',
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (!verifyRes.ok) {
        return { ok: false, status: 401, error: 'Invalid or expired session token' };
      }

      user = (await verifyRes.json()) as IdentityUser;
    } catch {
      return { ok: false, status: 401, error: 'Failed to verify Netlify Identity token' };
    }
  }

  const roles = Array.isArray(user?.app_metadata?.roles) ? user.app_metadata!.roles! : [];
  if (!roles.includes('admin')) {
    return {
      ok: false,
      status: 403,
      user,
      error: 'Admin role required',
    };
  }

  return { ok: true, status: 200, user };
}
