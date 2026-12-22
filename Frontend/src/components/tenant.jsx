import { useState } from "react";
import {
  Icon,
  PageHeader,
  PanelTitle,
  TenantAction,
} from "./shared.jsx";
import { downloadCsv, downloadTextFile } from "../download.js";
import { createMaintenance } from "../auth.js";
export function TenantPage({
  page,
  setDialog,
  notify,
  data,
  onMaintenanceCreated,
}) {
  if (page === "tenant-payments")
    return (
      <TenantPaymentPage
        setDialog={setDialog}
        notify={notify}
        data={data}
      />
    );
  if (page === "tenant-complaints")
    return (
      <TenantComplaintsPage
        notify={notify}
        data={data}
        onCreated={onMaintenanceCreated}
      />
    );
  if (page === "tenant-documents")
    return <TenantDocumentsPage notify={notify} />;
  if (page === "tenant-notices") return <TenantNoticesPage notify={notify} />;
  return <TenantLeasePage notify={notify} data={data} />;
}

export function TenantLeasePage({ notify, data }) {
  const lease = data?.leases?.[0];
  function downloadAgreement() {
    downloadTextFile(
      "proma-rental-agreement.txt",
      [
        "PROMA RENTAL AGREEMENT SUMMARY",
        `Lease ID: ${lease?.id || "Not available"}`,
        `Lease start: ${lease?.start ? new Date(lease.start).toLocaleDateString("en-IN") : "Not available"}`,
        `Lease end: ${lease?.end ? new Date(lease.end).toLocaleDateString("en-IN") : "Not available"}`,
        `Monthly rent: ${lease?.rent || "Not available"}`,
        `Security deposit: ${lease?.deposit || "Not available"}`,
        `Status: ${lease?.status || "Not available"}`,
      ].join("\n"),
    );
    notify("Rental agreement summary downloaded.");
  }

  return (
    <div className="dash-page tenant-page">
      <PageHeader
        eyebrow="YOUR HOME"
        title="Welcome home, Priya."
        description="Here’s everything you need for Maple Residency, A-101."
      />
      <section className="tenant-hero">
        <div>
          <p>YOUR CURRENT HOME</p>
          <h2>
            Maple Residency <span>· A-101</span>
          </h2>
          <small>
            <Icon name="map" size={14} /> 12th Main Road, Indiranagar, Bengaluru
          </small>
          <div className="tenant-home-actions">
            <button onClick={() => notify("Owner chat opened.")}>
              <Icon name="message" size={16} /> Message owner
            </button>
            <button onClick={() => notify("Directions opened.")}>
              Get directions <Icon name="external" size={15} />
            </button>
          </div>
        </div>
        <img
          src="https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=900&q=85"
          alt="Maple Residency"
        />
      </section>
      <section className="tenant-action-grid">
        <TenantAction
          icon="calendar"
          tone="purple"
          label="Next rent due"
          title={
            <>
              ₹28,000 <small>on Jan 5</small>
            </>
          }
          action="Pay rent"
          href="tenant-payments"
        />
        <TenantAction
          icon="file"
          tone="peach"
          label="Lease ends"
          title="31 Dec 2026"
          action="Renew lease"
          notify={notify}
        />
        <TenantAction
          icon="tool"
          tone="mint"
          label="Open requests"
          title={
            <>
              1 <small>in progress</small>
            </>
          }
          action="View request"
          href="tenant-complaints"
        />
      </section>
      <section className="tenant-dashboard-grid">
        <article className="panel lease-card">
          <PanelTitle
            title="Your lease at a glance"
            subtitle="Active lease · Jan 1 – Dec 31, 2026"
          />
          <dl>
            <div>
              <dt>Monthly rent</dt>
              <dd>₹28,000</dd>
            </div>
            <div>
              <dt>Security deposit</dt>
              <dd>₹56,000</dd>
            </div>
            <div>
              <dt>Rent due on</dt>
              <dd>5th of every month</dd>
            </div>
            <div>
              <dt>Notice period</dt>
              <dd>2 months</dd>
            </div>
          </dl>
          <button
            className="outline-button full-button"
            onClick={downloadAgreement}
          >
            <Icon name="download" size={15} /> Download agreement
          </button>
        </article>
        <article className="panel tenant-notice-card">
          <PanelTitle
            title="Latest notice"
            subtitle="From your property owner"
          />
          <span className="notice-date">
            DEC
            <br />
            <b>20</b>
          </span>
          <h3>Water supply maintenance</h3>
          <p>
            There will be a short interruption between 10 AM and 1 PM this
            Saturday.
          </p>
          <button
            onClick={() => {
              window.location.hash = "tenant-notices";
            }}
          >
            View all notices <Icon name="arrow" size={15} />
          </button>
        </article>
      </section>
    </div>
  );
}

export function TenantPaymentPage({ setDialog, notify, data }) {
  function downloadPaymentReport() {
    downloadCsv(
      "proma-tenant-payment-report.csv",
      [
        { key: "invoice", label: "Invoice" },
        { key: "amount", label: "Amount" },
        { key: "dueDate", label: "Due date" },
        { key: "status", label: "Status" },
        { key: "paidDate", label: "Paid date" },
      ],
      (data?.invoices || []).map((invoice) => ({
        invoice: invoice.id,
        amount: Number(invoice.amount || 0),
        dueDate: invoice.dueDate,
        status: invoice.paymentStatus,
        paidDate: invoice.payments?.[0]?.createdAt || "",
      })),
    );
    notify("Payment report downloaded.");
  }

  return (
    <div className="dash-page tenant-page">
      <PageHeader
        eyebrow="PAYMENTS"
        title="Rent & payments"
        description="Pay securely, and keep every receipt in one place."
        action={
          <button className="outline-button" onClick={downloadPaymentReport}>
            <Icon name="download" size={15} /> Download report
          </button>
        }
      />
      <section className="due-card">
        <div>
          <span className="due-icon">
            <Icon name="wallet" />
          </span>
          <p>YOUR NEXT RENT</p>
          <h2>₹28,000</h2>
          <small>
            Due on <b>January 5, 2027</b> · 19 days from now
          </small>
        </div>
        <button className="button button-dark" onClick={() => setDialog("pay")}>
          Pay rent now <Icon name="arrow" size={16} />
        </button>
      </section>
      <section className="panel payment-history">
        <PanelTitle title="Payment history" subtitle="Your last 12 months" />
        <div className="responsive-table">
          <table>
            <thead>
              <tr>
                <th>MONTH</th>
                <th>AMOUNT</th>
                <th>PAID ON</th>
                <th>METHOD</th>
                <th>RECEIPT</th>
              </tr>
            </thead>
            <tbody>
              {[
                ["December 2026", "₹28,000", "Dec 4, 2026", "UPI"],
                ["November 2026", "₹28,000", "Nov 5, 2026", "Card"],
                ["October 2026", "₹28,000", "Oct 5, 2026", "UPI"],
              ].map(([month, amount, paid, method]) => (
                <tr key={month}>
                  <td>
                    <b>{month}</b>
                  </td>
                  <td>{amount}</td>
                  <td>{paid}</td>
                  <td>{method}</td>
                  <td>
                    <button
                      className="receipt-button"
                      onClick={() => setDialog("receipt")}
                    >
                      <Icon name="receipt" size={15} /> Receipt
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
      <section className="autopay-card">
        <span>
          <Icon name="calendar" />
        </span>
        <div>
          <b>Never miss a due date</b>
          <p>Set up AutoPay and we’ll handle rent on the 3rd of every month.</p>
        </div>
        <button
          onClick={() =>
            notify("AutoPay setup would open Razorpay test checkout.")
          }
        >
          Set up AutoPay <Icon name="arrow" size={15} />
        </button>
      </section>
    </div>
  );
}

export function TenantComplaintsPage({ notify, data, onCreated }) {
  const [form, setForm] = useState({
    category: "Plumbing",
    priority: "Medium",
    description: "",
    image: "",
  });
  const [submitting, setSubmitting] = useState(false);
  const lease = data?.leases?.[0];
  const requests = data?.maintenance || [];

  function readImage(event) {
    const file = event.target.files?.[0];
    if (!file) return;
    if (file.size > 4 * 1024 * 1024) {
      notify("Please choose an image smaller than 4 MB.");
      event.target.value = "";
      return;
    }
    const reader = new FileReader();
    reader.onload = () =>
      setForm((current) => ({ ...current, image: reader.result }));
    reader.readAsDataURL(file);
  }

  async function submit(event) {
    event.preventDefault();
    if (!lease) {
      notify("No active lease is available for a maintenance request.");
      return;
    }
    setSubmitting(true);
    try {
      await createMaintenance({
        unitId: lease.unitId,
        category: form.category,
        priority: form.priority,
        description: form.description,
        image: form.image || undefined,
      });
      setForm({
        category: "Plumbing",
        priority: "Medium",
        description: "",
        image: "",
      });
      await onCreated?.();
      notify("Maintenance request sent to your property owner.");
    } catch (error) {
      notify(error.message, "error");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="dash-page tenant-page">
      <PageHeader
        eyebrow="MAINTENANCE"
        title="Your requests"
        description="We’ll keep you in the loop from report to resolution."
      />
      <section className="panel">
        <form className="auth-form" onSubmit={submit}>
          <label>
            Category
            <select
              value={form.category}
              onChange={(event) =>
                setForm({ ...form, category: event.target.value })
              }
            >
              <option>Plumbing</option>
              <option>Electrical</option>
              <option>Appliance</option>
              <option>Housekeeping</option>
              <option>Other</option>
            </select>
          </label>
          <label>
            Priority
            <select
              value={form.priority}
              onChange={(event) =>
                setForm({ ...form, priority: event.target.value })
              }
            >
              <option>Low</option>
              <option>Medium</option>
              <option>High</option>
            </select>
          </label>
          <label>
            What is broken?
            <textarea
              required
              value={form.description}
              onChange={(event) =>
                setForm({ ...form, description: event.target.value })
              }
            />
          </label>
          <label>
            Photo (optional)
            <input type="file" accept="image/png,image/jpeg,image/webp" onChange={readImage} />
          </label>
          {form.image && <img src={form.image} alt="Maintenance preview" style={{ maxWidth: 240 }} />}
          <button className="auth-submit" disabled={submitting || !lease}>
            {submitting ? "Sending…" : "Send to property owner"}
          </button>
        </form>
      </section>
      <section className="panel">
        <PanelTitle title="Your maintenance requests" subtitle="Latest updates" />
        {requests.map((request) => (
          <article className="complaint-tracker" key={request.id}>
            <div className="tracker-top">
              <div>
                <span className="complaint-icon"><Icon name="tool" /></span>
                <p>
                  <b>{request.category}</b>
                  <small>{request.description}</small>
                </p>
              </div>
              <span className="table-status">{request.status}</span>
            </div>
            {request.photos?.[0] && (
              <img src={request.photos[0]} alt="Reported issue" style={{ maxWidth: 320 }} />
            )}
          </article>
        ))}
      </section>
    </div>
  );
}

export function TenantDocumentsPage({ notify }) {
  return (
    <div className="dash-page tenant-page">
      <PageHeader
        eyebrow="YOUR PAPERWORK"
        title="Documents"
        description="Everything signed, stored and easy to find."
      />
      <section className="document-cards">
        {[
          ["Rental agreement", "Signed Jan 1, 2026", "PDF · 2.4 MB", "file"],
          ["Rent receipts", "December 2026", "PDF · 176 KB", "receipt"],
          ["Move-in checklist", "Signed Jan 1, 2026", "PDF · 890 KB", "check"],
        ].map(([title, desc, meta, icon]) => (
          <article key={title}>
            <span className="doc-card-icon">
              <Icon name={icon} />
            </span>
            <h2>{title}</h2>
            <p>{desc}</p>
            <small>{meta}</small>
            <button onClick={() => notify(`${title} downloaded.`)}>
              <Icon name="download" size={15} /> Download
            </button>
          </article>
        ))}
      </section>
      <section className="secure-note">
        <Icon name="shield" />
        <p>
          <b>Your privacy matters.</b> Your documents are encrypted and only
          shared with your property owner when needed.
        </p>
      </section>
    </div>
  );
}

export function TenantNoticesPage({ notify }) {
  return (
    <div className="dash-page tenant-page">
      <PageHeader
        eyebrow="KEEPING YOU INFORMED"
        title="Notices"
        description="Updates from your owner and your community."
      />
      <section className="notice-list">
        {[
          [
            "Water supply maintenance",
            "Dec 20, 2026",
            "There will be a short interruption between 10 AM and 1 PM this Saturday while we complete essential maintenance.",
            true,
          ],
          [
            "Annual fire safety check",
            "Dec 12, 2026",
            "Our annual fire safety inspection is scheduled for Friday, December 19.",
            false,
          ],
          [
            "Welcome to Homewise",
            "Jan 2, 2026",
            "Your tenant portal is ready. Pay rent, access documents and get help from one place.",
            false,
          ],
        ].map(([title, date, body, unread]) => (
          <article key={title} className={unread ? "unread" : ""}>
            <span className="notice-icon">
              <Icon name="bell" />
            </span>
            <div>
              <p>
                <small>{date}</small>
                {unread && <i>NEW</i>}
              </p>
              <h2>{title}</h2>
              <p>{body}</p>
              <button
                onClick={() => notify(`Notice “${title}” marked as read.`)}
              >
                Mark as read
              </button>
            </div>
          </article>
        ))}
      </section>
    </div>
  );
}
