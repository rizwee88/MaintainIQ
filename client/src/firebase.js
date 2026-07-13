import { initializeApp } from 'firebase/app';
import { getAuth, createUserWithEmailAndPassword, signInWithEmailAndPassword, signOut, updateProfile, onAuthStateChanged } from 'firebase/auth';

const firebaseConfig = {
  apiKey: "AIzaSyB-Etx8njhuzN7Lf6sEYgZh1AgGN2XNVVw",
  authDomain: "maintainiq-27744.firebaseapp.com",
  projectId: "maintainiq-27744",
  storageBucket: "maintainiq-27744.firebasestorage.app",
  messagingSenderId: "274958549688",
  appId: "1:274958549688:web:61c7905f115d42dc512a4d",
  measurementId: "G-PFYE51WY8N"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);

export async function signUp(email, password, username) {
  const credential = await createUserWithEmailAndPassword(auth, email, password);
  if (username) {
    await updateProfile(credential.user, { displayName: username });
  }
  return credential.user;
}

export async function signIn(email, password) {
  const credential = await signInWithEmailAndPassword(auth, email, password);
  return credential.user;
}

export async function logOut() {
  await signOut(auth);
}

export { onAuthStateChanged };
