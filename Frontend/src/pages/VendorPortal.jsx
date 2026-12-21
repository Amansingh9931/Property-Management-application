import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { clearSession, getSession } from "../auth.js";
import { useToast } from "../components/useToast.js";

export default function VendorPortal() {
  const navigate = useNavigate();
  const session = getSession();
  const notify = useToast();
  const [status, setStatus] = useState("Assigned");

  function signOut() {
    clearSession();
    navigate("/", { replace: true });
  }

  return (
    <main className="vendor-page">
      <header className="vendor-header">
        <Link to="/">
          <img src="/proma-brand-assets/proma-logo.svg" alt="PROMA" />
        </Link>
        <div>
          <span>{session?.user.name || "Vendor"}</span>
          <Link className="website-link" to="/">Back to website</Link>
          <button onClick={signOut}>Sign out</button>
        </div>
      </header>
      <section className="vendor-content">
        <p className="auth-eyebrow">VENDOR WORKSPACE</p>
        <h1>Assigned maintenance</h1>
        <p>Review your assignment and update its progress.</p>
        <article className="vendor-ticket">
          <div>
            <span>HIGH PRIORITY</span>
            <h2>Water leakage in kitchen</h2>
            <p>Maple Residency · A-102 · Reported today</p>
          </div>
          <label>
            Ticket status
            <select
              value={status}
              onChange={(event) => {
                setStatus(event.target.value);
                notify(`Ticket status updated to ${event.target.value}.`);
              }}
            >
              <option>Assigned</option>
              <option>In progress</option>
              <option>Completed</option>
            </select>
          </label>
        </article>
      </section>
    </main>
  );
}
