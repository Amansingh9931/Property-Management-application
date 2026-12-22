import { useState } from "react";
import { money } from "./data.js";
import { downloadCsv } from "../download.js";
import { updateMaintenance } from "../auth.js";
import {
  Icon,
  PageHeader,
  Metric,
  PanelTitle,
  Activity,
  StatCard,
} from "./shared.jsx";
export function AdminPage({ page, notify, data, refresh }) {
  if (page === "admin-users")
    return <AdminUsersPage notify={notify} data={data?.admin} />;
  if (page === "admin-properties")
    return <AdminPropertiesPage notify={notify} data={data?.admin} />;
  if (page === "admin-payments")
    return <AdminPaymentsPage notify={notify} data={data?.admin} />;
  if (page === "admin-documents")
    return <AdminDocumentsPage notify={notify} data={data?.admin} />;
  if (page === "admin-reports")
    return <AdminReportsPage notify={notify} data={data?.admin} />;
  if (page === "admin-support")
    return (
      <AdminSupportPage
        notify={notify}
        data={data?.admin}
        refresh={refresh}
      />
    );
  return <AdminOverviewPage notify={notify} data={data?.admin} />;
}

export function AdminOverviewPage({ notify, data }) {
  const users = data?.users || [];
  const properties = data?.properties || [];
  const invoices = data?.invoices || [];
  const payments = data?.payments || [];
  const occupiedUnits = properties.flatMap((property) => property.units || [])
    .filter((unit) => unit.status === "Occupied").length;
  const totalUnits = properties.flatMap((property) => property.units || []).length;
  const paid = invoices.filter((invoice) => invoice.paymentStatus === "paid");
  const due = invoices.filter((invoice) => invoice.paymentStatus !== "paid");
  const rentCollected = payments.reduce(
    (total, payment) => total + Number(payment.amount || 0),
    0,
  );
  const outstanding = due.reduce(
    (total, invoice) => total + Number(invoice.amount || 0),
    0,
  );

  function exportSnapshot() {
    downloadCsv(
      "proma-admin-snapshot.csv",
      [
        { key: "metric", label: "Metric" },
        { key: "value", label: "Value" },
      ],
      [
        { metric: "Users", value: users.length },
        { metric: "Owners", value: users.filter((user) => user.role === "owner").length },
        { metric: "Tenants", value: users.filter((user) => user.role === "tenant").length },
        { metric: "Properties", value: properties.length },
        { metric: "Occupied units", value: occupiedUnits },
        { metric: "Total units", value: totalUnits },
        { metric: "Paid invoices", value: paid.length },
        { metric: "Due invoices", value: due.length },
        { metric: "Rent collected", value: rentCollected },
        { metric: "Outstanding dues", value: outstanding },
      ],
    );
    notify("Admin snapshot downloaded.");
  }

  return (
    <div className="dash-page admin-page">
      <PageHeader
        eyebrow="PLATFORM PULSE"
        title="Admin dashboard"
        description="A complete view of owners, tenants, properties, agreements, and payments."
        action={
          <button
            className="outline-button"
            onClick={exportSnapshot}
          >
            <Icon name="download" size={15} /> Export snapshot
          </button>
        }
      />
      <section className="stat-grid admin-stats">
        <StatCard
          icon="users"
          tone="purple"
          label="Active users"
          value={users.length}
          change={`${users.filter((user) => user.role === "owner").length} owners`}
        />
        <StatCard
          icon="building"
          tone="blue"
          label="Live listings"
          value={properties.length}
          change={`${totalUnits} units`}
        />
        <StatCard
          icon="wallet"
          tone="mint"
          label="Rent processed"
          value={money(rentCollected)}
          change={`${paid.length} paid invoices`}
        />
        <StatCard
          icon="wallet"
          tone="peach"
          label="Rent dues"
          value={due.length}
          change={money(outstanding)}
          warning
        />
      </section>
      <section className="admin-overview-grid">
        <article className="panel admin-growth">
          <PanelTitle
            title="Platform growth"
            subtitle="New users and listings · Last 30 days"
          />
          <div className="line-chart">
            <svg viewBox="0 0 600 190" preserveAspectRatio="none">
              <defs>
                <linearGradient id="area" x1="0" x2="0" y1="0" y2="1">
                  <stop offset="0" stopColor="#635bff" stopOpacity=".18" />
                  <stop offset="1" stopColor="#635bff" stopOpacity="0" />
                </linearGradient>
              </defs>
              <path
                d="M0,145 C40,130 55,155 98,125 S155,112 192,119 S240,78 282,96 S336,72 379,81 S420,37 467,62 S515,34 555,42 S580,18 600,26 L600,190 L0,190Z"
                fill="url(#area)"
              />
              <path
                d="M0,145 C40,130 55,155 98,125 S155,112 192,119 S240,78 282,96 S336,72 379,81 S420,37 467,62 S515,34 555,42 S580,18 600,26"
                fill="none"
                stroke="#635bff"
                strokeWidth="3"
              />
            </svg>
            <div>
              <span>Nov 16</span>
              <span>Nov 23</span>
              <span>Nov 30</span>
              <span>Dec 7</span>
              <span>Dec 16</span>
            </div>
          </div>
        </article>
        <article className="panel approval-summary">
          <PanelTitle
            title="Approval queue"
            subtitle="Listings waiting for review"
          />
          <strong>12</strong>
          <p>New listings need a quick look.</p>
          <button
            onClick={() => {
              window.location.hash = "admin-approvals";
            }}
          >
            Review queue <Icon name="arrow" size={15} />
          </button>
        </article>
      </section>
      <section className="panel platform-feed">
        <PanelTitle
          title="What’s happening now"
          subtitle="Live platform events"
        />
        <div className="activity-list">
          <Activity
            tone="mint"
            icon="check"
            title="Listing approved"
            copy="2BHK in Indiranagar is now live"
            time="8m ago"
          />
          <Activity
            tone="purple"
            icon="users"
            title="New owner joined"
            copy="Siddharth Menon added 3 properties"
            time="21m ago"
          />
          <Activity
            tone="peach"
            icon="tool"
            title="Complaint escalated"
            copy="Payment dispute requires review"
            time="47m ago"
          />
        </div>
      </section>
    </div>
  );
}

export function AdminUsersPage({ notify, data }) {
  const [roleFilter, setRoleFilter] = useState("All users");
  const [search, setSearch] = useState("");
  const users = (data?.users || []).filter(
    (user) =>
      (roleFilter === "All users" ||
        user.role === roleFilter.slice(0, -1).toLowerCase()) &&
      `${user.name} ${user.email}`.toLowerCase().includes(search.toLowerCase()),
  );

  function exportUsers() {
    downloadCsv(
      "proma-users.csv",
      [
        { key: "name", label: "Name" },
        { key: "email", label: "Email" },
        { key: "role", label: "Role" },
        { key: "createdAt", label: "Joined" },
      ],
      users,
    );
    notify("User report downloaded.");
  }

  return (
    <div className="dash-page admin-page">
      <PageHeader
        eyebrow="ACCESS CONTROL"
        title="User management"
        description="Review accounts, roles, and account health."
        action={
          <button
            className="button button-primary"
            onClick={() => notify("New admin invitation sent.")}
          >
            <Icon name="plus" size={16} /> Invite admin
          </button>
        }
      />
      <section className="panel data-panel">
        <div className="data-toolbar">
          <div className="table-search">
            <Icon name="search" size={17} />
            <input
              placeholder="Search name, email or ID"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
            />
          </div>
          <select
            className="toolbar-select"
            value={roleFilter}
            onChange={(e) => setRoleFilter(e.target.value)}
          >
            <option>All users</option>
            <option>Owners</option>
            <option>Tenants</option>
            <option>Admins</option>
          </select>
          <button
            className="outline-button"
            onClick={exportUsers}
          >
            <Icon name="download" size={15} /> Export
          </button>
        </div>
        <div className="responsive-table">
          <table>
            <thead>
              <tr>
                <th>USER</th>
                <th>ROLE</th>
                <th>JOINED</th>
                <th>ACTIVITY</th>
                <th>STATUS</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {users.map((user) => (
                <tr key={user.id}>
                  <td>
                    <div className="tenant-cell">
                      <span className="tenant-avatar">
                        {user.name.slice(0, 1).toUpperCase()}
                      </span>
                      <span>
                        <b>{user.name}</b>
                        <small>{user.email}</small>
                      </span>
                    </div>
                  </td>
                  <td>
                    <span className={`role-badge ${user.role}`}>
                      {user.role}
                    </span>
                  </td>
                  <td>{new Date(user.createdAt).toLocaleDateString("en-IN")}</td>
                  <td>Active</td>
                  <td>
                    <span className="table-status active">
                      Active
                    </span>
                  </td>
                  <td>
                    <button
                      className="table-more"
                      onClick={() => notify(`${user.name} account controls opened.`)}
                    >
                      <Icon name="more" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}

export function AdminSupportPage({ notify, data, refresh }) {
  const requests = data?.maintenance || [];

  async function changeStatus(request, status) {
    try {
      await updateMaintenance(request.id, status);
      await refresh?.();
      notify(`Maintenance request marked ${status}.`);
    } catch (error) {
      notify(error.message, "error");
    }
  }

  return (
    <div className="dash-page admin-page">
      <PageHeader
        eyebrow="TRUST & SAFETY"
        title="Customer support"
        description="Handle maintenance requests escalated by property owners."
      />
      <section className="complaint-metrics">
        <Metric value={requests.length} label="All requests" />
        <Metric
          value={requests.filter((request) => request.status === "escalated").length}
          label="Need support"
        />
        <Metric
          value={requests.filter((request) => request.status === "resolved").length}
          label="Resolved"
        />
      </section>
      <section className="panel complaint-table">
        <div className="data-toolbar">
          <div>
            <h2>Maintenance support queue</h2>
            <p>Tenant requests escalated by owners</p>
          </div>
        </div>
        <div className="responsive-table">
          <table>
            <thead>
              <tr>
                <th>REQUEST</th>
                <th>TENANT / OWNER</th>
                <th>CATEGORY</th>
                <th>PRIORITY</th>
                <th>STATUS</th>
                <th>ACTION</th>
              </tr>
            </thead>
            <tbody>
              {requests.map((request) => (
                <tr key={request.id}>
                  <td>
                    <b>{request.description}</b>
                    {request.photos?.[0] && (
                      <img src={request.photos[0]} alt="Reported issue" style={{ maxWidth: 180 }} />
                    )}
                  </td>
                  <td>
                    {request.tenant?.name}
                    <small>{request.unit?.property?.owner?.name}</small>
                  </td>
                  <td>{request.category}</td>
                  <td>
                    <span className={`priority ${request.priority.toLowerCase()}`}>
                      {request.priority}
                    </span>
                  </td>
                  <td>
                    <span className="table-status">{request.status}</span>
                  </td>
                  <td>
                    {request.status !== "resolved" && (
                      <>
                        <button
                          className="outline-button"
                          onClick={() => changeStatus(request, "assigned")}
                        >
                          Assign
                        </button>
                        <button
                          className="outline-button"
                          onClick={() => changeStatus(request, "resolved")}
                        >
                          Resolve
                        </button>
                      </>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}

export function AdminPropertiesPage({ notify, data }) {
  const properties = data?.properties || [];
  const rows = properties.flatMap((property) =>
    (property.units || []).map((unit) => ({
      property: property.name,
      address: property.address,
      owner: property.owner?.name,
      unit: unit.number,
      status: unit.status,
      tenant: unit.leases?.[0]?.tenant?.name || "Vacant",
      tenantEmail: unit.leases?.[0]?.tenant?.email || "",
      leaseStart: unit.leases?.[0]?.start || "",
      leaseEnd: unit.leases?.[0]?.end || "",
    })),
  );

  function exportProperties() {
    downloadCsv(
      "proma-properties-occupancy.csv",
      [
        { key: "property", label: "Property" },
        { key: "address", label: "Address" },
        { key: "owner", label: "Owner" },
        { key: "unit", label: "Unit" },
        { key: "status", label: "Status" },
        { key: "tenant", label: "Tenant" },
        { key: "tenantEmail", label: "Tenant email" },
        { key: "leaseStart", label: "Lease start" },
        { key: "leaseEnd", label: "Lease end" },
      ],
      rows,
    );
    notify("Property and occupancy report downloaded.");
  }

  return (
    <div className="dash-page admin-page">
      <PageHeader
        eyebrow="PROPERTY REGISTER"
        title="Properties & occupants"
        description="See every property, owner, unit, tenant, and lease date."
        action={
          <button className="outline-button" onClick={exportProperties}>
            <Icon name="download" size={15} /> Download report
          </button>
        }
      />
      <section className="panel data-panel">
        <div className="responsive-table">
          <table>
            <thead>
              <tr>
                <th>PROPERTY / OWNER</th>
                <th>UNIT</th>
                <th>STATUS</th>
                <th>CURRENT TENANT</th>
                <th>LEASE PERIOD</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((row, index) => (
                <tr key={`${row.property}-${row.unit}-${index}`}>
                  <td>
                    <b>{row.property}</b>
                    <small>{row.address} · {row.owner}</small>
                  </td>
                  <td>{row.unit}</td>
                  <td>
                    <span className={`table-status ${row.status.toLowerCase()}`}>
                      {row.status}
                    </span>
                  </td>
                  <td>
                    <b>{row.tenant}</b>
                    {row.tenantEmail && <small>{row.tenantEmail}</small>}
                  </td>
                  <td>
                    {row.leaseStart
                      ? `${new Date(row.leaseStart).toLocaleDateString("en-IN")} – ${new Date(row.leaseEnd).toLocaleDateString("en-IN")}`
                      : "No active lease"}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}

export function AdminPaymentsPage({ notify, data }) {
  const invoices = data?.invoices || [];
  const rows = invoices.map((invoice) => ({
    invoice: invoice.id,
    tenant: invoice.lease?.tenant?.name,
    tenantEmail: invoice.lease?.tenant?.email,
    property: invoice.lease?.unit?.property?.name,
    unit: invoice.lease?.unit?.number,
    amount: Number(invoice.amount || 0),
    dueDate: invoice.dueDate,
    status: invoice.paymentStatus,
    paidDate: invoice.payments?.[0]?.createdAt || "",
  }));

  function exportPayments() {
    downloadCsv(
      "proma-rent-payments.csv",
      [
        { key: "invoice", label: "Invoice" },
        { key: "tenant", label: "Tenant" },
        { key: "tenantEmail", label: "Tenant email" },
        { key: "property", label: "Property" },
        { key: "unit", label: "Unit" },
        { key: "amount", label: "Amount" },
        { key: "dueDate", label: "Due date" },
        { key: "status", label: "Payment status" },
        { key: "paidDate", label: "Paid date" },
      ],
      rows,
    );
    notify("Rent and dues report downloaded.");
  }

  return (
    <div className="dash-page admin-page">
      <PageHeader
        eyebrow="PAYMENT REGISTER"
        title="Rent & dues"
        description="Review due dates, payment status, tenants, properties, and paid dates."
        action={
          <button className="outline-button" onClick={exportPayments}>
            <Icon name="download" size={15} /> Download report
          </button>
        }
      />
      <section className="panel data-panel">
        <div className="responsive-table">
          <table>
            <thead>
              <tr>
                <th>TENANT / PROPERTY</th>
                <th>UNIT</th>
                <th>AMOUNT</th>
                <th>DUE DATE</th>
                <th>STATUS</th>
                <th>PAID DATE</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((row) => (
                <tr key={row.invoice}>
                  <td>
                    <b>{row.tenant}</b>
                    <small>{row.property}</small>
                  </td>
                  <td>{row.unit}</td>
                  <td>{money(row.amount)}</td>
                  <td>{new Date(row.dueDate).toLocaleDateString("en-IN")}</td>
                  <td>
                    <span className={`table-status ${row.status}`}>
                      {row.status}
                    </span>
                  </td>
                  <td>
                    {row.paidDate
                      ? new Date(row.paidDate).toLocaleDateString("en-IN")
                      : "—"}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}

export function AdminDocumentsPage({ notify, data }) {
  const leases = data?.leases || [];
  const documents = data?.documents || [];
  const rows = [
    ...leases.map((lease) => ({
      name: `Lease agreement · ${lease.unit?.number || lease.unitId}`,
      type: "Rental agreement",
      owner: lease.unit?.property?.owner?.name,
      tenant: lease.tenant?.name,
      property: lease.unit?.property?.name,
      start: lease.start,
      end: lease.end,
      status: lease.status,
    })),
    ...documents.map((document) => ({
      name: document.type,
      type: document.type,
      owner: document.ownerRef,
      tenant: "",
      property: "",
      start: document.createdAt,
      end: "",
      status: `Version ${document.version}`,
    })),
  ];

  function exportDocuments() {
    downloadCsv(
      "proma-agreements-documents.csv",
      [
        { key: "name", label: "Document" },
        { key: "type", label: "Type" },
        { key: "owner", label: "Owner" },
        { key: "tenant", label: "Tenant" },
        { key: "property", label: "Property" },
        { key: "start", label: "Start date" },
        { key: "end", label: "End date" },
        { key: "status", label: "Status" },
      ],
      rows,
    );
    notify("Agreement and document report downloaded.");
  }

  return (
    <div className="dash-page admin-page">
      <PageHeader
        eyebrow="DOCUMENT REGISTER"
        title="Agreements & documents"
        description="Review rental agreements, owners, tenants, properties, and dates."
        action={
          <button className="outline-button" onClick={exportDocuments}>
            <Icon name="download" size={15} /> Download report
          </button>
        }
      />
      <section className="panel data-panel">
        <div className="responsive-table">
          <table>
            <thead>
              <tr>
                <th>DOCUMENT</th>
                <th>OWNER / TENANT</th>
                <th>PROPERTY</th>
                <th>DATES</th>
                <th>STATUS</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((row, index) => (
                <tr key={`${row.name}-${index}`}>
                  <td><b>{row.name}</b><small>{row.type}</small></td>
                  <td>{row.owner}<small>{row.tenant}</small></td>
                  <td>{row.property || "—"}</td>
                  <td>
                    {row.start
                      ? new Date(row.start).toLocaleDateString("en-IN")
                      : "—"}
                    {row.end ? ` – ${new Date(row.end).toLocaleDateString("en-IN")}` : ""}
                  </td>
                  <td><span className="table-status active">{row.status}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}

export function AdminReportsPage({ notify, data }) {
  const properties = data?.properties || [];
  const users = data?.users || [];
  const invoices = data?.invoices || [];
  const leases = data?.leases || [];

  function downloadReport(name, columns, rows) {
    downloadCsv(name, columns, rows);
    notify(`${name} downloaded.`);
  }

  return (
    <div className="dash-page admin-page">
      <PageHeader
        eyebrow="REPORT CENTER"
        title="Download reports"
        description={`Generate dated CSV reports from the latest platform data. Updated ${data?.generatedAt ? new Date(data.generatedAt).toLocaleString("en-IN") : "now"}.`}
      />
      <section className="report-grid">
        <article className="panel">
          <PanelTitle title="Users report" subtitle="Owners, tenants, admins, and join dates" />
          <button className="outline-button" onClick={() =>
            downloadReport("proma-users-report.csv",
              [{ key: "name", label: "Name" }, { key: "email", label: "Email" }, { key: "role", label: "Role" }, { key: "createdAt", label: "Joined" }],
              users)
          }>
            <Icon name="download" size={15} /> Download CSV
          </button>
        </article>
        <article className="panel">
          <PanelTitle title="Occupancy report" subtitle="Properties, units, occupants, and lease dates" />
          <button className="outline-button" onClick={() =>
            downloadReport("proma-occupancy-report.csv",
              [{ key: "property", label: "Property" }, { key: "owner", label: "Owner" }, { key: "unit", label: "Unit" }, { key: "status", label: "Status" }, { key: "tenant", label: "Tenant" }],
              properties.flatMap((property) => (property.units || []).map((unit) => ({
                property: property.name,
                owner: property.owner?.name,
                unit: unit.number,
                status: unit.status,
                tenant: unit.leases?.[0]?.tenant?.name || "Vacant",
              }))))
          }>
            <Icon name="download" size={15} /> Download CSV
          </button>
        </article>
        <article className="panel">
          <PanelTitle title="Payment report" subtitle="Due dates, paid dates, and outstanding invoices" />
          <button className="outline-button" onClick={() =>
            downloadReport("proma-payment-report.csv",
              [{ key: "invoice", label: "Invoice" }, { key: "tenant", label: "Tenant" }, { key: "amount", label: "Amount" }, { key: "dueDate", label: "Due date" }, { key: "status", label: "Status" }],
              invoices.map((invoice) => ({
                invoice: invoice.id,
                tenant: invoice.lease?.tenant?.name,
                amount: Number(invoice.amount || 0),
                dueDate: invoice.dueDate,
                status: invoice.paymentStatus,
              })))
          }>
            <Icon name="download" size={15} /> Download CSV
          </button>
        </article>
        <article className="panel">
          <PanelTitle title="Agreement report" subtitle="Tenant, owner, property, and agreement dates" />
          <button className="outline-button" onClick={() =>
            downloadReport("proma-agreement-report.csv",
              [{ key: "tenant", label: "Tenant" }, { key: "owner", label: "Owner" }, { key: "property", label: "Property" }, { key: "unit", label: "Unit" }, { key: "start", label: "Start" }, { key: "end", label: "End" }],
              leases.map((lease) => ({
                tenant: lease.tenant?.name,
                owner: lease.unit?.property?.owner?.name,
                property: lease.unit?.property?.name,
                unit: lease.unit?.number,
                start: lease.start,
                end: lease.end,
              })))
          }>
            <Icon name="download" size={15} /> Download CSV
          </button>
        </article>
      </section>
    </div>
  );
}
