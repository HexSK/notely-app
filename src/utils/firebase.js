// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyC2VM5YzOyZO6Ey2iRX22GZ9DUvMnBL7NY",
  authDomain: "notely-app-4fe39.firebaseapp.com",
  projectId: "notely-app-4fe39",
  storageBucket: "notely-app-4fe39.firebasestorage.app",
  messagingSenderId: "22315946808",
  appId: "1:22315946808:web:05c445eb2e976d04aba7cd",
  measurementId: "G-0B20N7SKLP"
};

// Initialize Firebase
export const FIREBASE_APP = initializeApp(firebaseConfig);
export const FIREBASE_AUTH = getAuth(FIREBASE_APP);
export const FIREBASE_DB = getFirestore(FIREBASE_APP)
const analytics = getAnalytics(app);