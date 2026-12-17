import { useState } from "react";
import { money, properties } from "./data.js";
import {
  Icon,
  PageHeader,
  Metric,
  PanelTitle,
  Activity,
  StatCard,
} from "./shared.jsx";
export function AdminPage({ page, notify }) {
  if (page === "admin-users") return <AdminUsersPage notify={notify} />;
  if (page === "admin-approvals") return <AdminApprovalsPage notify={notify} />;
  if (page === "admin-complaints")
    return <AdminComplaintsPage notify={notify} />;
  if (page === "admin-analytics") return <AdminAnalyticsPage notify={notify} />;
  if (page === "admin-audit") return <AuditLogPage notify={notify} />;
  return <AdminOverviewPage notify={notify} />;
}

export function AdminOverviewPage({ notify }) {
  return (
    <div className="dash-page admin-page">
      <PageHeader
        eyebrow="PLATFORM PULSE"
        title="Good evening, Nisha."
        description="Here’s how Homewise is moving today."
        action={
          <button
            className="outline-button"
            onClick={() => notify("Analytics snapshot exported.")}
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
          value="8,426"
          change="8.4%"
        />
        <StatCard
          icon="building"
          tone="blue"
          label="Live listings"
          value="1,284"
          change="42 this week"
        />
        <StatCard
          icon="wallet"
          tone="mint"
          label="Rent processed"
          value="₹2.8Cr"
          change="16.2%"
        />
        <StatCard
          icon="tool"
          tone="peach"
          label="Open complaints"
          value="28"
          change="6 need attention"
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

export function AdminUsersPage({ notify }) {
  const [roleFilter, setRoleFilter] = useState("All users");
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
            <input placeholder="Search name, email or ID" />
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
            onClick={() => notify(`${roleFilter} CSV exported.`)}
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
              {[
                [
                  "Aman Kumar",
                  "Owner",
                  "Sep 14, 2025",
                  "Today",
                  "Active",
                  "AK",
                ],
                [
                  "Priya Sharma",
                  "Tenant",
                  "Jan 2, 2026",
                  "Yesterday",
                  "Active",
                  "PS",
                ],
                [
                  "Karan Patel",
                  "Tenant",
                  "Mar 18, 2026",
                  "Dec 10",
                  "Flagged",
                  "KP",
                ],
                [
                  "Siddharth Menon",
                  "Owner",
                  "Dec 15, 2026",
                  "Today",
                  "Pending",
                  "SM",
                ],
              ].map(([name, role, joined, activity, status, initials]) => (
                <tr key={name}>
                  <td>
                    <div className="tenant-cell">
                      <span className="tenant-avatar">{initials}</span>
                      <span>
                        <b>{name}</b>
                        <small>
                          {name.toLowerCase().replace(" ", ".")}@example.com
                        </small>
                      </span>
                    </div>
                  </td>
                  <td>
                    <span className={`role-badge ${role.toLowerCase()}`}>
                      {role}
                    </span>
                  </td>
                  <td>{joined}</td>
                  <td>{activity}</td>
                  <td>
                    <span className={`table-status ${status.toLowerCase()}`}>
                      {status}
                    </span>
                  </td>
                  <td>
                    <button
                      className="table-more"
                      onClick={() => notify(`${name} account controls opened.`)}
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

export function AdminApprovalsPage({ notify }) {
  return (
    <div className="dash-page admin-page">
      <PageHeader
        eyebrow="CONTENT REVIEW"
        title="Listing approval"
        description="Keep the marketplace trustworthy and useful."
      />
      <section className="approval-tabs">
        <button className="active">
          Waiting for review <span>12</span>
        </button>
        <button>
          Approved today <span>28</span>
        </button>
        <button>
          Needs changes <span>4</span>
        </button>
      </section>
      <section className="approval-list">
        {properties.slice(1, 4).map((property, index) => (
          <article key={property.id}>
            <img src={property.image} alt="" />
            <div className="approval-copy">
              <p>
                <span className="table-status pending">PENDING REVIEW</span>{" "}
                Submitted {index + 1}h ago
              </p>
              <h2>{property.title}</h2>
              <small>
                <Icon name="map" size={14} /> {property.place} <i>·</i> Owner:{" "}
                {index === 0 ? "Siddharth Menon" : "Aditi Shah"}
              </small>
              <div>
                <span>{property.bhk}</span>
                <span>{property.furnished}</span>
                <span>{money(property.price)}/month</span>
              </div>
            </div>
            <aside>
              <button
                className="button button-primary"
                onClick={() =>
                  notify(`${property.title} approved and published.`)
                }
              >
                <Icon name="check" size={15} /> Approve
              </button>
              <button
                className="outline-button"
                onClick={() => notify("Changes requested from the owner.")}
              >
                Request changes
              </button>
              <button
                className="text-danger"
                onClick={() => notify("Listing rejected.")}
              >
                Reject
              </button>
            </aside>
          </article>
        ))}
      </section>
    </div>
  );
}

export function AdminComplaintsPage({ notify }) {
  return (
    <div className="dash-page admin-page">
      <PageHeader
        eyebrow="TRUST & SAFETY"
        title="Complaints overview"
        description="Resolve issues fairly and keep everyone heard."
      />
      <section className="complaint-metrics">
        <Metric value="28" label="Open cases" />
        <Metric value="6" label="Need escalation" />
        <Metric value="1.4d" label="Avg. first response" />
        <Metric value="92%" label="Resolved this month" />
      </section>
      <section className="panel complaint-table">
        <div className="data-toolbar">
          <div>
            <h2>Cases in progress</h2>
            <p>Sorted by priority and newest activity</p>
          </div>
          <button className="outline-button">
            <Icon name="filter" size={15} /> Filter cases
          </button>
        </div>
        <div className="responsive-table">
          <table>
            <thead>
              <tr>
                <th>CASE</th>
                <th>FILED BY</th>
                <th>CATEGORY</th>
                <th>PRIORITY</th>
                <th>UPDATED</th>
                <th>STATUS</th>
              </tr>
            </thead>
            <tbody>
              {[
                [
                  "CMP-2084",
                  "Karan Patel",
                  "Payment dispute",
                  "High",
                  "32 min ago",
                  "Needs review",
                ],
                [
                  "CMP-2079",
                  "Aditi Shah",
                  "Listing concern",
                  "Medium",
                  "3h ago",
                  "Investigating",
                ],
                [
                  "CMP-2071",
                  "Rohan Sinha",
                  "Maintenance delay",
                  "Low",
                  "Yesterday",
                  "Open",
                ],
              ].map(([caseId, name, category, priority, updated, status]) => (
                <tr key={caseId}>
                  <td>
                    <b>{caseId}</b>
                  </td>
                  <td>{name}</td>
                  <td>{category}</td>
                  <td>
                    <span className={`priority ${priority.toLowerCase()}`}>
                      {priority}
                    </span>
                  </td>
                  <td>{updated}</td>
                  <td>
                    <button
                      className="case-status"
                      onClick={() => notify(`${caseId} opened.`)}
                    >
                      {status} <Icon name="chevron" size={14} />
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

export function AdminAnalyticsPage({ notify }) {
  return (
    <div className="dash-page admin-page">
      <PageHeader
        eyebrow="PLATFORM INTELLIGENCE"
        title="Analytics"
        description="Trends that help you make better platform decisions."
        action={
          <button
            className="outline-button"
            onClick={() => notify("Analytics CSV downloaded.")}
          >
            <Icon name="download" size={15} /> Export data
          </button>
        }
      />
      <section className="stat-grid admin-stats">
        <StatCard
          icon="users"
          tone="purple"
          label="New users this month"
          value="1,284"
          change="14.8%"
        />
        <StatCard
          icon="home"
          tone="mint"
          label="Average occupancy"
          value="84.6%"
          change="2.1%"
        />
        <StatCard
          icon="wallet"
          tone="blue"
          label="Payment success rate"
          value="98.2%"
          change="0.6%"
        />
        <StatCard
          icon="message"
          tone="peach"
          label="Avg. support rating"
          value="4.8/5"
          change="0.2 points"
        />
      </section>
      <section className="report-grid">
        <article className="panel revenue-chart">
          <PanelTitle
            title="Rent processed"
            subtitle="Monthly gross payment volume"
          />
          <div className="bar-chart analytics-bars">
            {[
              ["Jul", 56],
              ["Aug", 64],
              ["Sep", 62],
              ["Oct", 75],
              ["Nov", 82],
              ["Dec", 97],
            ].map(([month, height]) => (
              <div key={month}>
                <section>
                  <i className="income" style={{ height: `${height}%` }}></i>
                </section>
                <span>{month}</span>
              </div>
            ))}
          </div>
        </article>
        <article className="panel city-chart">
          <PanelTitle
            title="Top markets"
            subtitle="Active properties by city"
          />
          <div className="city-list">
            {[
              ["Bengaluru", 648, 86],
              ["Hyderabad", 326, 54],
              ["Pune", 187, 35],
              ["Mumbai", 123, 28],
            ].map(([city, count, width]) => (
              <div key={city}>
                <p>
                  <b>{city}</b>
                  <span>{count}</span>
                </p>
                <i>
                  <em style={{ width: `${width}%` }}></em>
                </i>
              </div>
            ))}
          </div>
        </article>
      </section>
    </div>
  );
}

export function AuditLogPage({ notify }) {
  return (
    <div className="dash-page admin-page">
      <PageHeader
        eyebrow="ACCOUNTABILITY"
        title="Audit log"
        description="A permanent history of important activity across Homewise."
      />
      <section className="panel audit-log">
        <div className="data-toolbar">
          <div className="table-search">
            <Icon name="search" size={17} />
            <input placeholder="Search activity" />
          </div>
          <button className="outline-button">
            <Icon name="calendar" size={15} /> Date range
          </button>
          <button
            className="outline-button"
            onClick={() => notify("Audit log CSV downloaded.")}
          >
            <Icon name="download" size={15} /> Export
          </button>
        </div>
        {[
          [
            "Nisha Rao",
            "Approved listing",
            "Modern studio near HSR Layout",
            "Today, 5:32 PM",
            "NR",
          ],
          [
            "Aman Kumar",
            "Updated lease",
            "Lease #LSE-3001",
            "Today, 3:18 PM",
            "AK",
          ],
          [
            "System",
            "Sent payment reminder",
            "Invoice #INV-DEC-201",
            "Today, 9:00 AM",
            "SYS",
          ],
          [
            "Siddharth Menon",
            "Uploaded document",
            "Ownership proof.pdf",
            "Yesterday, 6:45 PM",
            "SM",
          ],
        ].map(([actor, action, object, date, initials]) => (
          <article key={`${actor}${action}`}>
            <span className="audit-avatar">{initials}</span>
            <p>
              <b>{actor}</b> <span>{action}</span> <strong>{object}</strong>
            </p>
            <time>{date}</time>
            <button onClick={() => notify("Audit event details opened.")}>
              <Icon name="more" size={17} />
            </button>
          </article>
        ))}
      </section>
    </div>
  );
}
