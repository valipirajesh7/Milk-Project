import { initializeApp, getApps, getApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

// Initialize Firebase with the keys from your console/google-services file
const firebaseConfig = {
  apiKey: "AIzaSyBAao9Gw-IT3twa9VJh9G4NeeX2ZHSUhLU",
  authDomain: "v2-farm-fresh-milk.firebaseapp.com",
  projectId: "v2-farm-fresh-milk",
  storageBucket: "v2-farm-fresh-milk.firebasestorage.app",
  messagingSenderId: "612307605257",
  appId: "1:612307605257:android:d6064998e613243b9625d8"
};

// Ensure app initializes only once (important for Expo hot reload)
let app;
if (getApps().length === 0) {
  app = initializeApp(firebaseConfig);
} else {
  app = getApp();
}

// Get standard Auth which gracefully falls back on Web
const auth = getAuth(app);

// Initialize Firestore
const db = getFirestore(app);

export { auth, db };
