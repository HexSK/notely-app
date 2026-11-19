import { createUserWithEmailAndPassword } from "firebase/auth";
import { doc, setDoc, getDoc, serverTimestamp } from "firebase/firestore";
import { FIREBASE_AUTH, FIREBASE_DB } from "../utils/firebase";

export async function signUpWithProfile(email, password, confirmPassword, displayName) {
    const { user } = await createUserWithEmailAndPassword(
        FIREBASE_AUTH,
        email,
        password
    );

    if (displayName) {
        await updateProfile(user, { displayName });
    }

    const profileData = {
        email: user.email,
        displayName: displayName || '',
        createdAt: serverTimestamp(),
        totalXP: 0,
        level: 0,
        streak: 0,
        weekXP: 0
    };

    await setDoc(doc(FIREBASE_DB, 'users', user.uid), profileData);
    return { user, profileData };
}

export async function  getUserProfile(uid) {
    const snap = await getDoc(doc(FIREBASE_DB, 'users', uid));
    return snap.exists() ? snap.data() : null;
}