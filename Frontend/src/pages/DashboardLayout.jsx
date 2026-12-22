import { useCallback, useEffect, useState } from "react";
import {
  Link,
  Navigate,
  NavLink,
  useLocation,
  useNavigate,
} from "react-router-dom";
import {
  clearSession,
  getAdminOverview,
  getDashboard,
  getProperties,
  getResource,
  getSession,
} from "../auth.js";
import ProfilePage from "./shared/ProfilePage.jsx";
import { useToast } from "../components/useToast.js";

function readProperties() {
  try {
    return JSON.parse(localStorage.getItem("properties") || "[]");
  } catch {
    return [];
  }
}

export default function DashboardLayout({
  role,
  Component,
  links,
  prefix,
  workspace,
}) {
  const location = useLocation();
  const navigate = useNavigate();
  const session = getSession();
  const notify = useToast();
  const section = location.pathname.split("/")[2] || "overview";
  const validSections = new Set(links.map(([id]) => id));
  const [data, setData] = useState({
    dashboard: null,
    properties: [],
    leases: [],
    maintenance: [],
    invoices: [],
    payments: [],
    documents: [],
    admin: null,
    error: "",
    loading: true,
  });

  const loadData = useCallback(() => {
    let active = true;
    setData((current) => ({ ...current, loading: true, error: "" }));
    const requests = [
      getDashboard(),
      getProperties(),
      getResource("leases"),
      getResource("maintenance"),
      getResource("invoices"),
      getResource("payments"),
      getResource("documents"),
    ];
    if (role === "admin") requests.push(getAdminOverview());

    Promise.allSettled(requests).then((results) => {
      if (!active) return;
      const [dashboard, properties, leases, maintenance, invoices, payments, documents] = results.map(
        (result) => (result.status === "fulfilled" ? result.value : null),
      );
      const admin = role === "admin" ? results[7]?.value : null;
      const failures = results.filter((result) => result.status === "rejected");
      setData({
        dashboard,
        properties: properties || readProperties(),
        leases: leases || [],
        maintenance: maintenance || [],
        invoices: invoices || [],
        payments: payments || [],
        documents: documents || [],
        admin: admin || null,
        error: failures.length
          ? "Some workspace data could not be loaded."
          : "",
        loading: false,
      });
    });
    return () => {
      active = false;
    };
  }, [role]);

  useEffect(() => {
    const timer = window.setTimeout(loadData, 0);
    return () => window.clearTimeout(timer);
  }, [loadData]);

  if (!validSections.has(section)) {
    return <Navigate to={`/${role}/overview`} replace />;
  }

  function signOut() {
    clearSession();
    navigate("/", { replace: true });
  }

  return (
    <div className="dashboard-layout">
      <aside className="dashboard-sidebar">
        <Link className="dashboard-brand" to="/">
          <img src="/proma-brand-assets/proma-logo.svg" alt="PROMA" />
        </Link>
        <div className="dashboard-profile">
          <span>{session?.user.name?.slice(0, 1) || "O"}</span>
          <div>
            <b>{session?.user.name || "Property Owner"}</b>
            <small>{session?.user.role || "owner"} workspace</small>
          </div>
        </div>
        <nav aria-label="Management navigation">
          {links.map(([id, label, icon]) => (
            <NavLink
              key={id}
              to={`/${role}/${id}`}
              className={({ isActive }) => (isActive ? "active" : "")}
            >
              <span aria-hidden="true">{icon === "grid" ? "▦" : "●"}</span>
              {label}
            </NavLink>
          ))}
        </nav>
        <button className="dashboard-signout" onClick={signOut}>
          Sign out
        </button>
      </aside>
      <main className="dashboard-main">
        <header className="dashboard-topbar">
          <div>
            <small>{workspace}</small>
            <b>{session?.user.name || "PROMA"}</b>
          </div>
          <div className="dashboard-topbar-actions">
            {role !== "admin" && (
              <Link
                className="profile-icon"
                to={`/${role}/profile`}
                aria-label="Open profile"
              >
                {session?.user.name?.slice(0, 1).toUpperCase() || "P"}
              </Link>
            )}
          </div>
        </header>
        {data.error && (
          <div className="api-error-note" role="status">
            <span>{data.error}</span>
            <button type="button" onClick={loadData}>
              Retry
            </button>
          </div>
        )}
        {data.loading && (
          <div className="workspace-loading" role="status">
            <span className="loading-spinner" aria-hidden="true" />
            Loading workspace…
          </div>
        )}
        {data.properties.length > 0 && section === "overview" && (
          <div className="property-added-note">
            <b>{data.properties[0].name}</b>
            <span>
              {data.properties[0].address} ·{" "}
              {data.properties[0].units?.length || data.properties[0].units || 1}{" "}
              unit(s)
            </span>
          </div>
        )}
        {section === "profile" ? (
          <ProfilePage role={role} notify={notify} />
        ) : (
          <Component
            page={`${prefix}-${section}`}
            setDialog={() => navigate("/onboarding")}
            notify={notify}
            data={data}
            refresh={loadData}
          />
        )}
      </main>
    </div>
  );
}
