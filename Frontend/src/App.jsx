import { useEffect, useState } from "react";
import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import "./App.css";
import { dashboardForRole, getProperties, getSession } from "./auth.js";
import LandingPage from "./pages/LandingPage.jsx";
import {
  ForgotPasswordPage,
  LoginPage,
  ResetPasswordPage,
  SignupPage,
} from "./pages/AuthPages.jsx";
import OnboardingPage from "./pages/OnboardingPage.jsx";
import OwnerDashboard from "./pages/owner/OwnerDashboard.jsx";
import AdminDashboard from "./pages/admin/AdminDashboard.jsx";
import TenantDashboard from "./pages/tenant/TenantDashboard.jsx";

function ProtectedRoute({ allowedRoles, children }) {
  const session = getSession();
  if (!session) return <Navigate to="/login" replace />;
  if (allowedRoles && !allowedRoles.includes(session.user.role)) {
    return <Navigate to="/" replace />;
  }
  return children;
}

function GuestRoute({ children }) {
  const session = getSession();
  return session ? (
    <Navigate to={dashboardForRole(session.user.role)} replace />
  ) : (
    children
  );
}

function OnboardingRoute() {
  const session = getSession();
  const [state, setState] = useState({ loading: true, hasProperty: false });

  useEffect(() => {
    let active = true;
    getProperties()
      .then((properties) => {
        if (active) {
          setState({ loading: false, hasProperty: properties.length > 0 });
        }
      })
      .catch(() => {
        if (active) setState({ loading: false, hasProperty: false });
      });
    return () => {
      active = false;
    };
  }, []);

  if (!session) return <Navigate to="/login" replace />;
  if (session.user.role !== "owner") {
    return <Navigate to="/" replace />;
  }
  if (state.loading) {
    return (
      <main className="route-loading" role="status">
        <span className="loading-spinner" aria-hidden="true" />
        Preparing your workspace…
      </main>
    );
  }
  if (state.hasProperty) {
    return <Navigate to="/owner/overview" replace />;
  }
  return <OnboardingPage />;
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route
          path="/login"
          element={
            <GuestRoute>
              <LoginPage />
            </GuestRoute>
          }
        />
        <Route
          path="/signup"
          element={
            <GuestRoute>
              <SignupPage />
            </GuestRoute>
          }
        />
        <Route
          path="/forgot-password"
          element={
            <GuestRoute>
              <ForgotPasswordPage />
            </GuestRoute>
          }
        />
        <Route
          path="/reset-password"
          element={
            <GuestRoute>
              <ResetPasswordPage />
            </GuestRoute>
          }
        />
        <Route path="/onboarding" element={<OnboardingRoute />} />
        <Route
          path="/owner/*"
          element={
            <ProtectedRoute allowedRoles={["owner"]}>
              <OwnerDashboard />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/*"
          element={
            <ProtectedRoute allowedRoles={["admin"]}>
              <AdminDashboard />
            </ProtectedRoute>
          }
        />
        <Route
          path="/tenant/*"
          element={
            <ProtectedRoute allowedRoles={["tenant"]}>
              <TenantDashboard />
            </ProtectedRoute>
          }
        />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}
