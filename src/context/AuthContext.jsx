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
  const [profile, setProfile] = useState(null); // document users/{uid}: name, email, role
  const [loading, setLoading] = useState(true);

  useEffect(() => onAuthStateChanged(auth, async (u) => {
    setUser(u);
    if (!u) {
      setProfile(null);
      setLoading(false);
      return;
    }
    try {
      const snap = await getDoc(doc(db, 'users', u.uid));
      // keep what sign-up just saved if the document is not readable yet
      setProfile((prev) => (snap.exists() ? snap.data() : prev));
    } catch (err) {
      console.warn('Could not read the user profile', err.code);
    }
    setLoading(false);
  }), []);

  const value = useMemo(() => ({
    user,
    loading,
    isAdmin: profile?.role === 'admin',
    displayName: profile?.name || user?.displayName || user?.email?.split('@')[0] || '',

    async signUp(name, email, password) {
      const cred = await createUserWithEmailAndPassword(auth, email, password);
      await updateProfile(cred.user, { displayName: name });
      const data = { name, email, role: 'customer', createdAt: Date.now() };
      await setDoc(doc(db, 'users', cred.user.uid), data);
      setProfile(data);
    },
    login: (email, password) => signInWithEmailAndPassword(auth, email, password),
    logout: () => signOut(auth),
    resetPassword: (email) => sendPasswordResetEmail(auth, email),
  }), [user, profile, loading]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export const useAuth = () => useContext(AuthContext);
