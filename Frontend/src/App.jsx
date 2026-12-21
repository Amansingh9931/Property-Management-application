import { useEffect, useState } from "react";
import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import "./App.css";
import { dashboardForRole, getProperties, getSession } from "./auth.js";
import LandingPage from "./pages/LandingPage.jsx";
import { LoginPage, SignupPage } from "./pages/AuthPages.jsx";
import OnboardingPage from "./pages/OnboardingPage.jsx";
import DashboardLayout from "./pages/DashboardLayout.jsx";
import TenantPortal from "./pages/TenantPortal.jsx";
import VendorPortal from "./pages/VendorPortal.jsx";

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
  if (!["owner", "manager", "admin"].includes(session.user.role)) {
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
    return <Navigate to="/app/overview" replace />;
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
        <Route path="/onboarding" element={<OnboardingRoute />} />
        <Route
          path="/app/*"
          element={
            <ProtectedRoute allowedRoles={["owner", "manager", "admin"]}>
              <DashboardLayout />
            </ProtectedRoute>
          }
        />
        <Route
          path="/tenant/*"
          element={
            <ProtectedRoute allowedRoles={["tenant"]}>
              <TenantPortal />
            </ProtectedRoute>
          }
        />
        <Route
          path="/vendor/*"
          element={
            <ProtectedRoute allowedRoles={["vendor"]}>
              <VendorPortal />
            </ProtectedRoute>
          }
        />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}
