import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

// Web-app config from Firebase console → Project settings. These values are not secrets
// (they identify the project); what protects the data is firestore.rules.
// You can override any of them in a .env file (see .env.example).
const env = import.meta.env;
const firebaseConfig = {
  apiKey: env.VITE_FIREBASE_API_KEY ?? 'AIzaSyAN6-WSptQSKUyk_fXGEbESpyWpPibfoYA',
  authDomain: env.VITE_FIREBASE_AUTH_DOMAIN ?? 'shopco-332.firebaseapp.com',
  projectId: env.VITE_FIREBASE_PROJECT_ID ?? 'shopco-332',
  storageBucket: env.VITE_FIREBASE_STORAGE_BUCKET ?? 'shopco-332.firebasestorage.app',
  messagingSenderId: env.VITE_FIREBASE_MESSAGING_SENDER_ID ?? '719078062086',
  appId: env.VITE_FIREBASE_APP_ID ?? '1:719078062086:web:6af1a34f8908e9fbafeb87',
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
