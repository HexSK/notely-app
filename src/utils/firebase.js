import { initializeApp, getApp, getApps } from 'firebase/app';
import {
    initializeAuth,
    getAuth,
    getReactNativePersistence,
} from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
import AsyncStorage from '@react-native-async-storage/async-storage';

const firebaseConfig = {
    apiKey: "AIzaSyC2VM5YzOyZO6Ey2iRX22GZ9DUvMnBL7NY",
    authDomain: "notely-app-4fe39.firebaseapp.com",
    projectId: "notely-app-4fe39",
    storageBucket: "notely-app-4fe39.firebasestorage.app",
    messagingSenderId: "22315946808",
    appId: "1:22315946808:web:05c445eb2e976d04aba7cd",
    measurementId: "G-0B20N7SKLP"
};

const app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApp();
export const FIREBASE_APP = app;
export const FIREBASE_AUTH = initializeAuth(app, {
    persistence: getReactNativePersistence(AsyncStorage),
});
export const FIREBASE_DB = getFirestore(FIREBASE_APP)