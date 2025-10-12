// App.jsx

import React from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import { AuthProvider, useAuth } from "./components/login/AuthContext";

import LoginPage from "./components/login/LoginPage";
import LandingPage from "./pages/LandingPage"; // private upload
import ProcessingPage from "./pages/ProcessingPage";
import ResultPage from "./pages/ResultPage";

function PrivateRoute({ children }) {
  const { currentUser } = useAuth();

  if (!currentUser) {
    // Redirect unauthenticated users to login
    return <Navigate to="/login" replace />;
  }

  return children;
}

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          {/* Public login page */}
          <Route path="/login" element={<LoginPage />} />

          {/* Private routes */}
          <Route
            path="/app"
            element={
              <PrivateRoute>
                <LandingPage />
              </PrivateRoute>
            }
          />
          <Route
            path="/app/processing"
            element={
              <PrivateRoute>
                <ProcessingPage />
              </PrivateRoute>
            }
          />
          <Route
            path="/app/result"
            element={
              <PrivateRoute>
                <ResultPage />
              </PrivateRoute>
            }
          />

          {/* Default catch-all: redirect to login */}
          <Route path="*" element={<Navigate to="/login" replace />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}
