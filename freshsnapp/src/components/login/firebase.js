// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import {
  getAuth,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signInWithPopup,
  GoogleAuthProvider,
  signOut,
} from "firebase/auth";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyAEaIYcBzFQE3XSxpCzeZ4VhO-YPzOjW38",
  authDomain: "freshsnapp-84dce.firebaseapp.com",
  projectId: "freshsnapp-84dce",
  storageBucket: "freshsnapp-84dce.firebasestorage.app",
  messagingSenderId: "651048014197",
  appId: "1:651048014197:web:7012c67ddf8a51ebef433c",
  measurementId: "G-LLHYM0EM2L"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);

// --- AUTHENTICATION ---
export const auth = getAuth(app);

// Listener for auth state changes
export function onAuthStateChangedListener(callback) {
  return onAuthStateChanged(auth, callback);
}

// Sign in with email and password
export function loginWithEmail(email, password) {
  return signInWithEmailAndPassword(auth, email, password);
}

// Sign up with email and password
export function signupWithEmail(email, password) {
  return createUserWithEmailAndPassword(auth, email, password);
}

// Sign in with Google
export function signInWithGoogle() {
  const provider = new GoogleAuthProvider();
  return signInWithPopup(auth, provider);
}

// Sign out
export function logout() {
  return signOut(auth);
}
