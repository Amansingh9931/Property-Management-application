import { useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import {
  clearSession,
  getResource,
  getSession,
} from "../../auth.js";
import { TenantPage } from "../../components/tenant.jsx";
import { useToast } from "../../components/useToast.js";
import ProfilePage from "../shared/ProfilePage.jsx";

const links = [
  ["lease", "My lease"],
  ["payments", "Pay rent"],
  ["complaints", "Maintenance"],
  ["documents", "Documents"],
  ["notices", "Notices"],
  ["profile", "Profile"],
];

export default function TenantDashboard() {
  const location = useLocation();
  const navigate = useNavigate();
  const session = getSession();
  const notify = useToast();
  const section = location.pathname.split("/")[2] || "lease";
  const [data, setData] = useState({
    leases: [],
    invoices: [],
    payments: [],
    documents: [],
    maintenance: [],
  });

  useEffect(() => {
    let active = true;
    Promise.allSettled([
      getResource("leases"),
      getResource("invoices"),
      getResource("payments"),
      getResource("documents"),
      getResource("maintenance"),
    ]).then((results) => {
      if (!active) return;
      const [leases, invoices, payments, documents, maintenance] = results.map((result) =>
        result.status === "fulfilled" ? result.value : [],
      );
      const tenantLeases = leases.filter(
        (lease) => lease.tenantId === session?.user.id,
      );
      const leaseIds = new Set(tenantLeases.map((lease) => lease.id));
      const tenantInvoices = invoices.filter((invoice) =>
        leaseIds.has(invoice.leaseId),
      );
      const invoiceIds = new Set(tenantInvoices.map((invoice) => invoice.id));
      const tenantPayments = payments.filter((payment) =>
        invoiceIds.has(payment.invoiceId),
      );
      setData({
        leases: tenantLeases,
        invoices: tenantInvoices.map((invoice) => ({
          ...invoice,
          payments: tenantPayments.filter(
            (payment) => payment.invoiceId === invoice.id,
          ),
        })),
        payments: tenantPayments,
        documents: documents.filter(
          (document) => document.ownerRef === session?.user.id,
        ),
        maintenance,
      });
    });
    return () => {
      active = false;
    };
  }, [session?.user.id]);

  async function refreshMaintenance() {
    const maintenance = await getResource("maintenance");
    setData((current) => ({ ...current, maintenance }));
  }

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
          <div className="dashboard-topbar-actions">
            <Link
              className="profile-icon"
              to="/tenant/profile"
              aria-label="Open profile"
            >
              {session?.user.name?.slice(0, 1).toUpperCase() || "T"}
            </Link>
          </div>
        </header>
        {section === "profile" ? (
          <ProfilePage role="tenant" notify={notify} />
        ) : (
          <TenantPage
            page={`tenant-${section}`}
            notify={notify}
            data={data}
            onMaintenanceCreated={refreshMaintenance}
          />
        )}
      </main>
    </div>
  );
}
