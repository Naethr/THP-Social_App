import React, { useEffect } from "react";
import { createRoot } from "react-dom/client";
import { Provider, useAtomValue, useSetAtom } from "jotai";
import { BrowserRouter, Navigate, Route, Routes } from "react-router";
import { authAtom, restoreSessionAtom } from "./atoms/authAtoms";
import Header from "./components/Header";
import ProtectedRoute from "./components/ProtectedRoute";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Profile from "./pages/Profile";
import UserProfile from "./pages/UserProfile";
import AppErrorBoundary from "./components/AppErrorBoundary";
import PwaInstallPrompt from "./components/PwaInstallPrompt";
import RouteVisitTracker from "./components/RouteVisitTracker";
import { registerSW } from "virtual:pwa-register";
import "./styles.css";

registerSW({
  immediate: true,
  onRegisterError(error) {
    console.error("Service worker registration failed", error);
  }
});

const GuestRoute = ({ children }) => {
  const { user, initialized } = useAtomValue(authAtom);

  if (!initialized) return <main className="container">Loading...</main>;
  if (user) return <Navigate to="/" replace />;

  return children;
};

const App = () => {
  const restoreSession = useSetAtom(restoreSessionAtom);

  useEffect(() => {
    restoreSession().catch(() => {
      // Invalid persisted sessions are cleared by the auth atom.
    });
  }, [restoreSession]);

  return (
    <BrowserRouter>
      <RouteVisitTracker />
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<GuestRoute><Login /></GuestRoute>} />
        <Route path="/register" element={<GuestRoute><Register /></GuestRoute>} />
        <Route path="/profile" element={<ProtectedRoute><Profile /></ProtectedRoute>} />
        <Route path="/user/:username" element={<ProtectedRoute><UserProfile /></ProtectedRoute>} />
      </Routes>
      <PwaInstallPrompt />
    </BrowserRouter>
  );
};

createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <Provider>
      <AppErrorBoundary>
        <App />
      </AppErrorBoundary>
    </Provider>
  </React.StrictMode>
);
