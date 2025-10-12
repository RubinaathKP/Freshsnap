// AuthContext.jsx

import React, { createContext, useContext, useEffect, useState } from "react";
import {
  auth,
  loginWithEmail,
  signupWithEmail,
  signInWithGoogle,
  logout,
  onAuthStateChangedListener,
} from "./firebase";

const AuthContext = createContext();

export function useAuth() {
  return useContext(AuthContext);
}

export function AuthProvider({ children }) {
  const [currentUser, setCurrentUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // Listen for Firebase auth state changes
  useEffect(() => {
    const unsubscribe = onAuthStateChangedListener((user) => {
      setCurrentUser(user);
      setLoading(false);
    });
    return unsubscribe;
  }, []);

  function login(email, password) {
    return loginWithEmail(email, password);
  }

  function signup(email, password) {
    return signupWithEmail(email, password);
  }

  function signInGoogle() {
    return signInWithGoogle();
  }

  function signOutUser() {
    return logout();
  }

  const value = {
    currentUser,
    login,
    signup,
    signInGoogle,
    signOutUser,
  };

  return (
    <AuthContext.Provider value={value}>
      {!loading && children}
    </AuthContext.Provider>
  );
}
