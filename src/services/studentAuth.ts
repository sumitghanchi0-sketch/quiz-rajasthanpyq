import { getApps, initializeApp, type FirebaseApp } from 'firebase/app';
import {
  getAuth,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signInWithPopup,
  GoogleAuthProvider,
  signOut,
  updateProfile,
  sendPasswordResetEmail,
  type Auth,
  type User,
} from 'firebase/auth';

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

export interface StudentUser {
  uid: string;
  email: string | null;
  displayName: string | null;
}

let authInstance: Auth | null = null;

function getStudentAuth(): Auth {
  if (authInstance) return authInstance;
  const app: FirebaseApp =
    getApps().length > 0 ? getApps()[0] : initializeApp(firebaseConfig);
  authInstance = getAuth(app);
  return authInstance;
}

function mapUser(user: User | null): StudentUser | null {
  if (!user) return null;
  return {
    uid: user.uid,
    email: user.email,
    displayName: user.displayName,
  };
}

export function subscribeStudentAuth(
  callback: (user: StudentUser | null) => void
): () => void {
  const auth = getStudentAuth();
  return onAuthStateChanged(auth, (u) => callback(mapUser(u)));
}

export async function signInStudentWithEmail(
  email: string,
  password: string
): Promise<StudentUser> {
  const auth = getStudentAuth();
  const cred = await signInWithEmailAndPassword(auth, email.trim(), password);
  return mapUser(cred.user)!;
}

export async function registerStudentWithEmail(
  name: string,
  email: string,
  password: string
): Promise<StudentUser> {
  const auth = getStudentAuth();
  const cred = await createUserWithEmailAndPassword(auth, email.trim(), password);
  if (name.trim()) {
    await updateProfile(cred.user, { displayName: name.trim() });
  }
  return {
    uid: cred.user.uid,
    email: cred.user.email,
    displayName: name.trim() || cred.user.displayName,
  };
}

export async function signInStudentWithGoogle(): Promise<StudentUser> {
  const auth = getStudentAuth();
  const provider = new GoogleAuthProvider();
  const cred = await signInWithPopup(auth, provider);
  return mapUser(cred.user)!;
}

export async function resetStudentPassword(email: string): Promise<void> {
  const auth = getStudentAuth();
  await sendPasswordResetEmail(auth, email.trim());
}

export async function signOutStudent(): Promise<void> {
  const auth = getStudentAuth();
  await signOut(auth);
}
