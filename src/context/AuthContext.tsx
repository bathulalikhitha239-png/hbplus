import { createContext, ReactNode, useContext, useEffect, useState } from 'react';
import { onAuthStateChanged } from 'firebase/auth';
import { doc, getDoc, serverTimestamp, setDoc } from 'firebase/firestore';
import { auth, signInWithGoogle, signOutUser } from '../lib/auth';
import { db } from '../lib/firebase';
import { isAllowed } from '../lib/domain';

export type Profile = { uid: string; name: string; email: string; role: 'admin' | 'user' };
type State = { user: Profile | null; loading: boolean; error: string; login(): void; logout(): void };

const Ctx = createContext<State>(null!);
export const useAuth = () => useContext(Ctx);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<Profile | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // One gate for both fresh logins and restored sessions.
  useEffect(() => onAuthStateChanged(auth, async (u) => {
    if (!u) { setUser(null); setLoading(false); return; }
    setLoading(true);
    try {
      if (!u.emailVerified || !isAllowed(u.email)) {
        setError('Access restricted. Please login using your official domain email.');
        await signOutUser();
        return;
      }
      const ref = doc(db, 'users', u.uid);
      const snap = await getDoc(ref);
      const role = snap.data()?.role ?? 'user';
      const profile: Profile = { uid: u.uid, name: u.displayName ?? '', email: u.email!, role };
      await setDoc(ref, { ...profile, lastLogin: serverTimestamp() }, { merge: true });
      setUser(profile);
      setError('');
    } catch(e) { console.log(e);
      setError('Could not load your account. Check your connection and try again.');
      await signOutUser();
    } finally {
      setLoading(false);
    }
  }), []);

  const login = async () => {
    setError('');
    setLoading(true);
    try {
      await signInWithGoogle();
    } catch (e: any) {
      if (e?.code !== 'auth/popup-closed-by-user') setError('Sign-in failed: ' + (e?.code ?? '') + ' ' + (e?.message ?? ''));
    } finally {
      // If Firebase has a user, the listener above ends the loading state.
      if (!auth.currentUser) setLoading(false);
    }
  };

  const logout = () => { signOutUser().catch(() => setError('Logout failed. Please try again.')); };

  return <Ctx.Provider value={{ user, loading, error, login, logout }}>{children}</Ctx.Provider>;
}
