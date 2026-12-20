import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { dashboardForRole, login, saveSession, signup } from "../auth.js";

function AuthShell({ title, subtitle, children, footer }) {
  return (
    <main className="auth-page">
      <Link className="auth-brand" to="/" aria-label="PROMA home">
        <img src="/proma-brand-assets/proma-logo.svg" alt="PROMA" />
      </Link>
      <section className="auth-card">
        <p className="auth-eyebrow">PROMA ACCOUNT</p>
        <h1>{title}</h1>
        <p className="auth-subtitle">{subtitle}</p>
        {children}
        <p className="auth-footer">{footer}</p>
      </section>
    </main>
  );
}

export function LoginPage() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: "", password: "", role: "owner" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function submit(event) {
    event.preventDefault();
    setError("");
    setLoading(true);
    try {
      const data = await login(form.email, form.password, form.role);
      saveSession(data);
      navigate(dashboardForRole(data.user.role), { replace: true });
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <AuthShell
      title="Welcome back"
      subtitle="Sign in to manage your properties and people."
      footer={
        <>
          New to PROMA? <Link to="/signup">Create an account</Link>
        </>
      }
    >
      <form className="auth-form" onSubmit={submit}>
        <label>
          Email
          <input
            type="email"
            required
            value={form.email}
            onChange={(event) =>
              setForm({ ...form, email: event.target.value })
            }
          />
        </label>
        <label>
          Password
          <input
            type="password"
            required
            value={form.password}
            onChange={(event) =>
              setForm({ ...form, password: event.target.value })
            }
          />
        </label>
        <label>
          Account type
          <select
            value={form.role}
            onChange={(event) =>
              setForm({ ...form, role: event.target.value })
            }
          >
            <option value="owner">Property Owner</option>
            <option value="manager">Manager</option>
            <option value="admin">Admin</option>
            <option value="tenant">Tenant</option>
            <option value="vendor">Vendor</option>
          </select>
        </label>
        {error && <p className="auth-error">{error}</p>}
        <button className="auth-submit" disabled={loading}>
          {loading ? "Signing in…" : "Sign In"}
        </button>
      </form>
    </AuthShell>
  );
}

export function SignupPage() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    role: "owner",
  });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function submit(event) {
    event.preventDefault();
    setError("");
    setLoading(true);
    try {
      const data = await signup(form);
      saveSession(data);
      navigate(form.role === "owner" ? "/onboarding" : "/tenant", {
        replace: true,
      });
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <AuthShell
      title="Create your account"
      subtitle="Start managing your property journey in minutes."
      footer={
        <>
          Already have an account? <Link to="/login">Sign in</Link>
        </>
      }
    >
      <form className="auth-form" onSubmit={submit}>
        <label>
          Name
          <input
            required
            value={form.name}
            onChange={(event) =>
              setForm({ ...form, name: event.target.value })
            }
          />
        </label>
        <label>
          Email
          <input
            type="email"
            required
            value={form.email}
            onChange={(event) =>
              setForm({ ...form, email: event.target.value })
            }
          />
        </label>
        <label>
          Password
          <input
            type="password"
            minLength="6"
            required
            value={form.password}
            onChange={(event) =>
              setForm({ ...form, password: event.target.value })
            }
          />
        </label>
        <label>
          Account type
          <select
            value={form.role}
            onChange={(event) =>
              setForm({ ...form, role: event.target.value })
            }
          >
            <option value="owner">Property Owner / Manager</option>
            <option value="tenant">Tenant</option>
          </select>
        </label>
        {error && <p className="auth-error">{error}</p>}
        <button className="auth-submit" disabled={loading}>
          {loading ? "Creating account…" : "Get Started"}
        </button>
      </form>
    </AuthShell>
  );
}
