import { Link, NavLink, useLocation, useNavigate } from "react-router-dom";
import { clearSession, getSession } from "../auth.js";
import { OwnerPage } from "../components/owner.jsx";

const links = [
  ["overview", "Overview", "grid"],
  ["properties", "Properties", "building"],
  ["units", "Units", "home"],
  ["leases", "Leases", "file"],
  ["payments", "Payments", "wallet"],
  ["maintenance", "Maintenance", "tool"],
];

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
  const section = location.pathname.split("/")[2] || "overview";
  const ownerSection =
    section === "units" || section === "leases" ? "properties" : section;
  const properties = readProperties();
  const demo = new URLSearchParams(location.search).get("demo") === "true";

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
          {links.map(([id, label, icon]) => (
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
            <small>MANAGEMENT WORKSPACE</small>
            <b>{session?.user.name || "PROMA"}</b>
          </div>
          <Link to="/">Back to website</Link>
        </header>
        {properties.length > 0 && section === "overview" && (
          <div className="property-added-note">
            <b>{properties[0].name}</b>
            <span>
              {properties[0].address} · {properties[0].units || 1} unit(s)
            </span>
          </div>
        )}
        <OwnerPage
          page={`owner-${ownerSection}`}
          setDialog={() => navigate("/onboarding")}
          notify={() => {}}
        />
      </main>
    </div>
  );
}
