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
  getDashboard,
  getProperties,
  getResource,
  getSession,
} from "../auth.js";
import { AdminPage } from "../components/admin.jsx";
import { OwnerPage } from "../components/owner.jsx";
import { adminNav } from "../components/data.js";
import { useToast } from "../components/useToast.js";

const ownerLinks = [
  ["overview", "Overview", "grid"],
  ["properties", "Properties", "building"],
  ["units", "Units", "home"],
  ["leases", "Leases", "file"],
  ["payments", "Payments", "wallet"],
  ["maintenance", "Maintenance", "tool"],
  ["tenants", "Tenants", "users"],
  ["reports", "Reports", "chart"],
  ["documents", "Document vault", "folder"],
];

const adminLinks = adminNav.map(([id, label, icon]) => [
  id.replace(/^admin-/, ""),
  label,
  icon,
]);

const roleViews = {
  owner: {
    Component: OwnerPage,
    links: ownerLinks,
    prefix: "owner",
    workspace: "MANAGEMENT WORKSPACE",
  },
  admin: {
    Component: AdminPage,
    links: adminLinks,
    prefix: "admin",
    workspace: "PLATFORM ADMINISTRATION",
  },
};

function readProperties() {
  try {
    return JSON.parse(localStorage.getItem("properties") || "[]");
  } catch {
    return [];
  }
}

export default function DashboardLayout() {
  const location = useLocation();
  const navigate = useNavigate();
  const session = getSession();
  const notify = useToast();
  const section = location.pathname.split("/")[2] || "overview";
  const role = session?.user.role;
  const roleView = roleViews[role] || roleViews.owner;
  const validSections = new Set(roleView.links.map(([id]) => id));
  const [data, setData] = useState({
    dashboard: null,
    properties: [],
    leases: [],
    maintenance: [],
    error: "",
    loading: true,
  });
  const demo = new URLSearchParams(location.search).get("demo") === "true";

  const loadData = useCallback(() => {
    let active = true;
    setData((current) => ({ ...current, loading: true, error: "" }));
    Promise.allSettled([
      getDashboard(),
      getProperties(),
      getResource("leases"),
      getResource("maintenance"),
    ]).then((results) => {
      if (!active) return;
      const [dashboard, properties, leases, maintenance] = results.map(
        (result) => (result.status === "fulfilled" ? result.value : null),
      );
      const failures = results.filter((result) => result.status === "rejected");
      setData({
        dashboard,
        properties: properties || readProperties(),
        leases: leases || [],
        maintenance: maintenance || [],
        error: failures.length
          ? "Some workspace data could not be loaded."
          : "",
        loading: false,
      });
    });
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    const timer = window.setTimeout(loadData, 0);
    return () => window.clearTimeout(timer);
  }, [loadData]);

  if (!validSections.has(section)) {
    return <Navigate to="/app/overview" replace />;
  }

  function signOut() {
    clearSession();
    navigate("/", { replace: true });
  }

  return (
    <div className="dashboard-layout">
      {demo && (
        <div className="demo-banner">
          Viewing Demo Workspace — Sign up to save your own properties.
        </div>
      )}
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
          {roleView.links.map(([id, label, icon]) => (
            <NavLink
              key={id}
              to={`/app/${id}`}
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
            <small>{roleView.workspace}</small>
            <b>{session?.user.name || "PROMA"}</b>
          </div>
          <Link to="/">Back to website</Link>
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
        <roleView.Component
          page={`${roleView.prefix}-${section}`}
          setDialog={() => navigate("/onboarding")}
          notify={notify}
          data={data}
        />
      </main>
    </div>
  );
}
