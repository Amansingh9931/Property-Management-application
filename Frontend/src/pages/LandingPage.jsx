function LandingPage() {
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
          <a className="header-cta" href="#services">
            Explore PROMA
          </a>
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
            <a className="button button-primary" href="#services">
              Discover the platform
              <span aria-hidden="true">↗</span>
            </a>
            <a className="button button-secondary" href="#about">
              Why PROMA
            </a>
          </div>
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
