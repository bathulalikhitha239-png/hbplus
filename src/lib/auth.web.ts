import { getAuth, GoogleAuthProvider, signInWithPopup, signOut } from 'firebase/auth';
import { app } from './firebase';
import { DOMAIN } from './domain';

export const auth = getAuth(app);

export async function signInWithGoogle() {
  const provider = new GoogleAuthProvider();
  // "hd" only filters the account picker. It is a hint, not security.
  provider.setCustomParameters({ hd: DOMAIN, prompt: 'select_account' });
  await signInWithPopup(auth, provider);
}
export const signOutUser = () => signOut(auth);
