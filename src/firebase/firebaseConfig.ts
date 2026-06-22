
import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
import { getStorage } from 'firebase/storage';

const firebaseConfig = {
  apiKey: "AIzaSyDfR-JyFz5shofyRt5e_zLfErFbApZu2xU",
  authDomain: "dony-pulse.firebaseapp.com",
  projectId: "dony-pulse",
  storageBucket: "dony-pulse.firebasestorage.app",
  messagingSenderId: "42317720555",
  appId: "1:42317720555:web:484ac444725118f4b947ae",
};

const app = initializeApp(firebaseConfig);

export const db = getFirestore(app);
export const auth = getAuth(app);
export const storage = getStorage(app);

export default app;