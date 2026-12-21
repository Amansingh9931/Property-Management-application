import { useState } from "react";
import { dateNow, money } from "./data.js";
import {
  Icon,
  PageHeader,
  StatCard,
  PanelTitle,
  Legend,
  Activity,
  UnitRow,
  Insight,
  Vendor,
} from "./shared.jsx";
export function OwnerPage({ page, setDialog, notify, data }) {
  if (page === "owner-properties")
    return (
      <OwnerProperties
        setDialog={setDialog}
        notify={notify}
        properties={data?.properties}
      />
    );
  if (page === "owner-units")
    return <UnitsPage properties={data?.properties} notify={notify} />;
  if (page === "owner-leases")
    return <LeasesPage leases={data?.leases} notify={notify} />;
  if (page === "owner-tenants") return <TenantsPage notify={notify} />;
  if (page === "owner-payments")
    return <PaymentsPage setDialog={setDialog} notify={notify} />;
  if (page === "owner-maintenance")
    return <MaintenancePage setDialog={setDialog} notify={notify} />;
  if (page === "owner-reports") return <ReportsPage notify={notify} />;
  if (page === "owner-documents") return <DocumentVaultPage notify={notify} />;
  return (
    <OwnerOverview
      setDialog={setDialog}
      notify={notify}
      dashboard={data?.dashboard}
    />
  );
}

export function OwnerOverview({ setDialog, notify, dashboard }) {
  const metrics = dashboard || {
    properties: 4,
    occupancyRate: 87.5,
    rentCollected: 246000,
    outstandingDues: 25000,
  };
  return (
    <div className="dash-page">
      <PageHeader
        eyebrow="TUESDAY, 16 DECEMBER"
        title={
          <>
            Good morning, Aman <span className="wave">👋</span>
          </>
        }
        description="Here’s what’s happening across your properties."
        action={
          <button
            className="button button-primary"
            onClick={() => setDialog("property")}
          >
            <Icon name="plus" size={16} /> Add property
          </button>
        }
      />
      <section className="stat-grid">
        <StatCard
          icon="building"
          tone="purple"
          label="Total properties"
          value={metrics.properties}
          change="1"
        />
        <StatCard
          icon="home"
          tone="mint"
          label="Occupancy rate"
          value={`${Number(metrics.occupancyRate || 0).toFixed(1)}%`}
          change="4.2%"
        />
        <StatCard
          icon="wallet"
          tone="blue"
          label="Rent collected"
          value={money(metrics.rentCollected, true)}
          change="12.5%"
        />
        <StatCard
          icon="calendar"
          tone="peach"
          label="Outstanding dues"
          value={money(metrics.outstandingDues)}
          change="1 overdue"
          warning
        />
      </section>
      <section className="dashboard-two-col">
        <article className="panel collection-card">
          <PanelTitle
            title="Rent collection"
            subtitle={dateNow}
            action="View report"
          />
          <div className="collection-content">
            <div className="donut-chart">
              <div>
                <b>76%</b>
                <small>collected</small>
              </div>
            </div>
            <div className="collection-legend">
              <Legend color="violet" label="Collected" amount="₹2,46,000" />
              <Legend color="yellow" label="Pending" amount="₹52,000" />
              <Legend color="coral" label="Overdue" amount="₹25,000" />
              <div className="legend-total">
                <span>Expected this month</span>
                <b>₹3,23,000</b>
              </div>
            </div>
          </div>
        </article>
        <article className="panel activity-card">
          <PanelTitle
            title="Recent activity"
            subtitle="Latest updates from your portfolio"
            action="View all"
          />
          <div className="activity-list">
            <Activity
              tone="mint"
              icon="wallet"
              title="Rent received"
              copy="Priya Sharma paid rent for A-101"
              time="2h ago"
            />
            <Activity
              tone="purple"
              icon="file"
              title="Lease signed"
              copy="Arjun Mehta accepted the lease for A-102"
              time="5h ago"
            />
            <Activity
              tone="peach"
              icon="tool"
              title="Maintenance request"
              copy="New request from Karan Patel in B-201"
              time="1d ago"
            />
          </div>
        </article>
      </section>
      <section className="panel units-panel">
        <PanelTitle
          title="Units overview"
          subtitle="Quick view of your units and rent status"
          action="Manage units"
        />
        <div className="responsive-table">
          <table>
            <thead>
              <tr>
                <th>UNIT</th>
                <th>TENANT</th>
                <th>MONTHLY RENT</th>
                <th>PAYMENT STATUS</th>
                <th>DUE DATE</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              <UnitRow
                unit="A-101"
                tenant="Priya Sharma"
                initials="PS"
                rent="₹28,000"
                status="Paid"
                date="Dec 5, 2026"
              />
              <UnitRow
                unit="A-102"
                tenant="Arjun Mehta"
                initials="AM"
                rent="₹32,000"
                status="Due soon"
                date="Dec 18, 2026"
              />
              <UnitRow
                unit="A-103"
                tenant="Vacant"
                initials="+"
                rent="₹30,000"
                status="Vacant"
                date="Ready to lease"
              />
              <UnitRow
                unit="B-201"
                tenant="Karan Patel"
                initials="KP"
                rent="₹25,000"
                status="Overdue"
                date="Due Dec 10, 2026"
              />
            </tbody>
          </table>
        </div>
      </section>
      <section className="panel attention-panel">
        <PanelTitle
          title={
            <>
              Maintenance requests <span className="count-badge">3</span>
            </>
          }
          subtitle="Requests that need your attention"
          action="View all requests"
        />
        {[
          [
            "Water leakage in kitchen",
            "A-102 · Arjun Mehta",
            "Today, 10:32 AM",
            "High",
            "Assigned",
          ],
          [
            "AC service required",
            "B-201 · Karan Patel",
            "Yesterday, 4:15 PM",
            "Medium",
            "In progress",
          ],
          [
            "Replace corridor light",
            "Common area",
            "Dec 12, 11:40 AM",
            "Low",
            "Submitted",
          ],
        ].map(([title, unit, time, priority, status]) => (
          <div className="attention-row" key={title}>
            <span className="attention-icon">
              <Icon name="tool" size={17} />
            </span>
            <div>
              <b>{title}</b>
              <small>
                {unit}
                <i>·</i>
                {time}
              </small>
            </div>
            <span className={`priority ${priority.toLowerCase()}`}>
              {priority}
            </span>
            <span className="gray-status">{status}</span>
            <button onClick={() => notify(`${title} options opened.`)}>
              <Icon name="more" size={18} />
            </button>
          </div>
        ))}
      </section>
    </div>
  );
}

export function UnitsPage({ properties = [], notify }) {
  const [search, setSearch] = useState("");
  const units = properties.flatMap((property) =>
    (property.units || []).map((unit) => ({
      ...unit,
      propertyName: property.name,
    })),
  );
  const filteredUnits = units.filter((unit) =>
    `${unit.number} ${unit.propertyName} ${unit.status}`
      .toLowerCase()
      .includes(search.toLowerCase()),
  );
  return (
    <div className="dash-page">
      <PageHeader
        eyebrow="PORTFOLIO"
        title="Units"
        description="See every unit, its rent, and current availability."
      />
      <section className="panel units-panel">
        <PanelTitle
          title="Unit inventory"
          subtitle={`${units.length} unit(s) from your database`}
          action="Export list"
        />
        <div className="data-toolbar">
          <div className="table-search">
            <Icon name="search" size={17} />
            <input
              aria-label="Search units"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search unit, property, or status"
            />
          </div>
        </div>
        <div className="responsive-table">
          <table>
            <thead>
              <tr>
                <th>UNIT</th>
                <th>PROPERTY</th>
                <th>MONTHLY RENT</th>
                <th>STATUS</th>
                <th>DEPOSIT</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {filteredUnits.map((unit) => (
                <tr key={unit.id}>
                  <td><b>{unit.number}</b></td>
                  <td>{unit.propertyName}</td>
                  <td>{money(Number(unit.rent))}</td>
                  <td>
                    <span className={`table-status ${unit.status.toLowerCase().replace(" ", "-")}`}>
                      {unit.status}
                    </span>
                  </td>
                  <td>{money(Number(unit.deposit))}</td>
                  <td>
                    <button className="table-more" onClick={() => notify(`${unit.number} details opened.`)}>
                      <Icon name="more" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {!filteredUnits.length && (
          <div className="empty-state">
            {units.length ? "No units match your search." : "No units have been added yet."}
          </div>
        )}
      </section>
    </div>
  );
}

export function LeasesPage({ leases = [], notify }) {
  const [status, setStatus] = useState("all");
  const filteredLeases = leases.filter(
    (lease) => status === "all" || lease.status === status,
  );
  return (
    <div className="dash-page">
      <PageHeader
        eyebrow="TENANCY"
        title="Leases"
        description="Track lease dates, rent, deposits, and acceptance status."
      />
      <div className="data-toolbar">
        <label className="filter-select">
          Status
          <select value={status} onChange={(event) => setStatus(event.target.value)}>
            <option value="all">All leases</option>
            <option value="active">Active</option>
            <option value="pending">Pending</option>
            <option value="terminated">Terminated</option>
          </select>
        </label>
      </div>
      <section className="panel units-panel">
        <PanelTitle
          title="Lease register"
          subtitle={`${leases.length} lease(s) from your database`}
          action="Create lease"
        />
        <div className="responsive-table">
          <table>
            <thead>
              <tr>
                <th>LEASE</th>
                <th>START</th>
                <th>END</th>
                <th>RENT</th>
                <th>DEPOSIT</th>
                <th>STATUS</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {filteredLeases.map((lease) => (
                <tr key={lease.id}>
                  <td><b>{lease.id.slice(-8).toUpperCase()}</b></td>
                  <td>{new Date(lease.start).toLocaleDateString("en-IN")}</td>
                  <td>{new Date(lease.end).toLocaleDateString("en-IN")}</td>
                  <td>{money(Number(lease.rent))}</td>
                  <td>{money(Number(lease.deposit))}</td>
                  <td>
                    <span className={`table-status ${lease.status.toLowerCase()}`}>
                      {lease.status}
                    </span>
                  </td>
                  <td>
                    <button className="table-more" onClick={() => notify("Lease details opened.")}>
                      <Icon name="more" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {!filteredLeases.length && (
          <div className="empty-state">
            {leases.length ? "No leases match this status." : "No leases have been created yet."}
          </div>
        )}
      </section>
    </div>
  );
}

export function OwnerProperties({ setDialog, notify, properties = [] }) {
  const fallback = [
    ["Maple Residency", "Indiranagar, Bengaluru", "8 units", "7 occupied", "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=900&q=85"],
    ["The Grove Apartments", "Koramangala, Bengaluru", "6 units", "5 occupied", "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=900&q=85"],
    ["Cedar House", "Whitefield, Bengaluru", "4 units", "3 occupied", "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=900&q=85"],
  ];
  const managed = properties.length
    ? properties.map((property) => [
        property.name,
        property.address,
        `${property.units?.length || 0} units`,
        `${property.units?.filter((unit) => unit.status === "Occupied").length || 0} occupied`,
        property.photos?.[0] || "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=900&q=85",
      ])
    : fallback;
  return (
    <div className="dash-page">
      <PageHeader
        eyebrow="PORTFOLIO"
        title="Properties & units"
        description="Manage your homes, occupancy, and availability."
        action={
          <button
            className="button button-primary"
            onClick={() => setDialog("property")}
          >
            <Icon name="plus" size={16} /> Add property
          </button>
        }
      />
      <div className="portfolio-summary">
        <span>
          <Icon name="building" /> <b>4 properties</b>
        </span>
        <span>
          <Icon name="home" /> <b>18 units</b>
        </span>
        <span>
          <Icon name="check" /> <b>15 occupied</b>
        </span>
        <span className="available">
          <Icon name="calendar" /> <b>3 available</b>
        </span>
      </div>
      <section className="property-manage-grid">
        {managed.map(([name, location, units, occupied, image]) => (
          <article className="managed-property" key={name}>
            <img src={image} alt="" />
            <div className="managed-copy">
              <span className="property-more">
                <button onClick={() => notify(`${name} edit panel opened.`)}>
                  <Icon name="more" />
                </button>
              </span>
              <p>{location}</p>
              <h2>{name}</h2>
              <div>
                <span>
                  <Icon name="home" size={15} />
                  {units}
                </span>
                <span className="occupied-dot">{occupied}</span>
              </div>
            </div>
            <footer>
              <button onClick={() => setDialog("unit")}>+ Add unit</button>
              <button onClick={() => notify(`${name} details opened.`)}>
                Manage <Icon name="arrow" size={15} />
              </button>
            </footer>
          </article>
        ))}
      </section>
      <section className="panel units-panel">
        <PanelTitle
          title="All units"
          subtitle="18 units across 4 properties"
          action="Export list"
        />
        <div className="responsive-table">
          <table>
            <thead>
              <tr>
                <th>UNIT</th>
                <th>PROPERTY</th>
                <th>RENT</th>
                <th>OCCUPANCY</th>
                <th>LEASE ENDS</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              <UnitRow
                unit="A-101"
                tenant="Maple Residency"
                initials="MR"
                rent="₹28,000"
                status="Paid"
                date="31 Dec, 2026"
              />
              <UnitRow
                unit="A-103"
                tenant="Maple Residency"
                initials="+"
                rent="₹30,000"
                status="Vacant"
                date="—"
              />
              <UnitRow
                unit="2B"
                tenant="The Grove Apartments"
                initials="TG"
                rent="₹42,000"
                status="Due soon"
                date="14 Feb, 2027"
              />
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}

export function TenantsPage({ notify }) {
  const [search, setSearch] = useState("");
  const tenants = [
    [
      "Priya Sharma",
      "PS",
      "A-101",
      "Maple Residency",
      "31 Dec, 2026",
      "Active",
      "pri***@gmail.com",
    ],
    [
      "Arjun Mehta",
      "AM",
      "A-102",
      "Maple Residency",
      "14 Feb, 2027",
      "Active",
      "arj***@gmail.com",
    ],
    [
      "Karan Patel",
      "KP",
      "B-201",
      "The Grove Apartments",
      "10 Jan, 2027",
      "Overdue",
      "kar***@gmail.com",
    ],
    [
      "Mira Jain",
      "MJ",
      "2A",
      "The Grove Apartments",
      "28 Dec, 2026",
      "Expiring",
      "mir***@gmail.com",
    ],
  ];
  const filtered = tenants.filter((tenant) =>
    tenant.join(" ").toLowerCase().includes(search.toLowerCase()),
  );
  return (
    <div className="dash-page">
      <PageHeader
        eyebrow="PEOPLE"
        title="Tenants"
        description="Keep track of your tenants, their leases, and documents."
        action={
          <button
            className="button button-primary"
            onClick={() => notify("Invite link copied to clipboard.")}
          >
            <Icon name="plus" size={16} /> Invite tenant
          </button>
        }
      />
      <section className="tenant-insights">
        <Insight icon="users" tone="blue" value="15" label="Active tenants" />
        <Insight
          icon="calendar"
          tone="peach"
          value="3"
          label="Leases expiring soon"
        />
        <Insight
          icon="folder"
          tone="purple"
          value="2"
          label="Documents need review"
        />
      </section>
      <section className="panel data-panel">
        <div className="data-toolbar">
          <div className="table-search">
            <Icon name="search" size={17} />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search tenants"
            />
          </div>
          <button className="outline-button">
            <Icon name="filter" size={15} /> Filter
          </button>
          <button
            className="outline-button"
            onClick={() => notify("Tenant list CSV downloaded.")}
          >
            <Icon name="download" size={15} /> Export
          </button>
        </div>
        <div className="responsive-table">
          <table>
            <thead>
              <tr>
                <th>TENANT</th>
                <th>UNIT</th>
                <th>LEASE END</th>
                <th>STATUS</th>
                <th>DOCUMENTS</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {filtered.map(
                ([name, initials, unit, property, end, status, email]) => (
                  <tr key={name}>
                    <td>
                      <div className="tenant-cell">
                        <span className="tenant-avatar">{initials}</span>
                        <span>
                          <b>{name}</b>
                          <small>{email}</small>
                        </span>
                      </div>
                    </td>
                    <td>
                      <b>{unit}</b>
                      <small>{property}</small>
                    </td>
                    <td>{end}</td>
                    <td>
                      <span className={`table-status ${status.toLowerCase()}`}>
                        {status}
                      </span>
                    </td>
                    <td>
                      <span className="document-mini">
                        <Icon name="file" size={15} /> 3 files
                      </span>
                    </td>
                    <td>
                      <button
                        className="table-more"
                        onClick={() => notify(`${name} profile opened.`)}
                      >
                        <Icon name="more" />
                      </button>
                    </td>
                  </tr>
                ),
              )}
            </tbody>
          </table>
        </div>
        <footer className="table-footer">
          Showing {filtered.length} of 15 tenants{" "}
          <div>
            <button>‹</button>
            <b>1</b>
            <button>2</button>
            <button>3</button>
            <button>›</button>
          </div>
        </footer>
      </section>
    </div>
  );
}

export function PaymentsPage({ setDialog, notify }) {
  return (
    <div className="dash-page">
      <PageHeader
        eyebrow="MONEY"
        title="Rent & payments"
        description="A clear view of every payment, due date, and receipt."
        action={
          <button
            className="button button-primary"
            onClick={() => notify("Monthly invoices generated for December.")}
          >
            <Icon name="plus" size={16} /> Generate invoices
          </button>
        }
      />
      <section className="payment-metrics">
        <article>
          <p>Collected this month</p>
          <h2>₹2,46,000</h2>
          <small className="positive-text">↗ 76% of expected rent</small>
          <div className="progress">
            <i style={{ width: "76%" }}></i>
          </div>
        </article>
        <article>
          <p>Upcoming dues</p>
          <h2>₹52,000</h2>
          <small>2 invoices due this week</small>
          <div className="progress yellow">
            <i style={{ width: "38%" }}></i>
          </div>
        </article>
        <article>
          <p>Overdue amount</p>
          <h2>₹25,000</h2>
          <small className="warning-text">● 1 payment needs follow-up</small>
          <div className="progress red">
            <i style={{ width: "22%" }}></i>
          </div>
        </article>
      </section>
      <section className="panel ledger-panel">
        <div className="data-toolbar">
          <div>
            <h2>Payment ledger</h2>
            <p>December 2026 · All invoices</p>
          </div>
          <div className="toolbar-actions">
            <button className="outline-button">
              <Icon name="filter" size={15} /> Status
            </button>
            <button
              className="outline-button"
              onClick={() => notify("Ledger CSV downloaded.")}
            >
              <Icon name="download" size={15} /> Export
            </button>
          </div>
        </div>
        <div className="responsive-table">
          <table>
            <thead>
              <tr>
                <th>INVOICE</th>
                <th>TENANT</th>
                <th>AMOUNT</th>
                <th>DUE DATE</th>
                <th>STATUS</th>
                <th>RECEIPT</th>
              </tr>
            </thead>
            <tbody>
              {[
                [
                  "INV-DEC-101",
                  "Priya Sharma",
                  "₹28,000",
                  "Dec 5, 2026",
                  "Paid",
                  "UPI",
                ],
                [
                  "INV-DEC-102",
                  "Arjun Mehta",
                  "₹32,000",
                  "Dec 18, 2026",
                  "Due soon",
                  "—",
                ],
                [
                  "INV-DEC-201",
                  "Karan Patel",
                  "₹25,000",
                  "Dec 10, 2026",
                  "Overdue",
                  "—",
                ],
                [
                  "INV-DEC-2A",
                  "Mira Jain",
                  "₹42,000",
                  "Dec 4, 2026",
                  "Paid",
                  "Card",
                ],
              ].map(([invoice, name, amount, due, status, method]) => (
                <tr key={invoice}>
                  <td>
                    <b>{invoice}</b>
                    <small>{method}</small>
                  </td>
                  <td>{name}</td>
                  <td>
                    <b>{amount}</b>
                  </td>
                  <td className={status === "Overdue" ? "table-overdue" : ""}>
                    {due}
                  </td>
                  <td>
                    <span
                      className={`table-status ${status.toLowerCase().replace(" ", "-")}`}
                    >
                      {status === "Paid" && "✓ "}
                      {status}
                    </span>
                  </td>
                  <td>
                    {status === "Paid" ? (
                      <button
                        className="receipt-button"
                        onClick={() => setDialog("receipt")}
                      >
                        <Icon name="receipt" size={15} /> PDF
                      </button>
                    ) : (
                      <button
                        className="remind-button"
                        onClick={() =>
                          notify(`Payment reminder sent to ${name}.`)
                        }
                      >
                        Remind
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
      <section className="automation-banner">
        <span>
          <Icon name="calendar" />
        </span>
        <div>
          <b>Rent automation is on</b>
          <p>
            Invoices are created on the 1st. Friendly reminders go out 3 days
            before and after the due date.
          </p>
        </div>
        <button onClick={() => notify("Automation settings opened.")}>
          Manage <Icon name="arrow" size={15} />
        </button>
      </section>
    </div>
  );
}

export function MaintenancePage({ setDialog, notify }) {
  const columns = [
    {
      title: "New",
      tone: "purple",
      cards: [
        [
          "Water leakage in kitchen",
          "A-102 · Arjun Mehta",
          "High",
          "Today, 10:32 AM",
        ],
        ["Replace corridor light", "Common area", "Low", "Dec 12, 11:40 AM"],
      ],
    },
    {
      title: "In progress",
      tone: "yellow",
      cards: [
        [
          "AC service required",
          "B-201 · Karan Patel",
          "Medium",
          "Yesterday, 4:15 PM",
        ],
        ["Bathroom faucet repair", "2A · Mira Jain", "Low", "Dec 13, 9:00 AM"],
      ],
    },
    {
      title: "Done",
      tone: "mint",
      cards: [
        [
          "Fix bedroom fan",
          "A-101 · Priya Sharma",
          "Medium",
          "Dec 10, 2:20 PM",
        ],
      ],
    },
  ];
  return (
    <div className="dash-page">
      <PageHeader
        eyebrow="OPERATIONS"
        title="Maintenance requests"
        description="Track every issue from first note to final fix."
        action={
          <button
            className="button button-primary"
            onClick={() => setDialog("maintenance")}
          >
            <Icon name="plus" size={16} /> New request
          </button>
        }
      />
      <section className="maintenance-summary">
        <span>
          Open <b>4</b>
        </span>
        <i></i>
        <span>
          High priority <b className="red-text">1</b>
        </span>
        <i></i>
        <span>
          Avg. resolution <b>1.8 days</b>
        </span>
      </section>
      <div className="kanban-board">
        {columns.map((column) => (
          <section className="kanban-column" key={column.title}>
            <header>
              <div>
                <i className={column.tone}></i>
                <b>{column.title}</b>
                <span>{column.cards.length}</span>
              </div>
              <button>
                <Icon name="more" size={18} />
              </button>
            </header>
            <div className="kanban-cards">
              {column.cards.map(([title, detail, priority, time]) => (
                <article key={title}>
                  <div className="request-card-head">
                    <span className="request-type">
                      <Icon name="tool" size={16} />
                    </span>
                    <button onClick={() => notify(`${title} opened.`)}>
                      <Icon name="more" size={16} />
                    </button>
                  </div>
                  <h3>{title}</h3>
                  <p>{detail}</p>
                  <footer>
                    <span className={`priority ${priority.toLowerCase()}`}>
                      {priority}
                    </span>
                    <time>{time}</time>
                  </footer>
                </article>
              ))}
              <button
                className="add-kanban"
                onClick={() => setDialog("maintenance")}
              >
                <Icon name="plus" size={15} /> Add request
              </button>
            </div>
          </section>
        ))}
      </div>
      <section className="panel vendor-panel">
        <PanelTitle
          title="Vendor assignments"
          subtitle="Keep your preferred professionals close by"
          action="Manage vendors"
        />
        <div className="vendor-list">
          <Vendor
            name="Ramesh Desai"
            initials="RD"
            trade="Plumbing · 4.8 ★"
            status="1 active job"
            notify={notify}
          />
          <Vendor
            name="Shiv Kumar"
            initials="SK"
            trade="Appliance repair · 4.7 ★"
            status="Available"
            notify={notify}
          />
        </div>
      </section>
    </div>
  );
}

export function ReportsPage({ notify }) {
  return (
    <div className="dash-page">
      <PageHeader
        eyebrow="INSIGHTS"
        title="Reports"
        description="A clear picture of your property performance."
        action={
          <div className="split-action">
            <button
              className="button button-primary"
              onClick={() => notify("Report PDF is being prepared.")}
            >
              <Icon name="download" size={16} /> Export report
            </button>
            <button className="button button-primary dropdown-arrow">
              <Icon name="chevron" size={15} />
            </button>
          </div>
        }
      />
      <section className="report-period">
        <button className="active">Last 6 months</button>
        <button>Last 12 months</button>
        <button>
          Custom range <Icon name="calendar" size={14} />
        </button>
      </section>
      <section className="report-grid">
        <article className="panel revenue-chart">
          <PanelTitle title="Income & expenses" subtitle="Jul – Dec 2026" />
          <div className="chart-legend">
            <span>
              <i className="revenue-dot"></i> Income
            </span>
            <span>
              <i className="expense-dot"></i> Expenses
            </span>
          </div>
          <div className="bar-chart">
            {[
              ["Jul", 64, 18],
              ["Aug", 76, 24],
              ["Sep", 66, 20],
              ["Oct", 83, 28],
              ["Nov", 78, 22],
              ["Dec", 94, 32],
            ].map(([month, income, expense]) => (
              <div key={month}>
                <section>
                  <i className="income" style={{ height: `${income}%` }}></i>
                  <i className="expense" style={{ height: `${expense}%` }}></i>
                </section>
                <span>{month}</span>
              </div>
            ))}
          </div>
        </article>
        <article className="panel occupancy-report">
          <PanelTitle title="Occupancy rate" subtitle="Across all properties" />
          <div className="occupancy-ring">
            <div>
              <b>87.5%</b>
              <small>occupied</small>
            </div>
          </div>
          <p>
            <i></i> 15 of 18 units currently occupied
          </p>
          <button onClick={() => notify("Occupancy report exported.")}>
            View occupancy report <Icon name="arrow" size={15} />
          </button>
        </article>
      </section>
      <section className="report-grid small-reports">
        <article className="panel">
          <PanelTitle title="Revenue by property" subtitle="This month" />
          <div className="progress-list">
            {[
              ["Maple Residency", "₹1,46,000", 90],
              ["The Grove Apartments", "₹78,000", 58],
              ["Cedar House", "₹22,000", 22],
            ].map(([name, amount, width]) => (
              <div key={name}>
                <p>
                  <span>{name}</span>
                  <b>{amount}</b>
                </p>
                <i>
                  <em style={{ width: `${width}%` }}></em>
                </i>
              </div>
            ))}
          </div>
        </article>
        <article className="panel defaulters-report">
          <PanelTitle
            title="Rent follow-up"
            subtitle="Payments needing attention"
          />
          <span className="defaulter-number">1</span>
          <h3>Overdue payment</h3>
          <p>Karan Patel’s rent is 6 days past due.</p>
          <button onClick={() => notify("Reminder sent to Karan Patel.")}>
            Send reminder <Icon name="arrow" size={15} />
          </button>
        </article>
      </section>
    </div>
  );
}

export function DocumentVaultPage({ notify }) {
  return (
    <div className="dash-page">
      <PageHeader
        eyebrow="SECURE STORAGE"
        title="Document vault"
        description="Your property paperwork, private and in one place."
        action={
          <button
            className="button button-primary"
            onClick={() => notify("Select a document to upload.")}
          >
            <Icon name="upload" size={16} /> Upload document
          </button>
        }
      />
      <section className="vault-hero">
        <span>
          <Icon name="shield" />
        </span>
        <div>
          <h2>Everything important, safely stored.</h2>
          <p>
            IDs, agreements, and property documents with renewal reminders built
            in.
          </p>
        </div>
        <button
          onClick={() => notify("Document expiry reminder settings opened.")}
        >
          Manage alerts <Icon name="arrow" size={15} />
        </button>
      </section>
      <section className="panel vault-table">
        <div className="data-toolbar">
          <div className="table-search">
            <Icon name="search" size={17} />
            <input placeholder="Search documents" />
          </div>
          <button className="outline-button">
            <Icon name="filter" size={15} /> All types
          </button>
        </div>
        <div className="responsive-table">
          <table>
            <thead>
              <tr>
                <th>DOCUMENT</th>
                <th>RELATED TO</th>
                <th>UPLOADED</th>
                <th>EXPIRY</th>
                <th>STATUS</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {[
                [
                  "Lease agreement · A-101",
                  "Priya Sharma",
                  "Jan 4, 2026",
                  "Dec 31, 2026",
                  "Expires soon",
                ],
                [
                  "Aadhaar card · Priya Sharma",
                  "Tenant ID",
                  "Jan 2, 2026",
                  "—",
                  "Verified",
                ],
                [
                  "Property tax receipt",
                  "Maple Residency",
                  "Apr 14, 2026",
                  "Mar 31, 2027",
                  "Current",
                ],
                [
                  "Insurance policy",
                  "Cedar House",
                  "Jun 8, 2026",
                  "Jan 8, 2027",
                  "Expires soon",
                ],
              ].map(([doc, related, uploaded, expiry, status]) => (
                <tr key={doc}>
                  <td>
                    <span className="file-icon">
                      <Icon name="file" size={17} />
                    </span>
                    <b>{doc}</b>
                  </td>
                  <td>{related}</td>
                  <td>{uploaded}</td>
                  <td>{expiry}</td>
                  <td>
                    <span
                      className={`table-status ${status.toLowerCase().replace(" ", "-")}`}
                    >
                      {status}
                    </span>
                  </td>
                  <td>
                    <button
                      className="table-more"
                      onClick={() => notify(`${doc} opened.`)}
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
