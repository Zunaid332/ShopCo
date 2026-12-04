import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import {
  createUserWithEmailAndPassword, onAuthStateChanged, sendPasswordResetEmail,
  signInWithEmailAndPassword, signOut, updateProfile,
} from 'firebase/auth';
import { doc, getDoc, setDoc } from 'firebase/firestore';
import { auth, db } from '../firebase';

const AuthContext = createContext(null);

// Firebase error codes → plain messages for the forms
export function authMessage(err) {
  switch (err?.code) {
    case 'auth/invalid-credential':
    case 'auth/wrong-password':
    case 'auth/user-not-found': return 'Wrong email or password.';
    case 'auth/email-already-in-use': return 'An account with this email already exists. Try logging in.';
    case 'auth/weak-password': return 'Password must be at least 6 characters.';
    case 'auth/invalid-email': return 'Please enter a valid email address.';
    case 'auth/too-many-requests': return 'Too many attempts. Please wait a minute and try again.';
    case 'auth/network-request-failed': return 'No internet connection. Please try again.';
    case 'auth/operation-not-allowed': return 'Email/Password login is not turned on in the Firebase console yet.';
    default: return 'Something went wrong. Please try again.';
  }
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [authReady, setAuthReady] = useState(false);
  // users/{uid} document (name, email, role) and the uid it was loaded for
  const [profile, setProfile] = useState(null);
  const [profileUid, setProfileUid] = useState(null);

  useEffect(() => onAuthStateChanged(auth, async (u) => {
    setUser(u);
    setAuthReady(true);
    if (!u) {
      setProfile(null);
      setProfileUid(null);
      return;
    }
    let data = null;
    try {
      const snap = await getDoc(doc(db, 'users', u.uid));
      data = snap.exists() ? snap.data() : null;
    } catch (err) {
      console.warn('Could not read the user profile', err.code);
    }
    // keep what sign-up just saved for this same user if the document is not readable yet
    setProfile((prev) => data ?? (prev?.email === u.email ? prev : null));
    setProfileUid(u.uid);
  }), []);

  // Still loading until we know who is logged in AND their role has been read.
  // Without the second part an admin would be sent away from /admin on refresh or right after login.
  const loading = !authReady || (user !== null && profileUid !== user.uid);

  const value = useMemo(() => ({
    user,
    loading,
    isAdmin: !loading && profile?.role === 'admin',
    displayName: profile?.name || user?.displayName || user?.email?.split('@')[0] || '',

    async signUp(name, email, password) {
      const cred = await createUserWithEmailAndPassword(auth, email, password);
      await updateProfile(cred.user, { displayName: name });
      const data = { name, email, role: 'customer', createdAt: Date.now() };
      await setDoc(doc(db, 'users', cred.user.uid), data);
      setProfile(data);
      setProfileUid(cred.user.uid);
    },
    login: (email, password) => signInWithEmailAndPassword(auth, email, password),
    logout: () => signOut(auth),
    resetPassword: (email) => sendPasswordResetEmail(auth, email),
  }), [user, profile, loading]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export const useAuth = () => useContext(AuthContext);
