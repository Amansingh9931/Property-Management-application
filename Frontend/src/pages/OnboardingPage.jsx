import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { createProperty } from "../auth.js";
import { useToast } from "../components/useToast.js";

export default function OnboardingPage() {
  const navigate = useNavigate();
  const notify = useToast();
  const [form, setForm] = useState({
    name: "",
    address: "",
    type: "Apartment",
    units: "1",
  });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function submit(event) {
    event.preventDefault();
    setError("");
    setLoading(true);
    try {
      const property = await createProperty(form);
      localStorage.setItem("properties", JSON.stringify([property]));
      notify("Property added successfully.");
      navigate("/owner/overview", { replace: true });
    } catch (err) {
      setError(err.message);
      notify(err.message, "error");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="onboarding-page">
      <Link className="auth-brand" to="/" aria-label="PROMA home">
        <img src="/proma-brand-assets/proma-logo.svg" alt="PROMA" />
      </Link>
      <section className="onboarding-card">
        <p className="auth-eyebrow">ONE QUICK STEP</p>
        <h1>Add your first property</h1>
        <p>Start with the basics. You can add units right after.</p>
        <form className="auth-form" onSubmit={submit}>
          <label>
            Property name
            <input
              required
              placeholder="e.g. Maple Residency"
              value={form.name}
              onChange={(event) =>
                setForm({ ...form, name: event.target.value })
              }
            />
          </label>
          <label>
            Address
            <input
              required
              placeholder="Street, city, state"
              value={form.address}
              onChange={(event) =>
                setForm({ ...form, address: event.target.value })
              }
            />
          </label>
          <div className="form-two">
            <label>
              Property type
              <select
                value={form.type}
                onChange={(event) =>
                  setForm({ ...form, type: event.target.value })
                }
              >
                <option>Apartment</option>
                <option>Independent house</option>
              </select>
            </label>
            <label>
              Number of units
              <input
                type="number"
                min="1"
                required
                value={form.units}
                onChange={(event) =>
                  setForm({ ...form, units: event.target.value })
                }
              />
            </label>
          </div>
          {error && <p className="auth-error">{error}</p>}
          <button className="auth-submit" disabled={loading}>
            {loading ? "Adding property…" : "Add property"}
          </button>
        </form>
        <Link className="skip-link" to="/owner/overview">
          Skip for now
        </Link>
      </section>
    </main>
  );
}
