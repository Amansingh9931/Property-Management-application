import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { dashboardForRole, getSession, login, saveSession } from "../auth.js";

function LandingPage() {
  const navigate = useNavigate();
  const session = getSession();
  const [demoLoading, setDemoLoading] = useState(false);
  const [demoError, setDemoError] = useState("");

  async function startDemo() {
    setDemoLoading(true);
    setDemoError("");
    try {
      const data = await login("demo@proma.app", "demo123", "owner");
      saveSession(data);
      localStorage.setItem("demoMode", "true");
      navigate("/app/overview?demo=true");
    } catch (error) {
      setDemoError(error.message);
    } finally {
      setDemoLoading(false);
    }
  }

  return (
    <div className="landing-page">
      <section className="hero" id="home">
        <video
          className="hero-video"
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          aria-hidden="true"
        >
          <source src="/PROMAlanding.mp4" type="video/mp4" />
        </video>
        <div className="hero-overlay" />

        <header className="site-header">
          <a className="brand" href="#home" aria-label="PROMA home">
            <img
              src="/proma-brand-assets/proma-logo.svg"
              alt="PROMA"
              className="brand-logo"
            />
          </a>
          <nav className="nav-links" aria-label="Main navigation">
            <a href="#services">Services</a>
            <a href="#about">About</a>
          </nav>
          <div className="header-actions">
            {session ? (
              <Link
                className="header-cta"
                to={dashboardForRole(session.user.role)}
              >
                Go to Dashboard
              </Link>
            ) : (
              <>
                <Link className="header-login" to="/login">
                  Sign In
                </Link>
                <Link className="header-cta" to="/signup">
                  Get Started
                </Link>
              </>
            )}
          </div>
        </header>

        <main className="hero-content">
          <p className="eyebrow">Property management, simplified</p>
          <h1>
            Spaces run better
            <span>when everything connects.</span>
          </h1>
          <p className="hero-copy">
            PROMA brings property operations, tenants, rent, and maintenance
            together in one clear experience.
          </p>
          <div className="hero-actions">
            {session ? (
              <Link
                className="button button-primary"
                to={dashboardForRole(session.user.role)}
              >
                Go to Dashboard
                <span aria-hidden="true">↗</span>
              </Link>
            ) : (
              <Link className="button button-primary" to="/signup">
                Get Started
                <span aria-hidden="true">↗</span>
              </Link>
            )}
            {!session && (
              <Link className="button button-secondary" to="/login">
                Sign In
              </Link>
            )}
            {!session && (
              <button
                className="button button-demo"
                type="button"
                onClick={startDemo}
                disabled={demoLoading}
              >
                {demoLoading ? "Opening demo…" : "Try Live Demo"}
              </button>
            )}
          </div>
          {demoError && <p className="landing-error">{demoError}</p>}
          {!session && (
            <a className="landing-explore" href="#services">
              Explore PROMA
              <span aria-hidden="true">↗</span>
            </a>
          )}
        </main>

        <div className="hero-footer">
          <span>Built for owners</span>
          <span>Made for tenants</span>
          <span>Designed for clarity</span>
        </div>
      </section>

      <section className="services-section" id="services">
        <div className="section-heading">
          <p>One connected platform</p>
          <h2>Everything your property needs, in one place.</h2>
        </div>
        <div className="service-grid">
          <article>
            <span>01</span>
            <h3>Properties & units</h3>
            <p>Keep every address, unit, lease, and document organized.</p>
          </article>
          <article>
            <span>02</span>
            <h3>Rent & payments</h3>
            <p>
              Track dues, record payments, and keep a clear payment history.
            </p>
          </article>
          <article>
            <span>03</span>
            <h3>Maintenance</h3>
            <p>Move requests from reporting to resolution without the noise.</p>
          </article>
        </div>
      </section>

      <section className="about-section" id="about">
        <p>THE PROMA APPROACH</p>
        <h2>Less administration. More time for what matters.</h2>
      </section>
    </div>
  );
}

export default LandingPage;
