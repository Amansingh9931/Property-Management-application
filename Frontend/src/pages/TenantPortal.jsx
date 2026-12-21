import { Link, useLocation, useNavigate } from "react-router-dom";
import { clearSession, getSession } from "../auth.js";
import { TenantPage } from "../components/tenant.jsx";
import { useToast } from "../components/useToast.js";

const links = [
  ["lease", "My lease"],
  ["payments", "Pay rent"],
  ["complaints", "Maintenance"],
  ["documents", "Documents"],
  ["notices", "Notices"],
];

export default function TenantPortal() {
  const location = useLocation();
  const navigate = useNavigate();
  const session = getSession();
  const notify = useToast();
  const section = location.pathname.split("/")[2] || "lease";

  function signOut() {
    clearSession();
    navigate("/", { replace: true });
  }

  return (
    <div className="portal-layout">
      <aside className="portal-sidebar">
        <Link className="dashboard-brand" to="/">
          <img src="/proma-brand-assets/proma-logo.svg" alt="PROMA" />
        </Link>
        <p>{session?.user.name || "Tenant"} · Tenant portal</p>
        <nav>
          {links.map(([id, label]) => (
            <Link
              key={id}
              className={section === id ? "active" : ""}
              to={`/tenant/${id}`}
            >
              {label}
            </Link>
          ))}
        </nav>
        <button onClick={signOut}>Sign out</button>
      </aside>
      <main className="portal-main">
        <header className="portal-topbar">
          <span>Tenant workspace</span>
          <Link to="/">Back to website</Link>
        </header>
        <TenantPage page={`tenant-${section}`} notify={notify} />
      </main>
    </div>
  );
}
