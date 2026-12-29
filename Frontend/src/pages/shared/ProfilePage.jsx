import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  clearSession,
  changePassword,
  deleteProfile,
  getProfile,
  saveSession,
  updateProfile,
} from "../../auth.js";
import { Icon, PageHeader } from "../../components/shared.jsx";

export default function ProfilePage({ role, notify }) {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    name: "",
    email: "",
  });
  const [passwordForm, setPasswordForm] = useState({
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
  });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;
    getProfile()
      .then((profile) => {
        if (active) {
          setForm({ name: profile.name, email: profile.email });
          setLoading(false);
        }
      })
      .catch((requestError) => {
        if (active) {
          setError(requestError.message);
          setLoading(false);
        }
      });
    return () => {
      active = false;
    };
  }, []);

  async function submit(event) {
    event.preventDefault();
    setSaving(true);
    setError("");
    try {
      const data = await updateProfile({
        name: form.name,
        email: form.email,
      });
      saveSession(data);
      setForm({ name: data.user.name, email: data.user.email });
      notify("Profile updated.");
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setSaving(false);
    }
  }

  async function submitPassword(event) {
    event.preventDefault();
    setSaving(true);
    setError("");
    if (passwordForm.newPassword !== passwordForm.confirmPassword) {
      setError("New passwords do not match.");
      setSaving(false);
      return;
    }
    try {
      await changePassword(
        passwordForm.currentPassword,
        passwordForm.newPassword,
      );
      setPasswordForm({
        currentPassword: "",
        newPassword: "",
        confirmPassword: "",
      });
      notify("Password changed.");
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setSaving(false);
    }
  }

  async function removeAccount() {
    if (!window.confirm("Delete your account? This action cannot be undone.")) {
      return;
    }
    setSaving(true);
    setError("");
    try {
      await deleteProfile();
      clearSession();
      navigate("/login", { replace: true });
    } catch (requestError) {
      setError(requestError.message);
      setSaving(false);
    }
  }

  return (
    <div className="dash-page">
      <PageHeader
        eyebrow="ACCOUNT SETTINGS"
        title="Profile management"
        description={`Update your ${role} account details or delete your account.`}
      />
      <section className="panel" style={{ maxWidth: 720 }}>
        {loading ? (
          <p>Loading profile…</p>
        ) : (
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
            {error && <p className="auth-error">{error}</p>}
            <button className="auth-submit" disabled={saving}>
              {saving ? "Saving…" : "Save profile"}
            </button>
          </form>
        )}
        {!loading && (
          <form
            className="auth-form"
            onSubmit={submitPassword}
            style={{ marginTop: 32, borderTop: "1px solid #e6e8ef", paddingTop: 24 }}
          >
            <h2>Change password</h2>
            <label>
              Current password
              <input
                type="password"
                required
                value={passwordForm.currentPassword}
                onChange={(event) =>
                  setPasswordForm({
                    ...passwordForm,
                    currentPassword: event.target.value,
                  })
                }
              />
            </label>
            <label>
              New password
              <input
                type="password"
                minLength="6"
                required
                value={passwordForm.newPassword}
                onChange={(event) =>
                  setPasswordForm({
                    ...passwordForm,
                    newPassword: event.target.value,
                  })
                }
              />
            </label>
            <label>
              Confirm new password
              <input
                type="password"
                minLength="6"
                required
                value={passwordForm.confirmPassword}
                onChange={(event) =>
                  setPasswordForm({
                    ...passwordForm,
                    confirmPassword: event.target.value,
                  })
                }
              />
            </label>
            {error && <p className="auth-error">{error}</p>}
            <button className="auth-submit" disabled={saving}>
              {saving ? "Saving…" : "Change password"}
            </button>
          </form>
        )}
        {!loading && (
          <div style={{ marginTop: 32, borderTop: "1px solid #e6e8ef", paddingTop: 24 }}>
            <h2>Delete account</h2>
            <p>Remove your account permanently. Accounts with active property or lease records cannot be deleted.</p>
            <button
              className="text-danger"
              type="button"
              disabled={saving}
              onClick={removeAccount}
            >
              <Icon name="close" size={15} /> Delete account
            </button>
          </div>
        )}
      </section>
    </div>
  );
}
