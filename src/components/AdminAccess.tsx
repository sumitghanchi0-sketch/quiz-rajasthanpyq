import React, { useCallback, useEffect, useState } from 'react';
import { getApps, initializeApp, type FirebaseApp } from 'firebase/app';
import {
  getAuth,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signInWithPopup,
  GoogleAuthProvider,
  sendPasswordResetEmail,
  signOut,
  type Auth,
  type User,
} from 'firebase/auth';
import {
  ShieldCheck,
  LogIn,
  KeyRound,
  LogOut,
  AlertCircle,
  CheckCircle2,
  Loader2,
  Mail,
  Lock,
} from 'lucide-react';

const firebaseConfig = {
  apiKey: import.meta.env.PUBLIC_FIREBASE_API_KEY || 'AIzaSyB-hEbmgZlNDovsqmeJA-nYv1WF5Bhr14o',
  authDomain:
    import.meta.env.PUBLIC_FIREBASE_AUTH_DOMAIN || 'rpsc-rssb-old-paper.firebaseapp.com',
  projectId: import.meta.env.PUBLIC_FIREBASE_PROJECT_ID || 'rpsc-rssb-old-paper',
  storageBucket:
    import.meta.env.PUBLIC_FIREBASE_STORAGE_BUCKET || 'rpsc-rssb-old-paper.firebasestorage.app',
  messagingSenderId: import.meta.env.PUBLIC_FIREBASE_MESSAGING_SENDER_ID || '795936480495',
  appId:
    import.meta.env.PUBLIC_FIREBASE_APP_ID || '1:795936480495:web:f34448a1407a59e5f48f1a',
};

const ADMIN_EMAILS: string[] = (
  import.meta.env.PUBLIC_ADMIN_EMAILS || 'sumitghanchi0@gmail.com'
)
  .split(',')
  .map((e: string) => e.trim().toLowerCase())
  .filter(Boolean);

function getAdminAuth(): Auth {
  const app: FirebaseApp =
    getApps().length > 0 ? getApps()[0] : initializeApp(firebaseConfig);
  return getAuth(app);
}

function isAuthorizedAdmin(user: User | null): boolean {
  const email = user?.email?.trim().toLowerCase();
  if (!email) return false;
  return ADMIN_EMAILS.includes(email);
}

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
  const [email, setEmail] = useState<string>('');
  const [password, setPassword] = useState<string>('');
  const [busy, setBusy] = useState<boolean>(false);
  const [statusNote, setStatusNote] = useState<string>('');
  const [successNote, setSuccessNote] = useState<string>('');

  const fetchFreshToken = useCallback(
    async (targetUser: User | null, forceRefresh = false): Promise<string> => {
      if (!targetUser) return '';
      try {
        return await targetUser.getIdToken(forceRefresh);
      } catch {
        return '';
      }
    },
    []
  );

  useEffect(() => {
    const auth = getAdminAuth();
    const unsub = onAuthStateChanged(auth, async (currentUser) => {
      if (!currentUser) {
        setUser(null);
        setToken('');
        setAuthState('unauthenticated');
        return;
      }

      if (isAuthorizedAdmin(currentUser)) {
        const idToken = await fetchFreshToken(currentUser, false);
        setUser(currentUser);
        setToken(idToken);
        setAuthState('authenticated');
        setStatusNote('');
      } else {
        setUser(currentUser);
        setToken('');
        setAuthState('forbidden');
        setStatusNote(
          `Your account (${currentUser.email || 'user'}) is signed in, but is not authorized as an administrator.`
        );
      }
    });

    return () => unsub();
  }, [fetchFreshToken]);

  const handleEmailSignIn = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatusNote('');
    setSuccessNote('');
    if (!email.trim() || !password) {
      setStatusNote('Please enter both email and password.');
      return;
    }
    setBusy(true);
    try {
      const auth = getAdminAuth();
      await signInWithEmailAndPassword(auth, email.trim(), password);
      setPassword('');
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Unable to sign in.';
      setStatusNote(msg.replace(/^Firebase:\s*/i, ''));
    } finally {
      setBusy(false);
    }
  };

  const handleGoogleSignIn = async () => {
    setStatusNote('');
    setSuccessNote('');
    setBusy(true);
    try {
      const auth = getAdminAuth();
      const provider = new GoogleAuthProvider();
      await signInWithPopup(auth, provider);
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Google sign-in failed.';
      setStatusNote(msg.replace(/^Firebase:\s*/i, ''));
    } finally {
      setBusy(false);
    }
  };

  const handleResetPassword = async () => {
    setStatusNote('');
    setSuccessNote('');
    const targetEmail = email.trim() || ADMIN_EMAILS[0];
    if (!targetEmail) {
      setStatusNote('Please enter your admin email first.');
      return;
    }
    setBusy(true);
    try {
      const auth = getAdminAuth();
      await sendPasswordResetEmail(auth, targetEmail);
      setSuccessNote(`Password reset email sent to ${targetEmail}. Check your inbox/spam.`);
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Could not send reset email.';
      setStatusNote(msg.replace(/^Firebase:\s*/i, ''));
    } finally {
      setBusy(false);
    }
  };

  const handleSignOut = async () => {
    const auth = getAdminAuth();
    await signOut(auth);
    setStatusNote('');
    setSuccessNote('');
  };

  if (authState === 'checking') {
    return (
      <div className="mx-auto flex max-w-md flex-col items-center justify-center px-4 py-20 text-center">
        <Loader2 className="h-8 w-8 animate-spin text-blue-700" />
        <p className="mt-3 text-sm font-medium text-slate-600">
          Verifying administrator session...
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
          getFreshToken: () => fetchFreshToken(getAdminAuth().currentUser || user, true),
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
          Sign in with your authorized administrator account to manage and edit RPSC &amp; RSSB
          papers.
        </p>

        {statusNote && (
          <div className="mt-4 flex items-start gap-2 rounded-xl border border-rose-200 bg-rose-50 p-3 text-xs text-rose-800">
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
            <span>{statusNote}</span>
          </div>
        )}

        {successNote && (
          <div className="mt-4 flex items-start gap-2 rounded-xl border border-emerald-200 bg-emerald-50 p-3 text-xs text-emerald-800">
            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
            <span>{successNote}</span>
          </div>
        )}

        {authState === 'unauthenticated' ? (
          <div className="mt-6 space-y-4">
            <button
              type="button"
              disabled={busy}
              onClick={handleGoogleSignIn}
              className="inline-flex w-full items-center justify-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-800 hover:bg-slate-50 disabled:opacity-60"
            >
              <LogIn className="h-4 w-4 text-blue-700" />
              Continue with Google
            </button>

            <div className="relative flex items-center py-1">
              <div className="flex-grow border-t border-slate-200" />
              <span className="mx-3 shrink text-xs font-medium text-slate-400">
                OR EMAIL &amp; PASSWORD
              </span>
              <div className="flex-grow border-t border-slate-200" />
            </div>

            <form onSubmit={handleEmailSignIn} className="space-y-3">
              <div>
                <label className="mb-1 block text-xs font-medium text-slate-700">
                  Admin Email
                </label>
                <div className="relative">
                  <Mail className="pointer-events-none absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="sumitghanchi0@gmail.com"
                    className="w-full rounded-lg border border-slate-300 py-2 pl-9 pr-3 text-sm text-slate-900 focus:border-blue-600 focus:outline-none focus:ring-1 focus:ring-blue-600"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="mb-1 block text-xs font-medium text-slate-700">
                  Password
                </label>
                <div className="relative">
                  <Lock className="pointer-events-none absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
                  <input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full rounded-lg border border-slate-300 py-2 pl-9 pr-3 text-sm text-slate-900 focus:border-blue-600 focus:outline-none focus:ring-1 focus:ring-blue-600"
                    required
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={busy}
                className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-blue-700 px-4 py-2.5 text-sm font-semibold text-white hover:bg-blue-800 disabled:opacity-60"
              >
                {busy ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                  <LogIn className="h-4 w-4" />
                )}
                Sign In with Email
              </button>
            </form>

            <button
              type="button"
              disabled={busy}
              onClick={handleResetPassword}
              className="inline-flex w-full items-center justify-center gap-2 rounded-lg border border-slate-200 bg-slate-50 px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-100 disabled:opacity-60"
            >
              <KeyRound className="h-3.5 w-3.5" />
              Forgot Password? Send Reset Link
            </button>
          </div>
        ) : (
          <div className="mt-6">
            <button
              type="button"
              onClick={handleSignOut}
              className="inline-flex w-full items-center justify-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50"
            >
              <LogOut className="h-4 w-4" />
              Sign Out ({user?.email})
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
