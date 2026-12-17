import { useState } from "react";
import { money, ownerNav, tenantNav, adminNav } from "./data.js";
const iconPaths = {
  search: "m20 20-4.35-4.35m2.35-5.65a8 8 0 1 1-16 0 8 8 0 0 1 16 0Z",
  map: "M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z M12 10a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5Z",
  home: "m3 11 9-8 9 8v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1v-9Z",
  grid: "M4 4h6v6H4V4Zm10 0h6v6h-6V4ZM4 14h6v6H4v-6Zm10 0h6v6h-6v-6Z",
  building:
    "M5 21V4a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v17M3 21h18M9 7h2m2 0h2M9 11h2m2 0h2M9 15h2m2 0h2",
  users:
    "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2m13-15a4 4 0 1 1-8 0 4 4 0 0 1 8 0Zm2 3a3 3 0 0 1 0 6m3 6v-2a4 4 0 0 0-3-3.87",
  wallet:
    "M20 7V5a2 2 0 0 0-2-2H5a3 3 0 0 0 0 6h15v10a2 2 0 0 1-2 2H5a3 3 0 0 1-3-3V6m17 7h.01M16 13h3",
  tool: "M14.7 6.3a5 5 0 0 0-6.77 6.77L3 18l3 3 4.93-4.93A5 5 0 0 0 17.7 9.3l-3 3-2-2 3-3ZM5 5l3 3m-5 1 2-2",
  chart: "M4 20V10m6 10V4m6 16v-7m4 7H2M16 6l2-2 3 3",
  folder:
    "M3 6a2 2 0 0 1 2-2h5l2 2h7a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2Z",
  file: "M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8l-6-6Zm0 0v6h6M8 13h8m-8 4h5",
  bell: "M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9ZM10 21h4",
  check: "m5 12 4 4L19 6",
  plus: "M12 5v14m-7-7h14",
  arrow: "M5 12h14m-6-6 6 6-6 6",
  chevron: "m9 18 6-6-6-6",
  more: "M5 12h.01M12 12h.01M19 12h.01",
  heart:
    "M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78L12 21.23l8.84-8.84a5.5 5.5 0 0 0 0-7.78Z",
  filter: "M4 5h16M7 12h10m-7 7h4",
  list: "M9 6h11M9 12h11M9 18h11M4 6h.01M4 12h.01M4 18h.01",
  calendar:
    "M6 2v4m12-4v4M3 9h18M5 4h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2Z",
  upload: "M12 16V3m-5 5 5-5 5 5M5 21h14",
  close: "m6 6 12 12M18 6 6 18",
  moon: "M20.5 14.2A8.5 8.5 0 0 1 9.8 3.5 8.5 8.5 0 1 0 20.5 14.2Z",
  menu: "M4 6h16M4 12h16M4 18h16",
  download: "M12 3v12m-5-5 5 5 5-5M5 21h14",
  message: "M20 15a4 4 0 0 1-4 4H8l-5 3V7a4 4 0 0 1 4-4h9a4 4 0 0 1 4 4v8Z",
  shield: "M12 22s8-3.7 8-10V5l-8-3-8 3v7c0 6.3 8 10 8 10Z",
  receipt: "M5 3h14v18l-3-2-4 2-4-2-3 2V3Zm4 5h6m-6 4h6",
  external:
    "M14 4h6v6m0-6-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5",
};

export function Icon({ name, size = 18, stroke = 1.8 }) {
  return (
    <svg
      className={`icon icon-${name}`}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={stroke}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d={iconPaths[name] || iconPaths.grid} />
    </svg>
  );
}

export function Brand({ light = false }) {
  return (
    <button
      className={`brand ${light ? "brand-light" : ""}`}
      onClick={() => {
        window.location.hash = "home";
      }}
      aria-label="Homewise home"
    >
      <span className="brand-mark">
        <span></span>
        <span></span>
      </span>
      <b>homewise</b>
    </button>
  );
}

export function PublicHeader({ navigate, page, notify }) {
  const [menu, setMenu] = useState(false);
  return (
    <header className="public-header">
      <Brand />
      <nav
        className={menu ? "public-links open" : "public-links"}
        aria-label="Public navigation"
      >
        <button
          className={page === "home" ? "selected" : ""}
          onClick={() => navigate("home")}
        >
          Home
        </button>
        <button
          className={page === "listings" ? "selected" : ""}
          onClick={() => navigate("listings")}
        >
          Find a home
        </button>
        <button onClick={() => notify("Owner resources are coming soon.")}>
          For owners
        </button>
        <button onClick={() => notify("We’ll help you get started shortly.")}>
          How it works
        </button>
      </nav>
      <div className="header-actions">
        <button
          className="header-login"
          onClick={() => navigate("tenant-lease")}
        >
          Sign in
        </button>
        <button
          className="button button-dark"
          onClick={() => navigate("owner-overview")}
        >
          List your property <Icon name="arrow" size={16} />
        </button>
        <button
          className="menu-button"
          onClick={() => setMenu(!menu)}
          aria-label="Open menu"
        >
          <Icon name="menu" />
        </button>
      </div>
    </header>
  );
}

export function Testimonial({
  avatar,
  className,
  name,
  role,
  children,
  featured,
}) {
  return (
    <article className={featured ? "testimonial-feature" : ""}>
      <div className="quote-mark">“</div>
      <p>{children}</p>
      <footer>
        <span className={`testimonial-avatar ${className}`}>{avatar}</span>
        <div>
          <b>{name}</b>
          <small>{role}</small>
        </div>
      </footer>
    </article>
  );
}

export function PropertyCard({ property, navigate, compact = false }) {
  const [saved, setSaved] = useState(false);
  return (
    <article className={`property-card ${compact ? "compact-card" : ""}`}>
      <div className="property-image">
        <img src={property.image} alt={`${property.title} exterior`} />
        <span className="listing-tag">
          <Icon name="check" size={12} /> {property.tag}
        </span>
        <button
          className={saved ? "save-button saved" : "save-button"}
          onClick={() => setSaved(!saved)}
          aria-label="Save property"
        >
          <Icon name="heart" size={18} />
        </button>
        {compact && <span className="available-badge">Available now</span>}
      </div>
      <button className="property-copy" onClick={() => navigate("property")}>
        <p>{property.place}</p>
        <h3>{property.title}</h3>
        <div className="property-meta">
          <span>{property.beds} bed</span>
          <i></i>
          <span>{property.baths} bath</span>
          <i></i>
          <span>{property.area}</span>
        </div>
        <div className="property-price">
          <b>
            {money(property.price)}
            <small>/ month</small>
          </b>
          <span>{property.furnished}</span>
        </div>
      </button>
    </article>
  );
}

export function PageHeader({ eyebrow, title, description, action }) {
  return (
    <section className="dash-page-heading">
      <div>
        {eyebrow && <p className="eyebrow">{eyebrow}</p>}
        <h1>{title}</h1>
        {description && <p>{description}</p>}
      </div>
      {action}
    </section>
  );
}

export function PanelTitle({ title, subtitle, action }) {
  return (
    <header className="panel-title">
      <div>
        <h2>{title}</h2>
        {subtitle && <p>{subtitle}</p>}
      </div>
      {action && (
        <button className="panel-action">
          {action} <Icon name="arrow" size={15} />
        </button>
      )}
    </header>
  );
}

export function StatCard({ icon, tone, label, value, change, warning }) {
  return (
    <article className="stat-card">
      <div>
        <span className={`stat-icon ${tone}`}>
          <Icon name={icon} size={18} />
        </span>
        <button>
          <Icon name="more" size={17} />
        </button>
      </div>
      <p>{label}</p>
      <h2>{value}</h2>
      <small className={warning ? "warning-text" : "positive-text"}>
        {warning ? "●" : "↗"} {change}{" "}
        <i>{warning ? "payment" : "from last month"}</i>
      </small>
    </article>
  );
}

export function Legend({ color, label, amount }) {
  return (
    <div className="legend-row">
      <i className={color}></i>
      <span>{label}</span>
      <b>{amount}</b>
    </div>
  );
}

export function Activity({ tone, icon, title, copy, time }) {
  return (
    <div className="activity-row">
      <span className={`activity-icon ${tone}`}>
        <Icon name={icon} size={15} />
      </span>
      <div>
        <b>{title}</b>
        <small>{copy}</small>
      </div>
      <time>{time}</time>
    </div>
  );
}

export function UnitRow({ unit, tenant, initials, rent, status, date }) {
  return (
    <tr>
      <td>
        <b>{unit}</b>
        <small>Maple Residency</small>
      </td>
      <td>
        <span className="tenant-avatar">{initials}</span>
        {tenant}
      </td>
      <td>{rent}</td>
      <td>
        <span
          className={`table-status ${status.toLowerCase().replace(" ", "-")}`}
        >
          {status === "Paid" && "✓ "}
          {status}
        </span>
      </td>
      <td className={status === "Overdue" ? "table-overdue" : ""}>{date}</td>
      <td>
        <button className="table-more">
          <Icon name="more" size={17} />
        </button>
      </td>
    </tr>
  );
}

export function Insight({ icon, tone, value, label }) {
  return (
    <article>
      <span className={`insight-icon ${tone}`}>
        <Icon name={icon} />
      </span>
      <b>{value}</b>
      <p>{label}</p>
    </article>
  );
}

export function Vendor({ name, initials, trade, status, notify }) {
  return (
    <div>
      <span className="vendor-avatar">{initials}</span>
      <p>
        <b>{name}</b>
        <small>{trade}</small>
      </p>
      <span className="gray-status">{status}</span>
      <button onClick={() => notify(`${name} has been messaged.`)}>
        <Icon name="message" size={16} /> Message
      </button>
    </div>
  );
}

export function Tracker({ step, title, copy, done, current }) {
  return (
    <div className={`${done ? "completed" : ""} ${current ? "current" : ""}`}>
      <i>{done ? <Icon name="check" size={13} /> : step}</i>
      <span>
        <b>{title}</b>
        <small>{copy}</small>
      </span>
    </div>
  );
}

export function TenantAction({
  icon,
  tone,
  label,
  title,
  action,
  href,
  notify,
}) {
  return (
    <article>
      <span className={`tenant-action-icon ${tone}`}>
        <Icon name={icon} />
      </span>
      <p>{label}</p>
      <h3>{title}</h3>
      <button
        onClick={() =>
          href
            ? (window.location.hash = href)
            : notify("Lease renewal discussion started.")
        }
      >
        {action} <Icon name="arrow" size={15} />
      </button>
    </article>
  );
}

export function ReceiptRow({ label, value }) {
  return (
    <p>
      <span>{label}</span>
      <b>{value}</b>
    </p>
  );
}

export function DetailSpec({ icon, title, copy }) {
  return (
    <div>
      <Icon name={icon} />
      <p>
        <b>{title}</b>
        <small>{copy}</small>
      </p>
    </div>
  );
}

export function DashboardShell({
  children,
  role,
  active,
  navigate,
  switchRole,
  dark,
  setDark,
  notify,
}) {
  const [mobileNav, setMobileNav] = useState(false);
  const nav =
    role === "owner" ? ownerNav : role === "tenant" ? tenantNav : adminNav;
  const identity =
    role === "owner"
      ? ["Aman Kumar", "Owner workspace", "AK"]
      : role === "tenant"
        ? ["Priya Sharma", "Tenant portal", "PS"]
        : ["Nisha Rao", "Admin workspace", "NR"];
  const roleLabel =
    role === "owner" ? "Owner" : role === "tenant" ? "Tenant" : "Admin";
  return (
    <div className="dashboard-shell">
      <aside className={mobileNav ? "sidebar open" : "sidebar"}>
        <div className="sidebar-top">
          <Brand />
          <div className="workspace-switch">
            <span className={`profile-avatar avatar-${role}`}>
              {identity[2]}
            </span>
            <div>
              <b>{identity[0]}</b>
              <small>{identity[1]}</small>
            </div>
            <button aria-label="Change role">
              <Icon name="chevron" size={15} />
            </button>
          </div>
        </div>
        <nav className="dash-nav">
          <p>WORKSPACE</p>
          {nav.map(([id, label, icon]) => (
            <button
              key={id}
              className={active === id ? "active" : ""}
              onClick={() => {
                navigate(id);
                setMobileNav(false);
              }}
            >
              <Icon name={icon} size={18} />
              <span>{label}</span>
              {id === "owner-maintenance" && <em>3</em>}
              {id === "admin-approvals" && <em>12</em>}
            </button>
          ))}
        </nav>
        <div className="sidebar-bottom">
          <button onClick={() => notify("Help centre opened in a new tab.")}>
            <Icon name="message" size={18} /> Help centre
          </button>
          <button onClick={() => notify("Settings panel opened.")}>
            <Icon name="grid" size={18} /> Settings
          </button>
          <div className="role-switcher">
            <span>
              <Icon name="shield" size={17} />
            </span>
            <div>
              <b>Preview as</b>
              <select
                value={role}
                onChange={(e) => switchRole(e.target.value)}
                aria-label="Change preview role"
              >
                <option value="owner">Owner</option>
                <option value="tenant">Tenant</option>
                <option value="admin">Admin</option>
              </select>
            </div>
          </div>
        </div>
      </aside>
      <main className="dashboard-main">
        <header className="dash-topbar">
          <button
            className="dashboard-menu"
            onClick={() => setMobileNav(true)}
            aria-label="Open sidebar"
          >
            <Icon name="menu" />
          </button>
          <div className="global-search">
            <Icon name="search" size={17} />
            <input placeholder="Search anything..." />
            <kbd>⌘ K</kbd>
          </div>
          <div className="topbar-right">
            <button
              className="dark-toggle"
              onClick={() => setDark(!dark)}
              aria-label="Toggle dark mode"
            >
              <Icon name="moon" size={17} />
            </button>
            <button
              className="notification-button"
              onClick={() => notify("You have 3 unread notifications.")}
              aria-label="Notifications"
            >
              <Icon name="bell" size={18} />
              <span></span>
            </button>
            <button
              className="profile-menu-button"
              onClick={() => notify(`${roleLabel} profile menu opened.`)}
            >
              <span className={`profile-avatar avatar-${role}`}>
                {identity[2]}
              </span>
              <Icon name="chevron" size={14} />
            </button>
          </div>
        </header>
        {children}
      </main>
    </div>
  );
}

export function Footer({ navigate }) {
  return (
    <footer className="public-footer">
      <div>
        <Brand light />
        <p>Making renting feel more human.</p>
      </div>
      <div>
        <b>Explore</b>
        <button onClick={() => navigate("listings")}>Find a home</button>
        <button onClick={() => navigate("owner-overview")}>For owners</button>
        <button>How it works</button>
      </div>
      <div>
        <b>Company</b>
        <button>About us</button>
        <button>Careers</button>
        <button>Contact</button>
      </div>
      <div>
        <b>Stay in the loop</b>
        <p>Good homes and helpful notes, once in a while.</p>
        <form onSubmit={(e) => e.preventDefault()}>
          <input aria-label="Email address" placeholder="Your email address" />
          <button aria-label="Subscribe">
            <Icon name="arrow" size={16} />
          </button>
        </form>
      </div>
      <small>© 2026 Homewise. Made with care in India.</small>
    </footer>
  );
}

export function Dialog({ kind, close, notify }) {
  const [submitted, setSubmitted] = useState(false);
  const config = {
    property: [
      "Add a property",
      "Start with the basics. You can add units right after.",
      "Add property",
    ],
    unit: [
      "Add a unit",
      "Set the rent and availability for this unit.",
      "Add unit",
    ],
    maintenance: [
      "Raise a maintenance request",
      "Tell us what needs attention and we’ll take it from there.",
      "Submit request",
    ],
  }[kind];
  if (kind === "receipt")
    return (
      <div className="modal-layer" onMouseDown={close}>
        <section
          className="receipt-modal"
          onMouseDown={(e) => e.stopPropagation()}
        >
          <button className="modal-close" onClick={close}>
            <Icon name="close" />
          </button>
          <span className="receipt-logo">
            <Brand />
          </span>
          <p className="eyebrow blue">PAYMENT RECEIPT</p>
          <h2>₹28,000</h2>
          <span className="receipt-paid">
            <Icon name="check" size={14} /> Paid successfully
          </span>
          <div className="receipt-details">
            <ReceiptRow label="Receipt no." value="REC-DEC-101" />
            <ReceiptRow label="Paid on" value="Dec 4, 2026" />
            <ReceiptRow label="Payment method" value="UPI" />
            <ReceiptRow label="For" value="December 2026 rent" />
          </div>
          <button
            className="button button-dark full-button"
            onClick={() => {
              notify("Receipt downloaded as PDF.");
              close();
            }}
          >
            <Icon name="download" size={16} /> Download PDF
          </button>
        </section>
      </div>
    );
  if (kind === "pay")
    return (
      <div className="modal-layer" onMouseDown={close}>
        <section
          className="payment-modal"
          onMouseDown={(e) => e.stopPropagation()}
        >
          <button className="modal-close" onClick={close}>
            <Icon name="close" />
          </button>
          <p className="eyebrow blue">SECURE PAYMENT</p>
          <h2>Pay January rent</h2>
          <p className="modal-subtitle">₹28,000 to Maple Residency</p>
          <div className="payment-method selected">
            <span>UPI</span>
            <p>
              <b>Pay with any UPI app</b>
              <small>Google Pay, PhonePe, Paytm and more</small>
            </p>
            <i></i>
          </div>
          <div className="payment-method">
            <span>
              <Icon name="wallet" />
            </span>
            <p>
              <b>Card</b>
              <small>Credit or debit card</small>
            </p>
          </div>
          <button
            className="button button-dark full-button"
            onClick={() => {
              notify("Razorpay test checkout would open now.");
              close();
            }}
          >
            Continue to pay <Icon name="arrow" size={16} />
          </button>
          <small className="secure-payment">
            <Icon name="shield" size={14} /> Secured by Razorpay · Test mode
          </small>
        </section>
      </div>
    );
  return (
    <div className="modal-layer" onMouseDown={close}>
      <form
        className="form-modal"
        onMouseDown={(e) => e.stopPropagation()}
        onSubmit={(e) => {
          e.preventDefault();
          setSubmitted(true);
          window.setTimeout(() => {
            notify(`${config[2]} saved successfully.`);
            close();
          }, 750);
        }}
      >
        <button type="button" className="modal-close" onClick={close}>
          <Icon name="close" />
        </button>
        {submitted ? (
          <div className="modal-success">
            <span>
              <Icon name="check" />
            </span>
            <h2>All set!</h2>
            <p>Saving your changes now.</p>
          </div>
        ) : (
          <>
            <p className="eyebrow blue">
              {kind === "maintenance" ? "GET HELP" : "NEW PORTFOLIO"}
            </p>
            <h2>{config[0]}</h2>
            <p className="modal-subtitle">{config[1]}</p>
            {kind === "maintenance" ? (
              <>
                <label>
                  What’s the issue?
                  <input required placeholder="e.g. Water leakage in kitchen" />
                </label>
                <div className="form-two">
                  <label>
                    Priority
                    <select defaultValue="Medium">
                      <option>Low</option>
                      <option>Medium</option>
                      <option>High</option>
                    </select>
                  </label>
                  <label>
                    Unit
                    <select defaultValue="A-101">
                      <option>A-101</option>
                      <option>A-102</option>
                      <option>B-201</option>
                    </select>
                  </label>
                </div>
                <label>
                  Add a photo (optional)
                  <span className="upload-field">
                    <Icon name="upload" size={17} /> Upload a photo
                    <input type="file" accept="image/*" />
                  </span>
                </label>
              </>
            ) : (
              <>
                <label>
                  {kind === "property" ? "Property name" : "Unit number"}
                  <input
                    required
                    placeholder={
                      kind === "property"
                        ? "e.g. Maple Residency"
                        : "e.g. A-104"
                    }
                  />
                </label>
                <label>
                  {kind === "property" ? "Address" : "Monthly rent"}
                  <input
                    required
                    placeholder={
                      kind === "property" ? "Street, city, state" : "₹ 30,000"
                    }
                  />
                </label>
                <div className="form-two">
                  <label>
                    {kind === "property" ? "Property type" : "Status"}
                    <select
                      defaultValue={
                        kind === "property" ? "Apartment" : "Vacant"
                      }
                    >
                      <option>Apartment</option>
                      <option>Independent house</option>
                      <option>Vacant</option>
                      <option>Occupied</option>
                    </select>
                  </label>
                  <label>
                    {kind === "property"
                      ? "Number of units"
                      : "Security deposit"}
                    <input
                      type="number"
                      min="1"
                      defaultValue={kind === "property" ? "1" : "60000"}
                    />
                  </label>
                </div>
                {kind === "property" && (
                  <label>
                    Photos
                    <span className="upload-field">
                      <Icon name="upload" size={17} /> Upload images
                      <input type="file" multiple accept="image/*" />
                    </span>
                  </label>
                )}
              </>
            )}
            <button className="button button-primary full-button" type="submit">
              {config[2]} <Icon name="arrow" size={16} />
            </button>
          </>
        )}
      </form>
    </div>
  );
}

export function Metric({ value, label }) {
  return (
    <article>
      <b>{value}</b>
      <span>{label}</span>
    </article>
  );
}
