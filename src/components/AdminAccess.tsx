import React, { useCallback, useEffect, useState } from 'react';
import netlifyIdentity, { type User } from 'netlify-identity-widget';
import { ShieldCheck, LogIn, KeyRound, LogOut, AlertCircle, Loader2 } from 'lucide-react';

interface AdminAccessProps {
  children: (ctx: {
    userEmail: string;
    token: string;
    getFreshToken: () => Promise<string>;
    onSignOut: () => void;
  }) => React.ReactNode;
}

type AuthState = 'checking' | 'unauthenticated' | 'forbidden' | 'authenticated';

export const AdminAccess: React.FC<AdminAccessProps> = ({ children }) => {
  const [authState, setAuthState] = useState<AuthState>('checking');
  const [user, setUser] = useState<User | null>(null);
  const [token, setToken] = useState<string>('');
  const [statusNote, setStatusNote] = useState<string>('');

  const fetchFreshJwt = useCallback(async (targetUser: User | null, forceRefresh = false): Promise<string> => {
    if (!targetUser) return '';
    const userWithJwt = targetUser as User & { jwt?: (force?: boolean) => Promise<string> };
    if (userWithJwt.jwt) {
      return await userWithJwt.jwt(forceRefresh);
    }
    return targetUser.token?.access_token || '';
  }, []);

  const verifyAdminSession = useCallback(async (currentUser: User | null) => {
    if (!currentUser) {
      setUser(null);
      setToken('');
      setAuthState('unauthenticated');
      return;
    }

    setAuthState('checking');
    try {
      const jwt = await fetchFreshJwt(currentUser, false);
      setToken(jwt);

      const res = await fetch('/.netlify/functions/admin-session', {
        method: 'GET',
        headers: {
          Authorization: `Bearer ${jwt}`,
        },
      });

      if (res.status === 204) {
        setUser(currentUser);
        setAuthState('authenticated');
        setStatusNote('');
      } else if (res.status === 403) {
        setUser(currentUser);
        setAuthState('forbidden');
        setStatusNote(
          `Your account (${currentUser.email || 'user'}) is signed in, but does not have the "admin" role in Netlify Identity.`
        );
      } else if (res.status === 401) {
        // Try once with force-refreshed token
        const refreshed = await fetchFreshJwt(currentUser, true);
        if (refreshed && refreshed !== jwt) {
          setToken(refreshed);
          const retryRes = await fetch('/.netlify/functions/admin-session', {
            method: 'GET',
            headers: { Authorization: `Bearer ${refreshed}` },
          });
          if (retryRes.status === 204) {
            setUser(currentUser);
            setAuthState('authenticated');
            setStatusNote('');
            return;
          }
        }
        setUser(currentUser);
        setAuthState('forbidden');
        setStatusNote(
          'Session token could not be verified. Please sign out and sign in again.'
        );
      } else {
        // Local dev without Netlify Functions proxy: check client-side app_metadata.roles if present
        const roles = (currentUser.app_metadata as { roles?: string[] } | undefined)?.roles ?? [];
        if (roles.includes('admin')) {
          setUser(currentUser);
          setAuthState('authenticated');
        } else {
          setUser(currentUser);
          setAuthState('forbidden');
          setStatusNote(
            'Unable to verify admin-session endpoint (HTTP ' + res.status + '). Deploy on Netlify or run netlify dev.'
          );
        }
      }
    } catch {
      setUser(currentUser);
      setAuthState('forbidden');
      setStatusNote('Admin verification endpoint unavailable in this environment.');
    }
  }, [fetchFreshJwt]);

  useEffect(() => {
    netlifyIdentity.init();

    const hash = window.location.hash || '';
    if (hash.includes('invite_token=') || hash.includes('recovery_token=')) {
      netlifyIdentity.open();
    }

    const current = netlifyIdentity.currentUser();
    verifyAdminSession(current);

    const handleLogin = (loggedInUser: User) => {
      netlifyIdentity.close();
      verifyAdminSession(loggedInUser);
    };

    const handleLogout = () => {
      setUser(null);
      setToken('');
      setAuthState('unauthenticated');
    };

    netlifyIdentity.on('login', handleLogin);
    netlifyIdentity.on('logout', handleLogout);

    return () => {
      netlifyIdentity.off('login', handleLogin);
      netlifyIdentity.off('logout', handleLogout);
    };
  }, [verifyAdminSession]);

  const handleSignOut = () => {
    netlifyIdentity.logout();
  };

  if (authState === 'checking') {
    return (
      <div className="mx-auto flex max-w-md flex-col items-center justify-center px-4 py-20 text-center">
        <Loader2 className="h-8 w-8 animate-spin text-blue-700" />
        <p className="mt-3 text-sm font-medium text-slate-600">
          Verifying Netlify Identity admin session...
        </p>
      </div>
    );
  }

  if (authState === 'authenticated' && user) {
    return (
      <>
        {children({
          userEmail: user.email || 'Admin',
          token,
          getFreshToken: () => fetchFreshJwt(netlifyIdentity.currentUser() || user, true),
          onSignOut: handleSignOut,
        })}
      </>
    );
  }

  return (
    <div className="mx-auto max-w-md px-4 py-14">
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-blue-700">
          <ShieldCheck className="h-6 w-6" />
        </div>

        <h1 className="mt-4 text-xl font-bold text-slate-900">Admin Panel Access</h1>
        <p className="mt-1.5 text-sm text-slate-600">
          Sign in with your authorized Netlify Identity administrator account to upload, digitize,
          and edit RPSC &amp; RSSB papers.
        </p>

        {statusNote && (
          <div className="mt-4 flex items-start gap-2 rounded-xl border border-rose-200 bg-rose-50 p-3 text-xs text-rose-800">
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
            <span>{statusNote}</span>
          </div>
        )}

        <div className="mt-6 space-y-3">
          {authState === 'unauthenticated' ? (
            <>
              <button
                type="button"
                onClick={() => netlifyIdentity.open('login')}
                className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-blue-700 px-4 py-2.5 text-sm font-semibold text-white hover:bg-blue-800"
              >
                <LogIn className="h-4 w-4" />
                Sign In with Email
              </button>

              <button
                type="button"
                onClick={() => netlifyIdentity.open('login')}
                className="inline-flex w-full items-center justify-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50"
              >
                <KeyRound className="h-4 w-4" />
                Forgot Password? / Accept Invite / Reset
              </button>
            </>
          ) : (
            <button
              type="button"
              onClick={handleSignOut}
              className="inline-flex w-full items-center justify-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50"
            >
              <LogOut className="h-4 w-4" />
              Sign Out ({user?.email})
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
