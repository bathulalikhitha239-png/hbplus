import AsyncStorage from '@react-native-async-storage/async-storage';
import { GoogleSignin } from '@react-native-google-signin/google-signin';
// @ts-ignore: getReactNativePersistence is missing from the public typings
import { initializeAuth, getReactNativePersistence, GoogleAuthProvider, signInWithCredential, signOut } from 'firebase/auth';
import { app } from './firebase';

export const auth = initializeAuth(app, { persistence: getReactNativePersistence(AsyncStorage) });

GoogleSignin.configure({
  webClientId: process.env.EXPO_PUBLIC_GOOGLE_WEB_CLIENT_ID,
  iosClientId: process.env.EXPO_PUBLIC_GOOGLE_IOS_CLIENT_ID,
});

export async function signInWithGoogle() {
  await GoogleSignin.hasPlayServices();
  const res = await GoogleSignin.signIn();
  if (res.type !== 'success') return; // user cancelled
  await signInWithCredential(auth, GoogleAuthProvider.credential(res.data.idToken));
}
export async function signOutUser() {
  await GoogleSignin.signOut(); // so the account picker shows next time
  await signOut(auth);
}
