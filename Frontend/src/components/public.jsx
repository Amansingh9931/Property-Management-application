import { useState } from "react";
import { properties, money } from "./data.js";
import {
  Icon,
  PublicHeader,
  PropertyCard,
  Testimonial,
  Footer,
  DetailSpec,
} from "./shared.jsx";
export function LandingPage({ navigate, notify, page }) {
  const [query, setQuery] = useState({
    city: "Bengaluru",
    type: "Any type",
    budget: "Any budget",
  });
  return (
    <>
      <PublicHeader navigate={navigate} page={page} notify={notify} />
      <main className="landing">
        <section className="hero">
          <div className="hero-orb orb-one"></div>
          <div className="hero-orb orb-two"></div>
          <div className="hero-copy">
            <p className="hero-kicker">
              <span></span>India’s simpler way to rent
            </p>
            <h1>
              A home that feels <em>just right.</em>
            </h1>
            <p>
              Discover verified homes, manage rent with ease, and feel at home
              from day one.
            </p>
          </div>
          <form
            className="hero-search"
            onSubmit={(e) => {
              e.preventDefault();
              navigate("listings");
            }}
          >
            <div className="search-field">
              <Icon name="map" />
              <label>
                City or locality
                <select
                  value={query.city}
                  onChange={(e) => setQuery({ ...query, city: e.target.value })}
                >
                  <option>Bengaluru</option>
                  <option>Hyderabad</option>
                  <option>Mumbai</option>
                  <option>Pune</option>
                </select>
              </label>
            </div>
            <div className="search-field">
              <Icon name="home" />
              <label>
                Looking for
                <select
                  value={query.type}
                  onChange={(e) => setQuery({ ...query, type: e.target.value })}
                >
                  <option>Any type</option>
                  <option>Apartment</option>
                  <option>Independent house</option>
                  <option>PG & co-living</option>
                </select>
              </label>
            </div>
            <div className="search-field">
              <span className="rupee-icon">₹</span>
              <label>
                Your budget
                <select
                  value={query.budget}
                  onChange={(e) =>
                    setQuery({ ...query, budget: e.target.value })
                  }
                >
                  <option>Any budget</option>
                  <option>Under ₹25,000</option>
                  <option>₹25,000–₹50,000</option>
                  <option>₹50,000+</option>
                </select>
              </label>
            </div>
            <button className="button hero-submit" type="submit">
              <Icon name="search" size={18} /> Search homes
            </button>
          </form>
          <div className="hero-trust">
            <div className="avatar-stack">
              <span>RK</span>
              <span>PS</span>
              <span>AM</span>
              <span>+</span>
            </div>
            <p>
              <b>12,000+ happy renters</b>
              <br />
              found their place with us
            </p>
            <div className="trust-line"></div>
            <p>
              <b>100% verified listings</b>
              <br />
              real homes, real people
            </p>
          </div>
        </section>
        <section className="feature-strip">
          <div>
            <span className="feature-icon purple">
              <Icon name="shield" />
            </span>
            <p>
              <b>Verified every step</b>
              <small>Homes, owners & agreements</small>
            </p>
          </div>
          <div>
            <span className="feature-icon peach">
              <Icon name="wallet" />
            </span>
            <p>
              <b>Payments made easy</b>
              <small>Rent, receipts & reminders</small>
            </p>
          </div>
          <div>
            <span className="feature-icon mint">
              <Icon name="message" />
            </span>
            <p>
              <b>Here when you need us</b>
              <small>Support that actually helps</small>
            </p>
          </div>
        </section>
        <section className="section featured-section">
          <div className="section-heading">
            <div>
              <p className="eyebrow blue">FIND YOUR SPACE</p>
              <h2>Homes worth coming home to.</h2>
              <p>Hand-picked spaces in the neighborhoods you love.</p>
            </div>
            <button
              className="link-button"
              onClick={() => navigate("listings")}
            >
              View all homes <Icon name="arrow" size={16} />
            </button>
          </div>
          <div className="property-grid">
            {properties.slice(0, 3).map((property) => (
              <PropertyCard
                key={property.id}
                property={property}
                navigate={navigate}
              />
            ))}
          </div>
        </section>
        <section className="owner-callout">
          <div className="owner-card-copy">
            <p className="eyebrow">FOR PROPERTY OWNERS</p>
            <h2>
              More peace of mind.
              <br />
              <em>Less property admin.</em>
            </h2>
            <p>
              One calm place for rent, tenants, maintenance and everything in
              between.
            </p>
            <button
              className="button button-white"
              onClick={() => navigate("owner-overview")}
            >
              Explore Homewise for owners <Icon name="arrow" size={16} />
            </button>
          </div>
          <div className="mini-dashboard">
            <div className="mini-top">
              <span>Monthly collection</span>
              <b>⋮</b>
            </div>
            <strong>₹2,46,000</strong>
            <span className="positive">
              ↗ 12.5% <i>vs. last month</i>
            </span>
            <div className="mini-bars">
              <i style={{ height: "38%" }}></i>
              <i style={{ height: "55%" }}></i>
              <i style={{ height: "42%" }}></i>
              <i style={{ height: "70%" }}></i>
              <i style={{ height: "62%" }}></i>
              <i className="last" style={{ height: "89%" }}></i>
            </div>
            <div className="mini-labels">
              <span>Jul</span>
              <span>Aug</span>
              <span>Sep</span>
              <span>Oct</span>
              <span>Nov</span>
              <span>Dec</span>
            </div>
            <div className="mini-due">
              <span>◷</span>
              <p>
                <b>3 actions need attention</b>
                <small>View your workspace</small>
              </p>
              <Icon name="arrow" size={15} />
            </div>
          </div>
        </section>
        <section className="section testimonial-section">
          <div className="section-heading">
            <div>
              <p className="eyebrow blue">REAL STORIES</p>
              <h2>Home is more than an address.</h2>
            </div>
            <div className="carousel-buttons">
              <button>
                <Icon name="arrow" size={18} />
              </button>
              <button>
                <Icon name="arrow" size={18} />
              </button>
            </div>
          </div>
          <div className="testimonials">
            <Testimonial
              avatar="AK"
              className="blue-avatar"
              name="Akanksha Kapoor"
              role="Tenant, Bengaluru"
            >
              Finding a place usually feels exhausting. This felt thoughtful,
              transparent, and surprisingly easy.
            </Testimonial>
            <Testimonial
              featured
              avatar="VD"
              className="gold-avatar"
              name="Vikram Desai"
              role="Property owner, Bengaluru"
            >
              The rent reminders and maintenance updates have given me back so
              much mental space. I finally know everything is in hand.
            </Testimonial>
            <Testimonial
              avatar="NT"
              className="mint-avatar"
              name="Nandita Thomas"
              role="Tenant, Hyderabad"
            >
              Every document was where I needed it. Even moving in felt like
              less of a maze.
            </Testimonial>
          </div>
        </section>
      </main>
      <Footer navigate={navigate} />
    </>
  );
}

export function ListingsPage({ navigate, notify, page }) {
  const [view, setView] = useState("grid");
  const [filters, setFilters] = useState({
    bhk: "Any BHK",
    furnished: "Any furnishing",
    purpose: "Rent",
  });
  const [sort, setSort] = useState("Recommended");
  return (
    <>
      <PublicHeader navigate={navigate} page={page} notify={notify} />
      <main className="listing-page">
        <div className="listing-intro">
          <div>
            <p className="eyebrow blue">BENGALURU · 128 HOMES</p>
            <h1>Find a place you’ll love coming back to.</h1>
            <p>Verified homes, thoughtful details, no surprises.</p>
          </div>
          <button
            className="near-button"
            onClick={() =>
              notify("Location access requested. Showing homes nearest to you.")
            }
          >
            <Icon name="map" size={17} /> Near me
          </button>
        </div>
        <div className="listing-toolbar">
          <div className="filter-pills">
            <button className="filter-primary">
              <Icon name="filter" size={16} /> Filters <span>3</span>
            </button>
            <select
              value={filters.bhk}
              onChange={(e) => setFilters({ ...filters, bhk: e.target.value })}
            >
              <option>Any BHK</option>
              <option>1 BHK</option>
              <option>2 BHK</option>
              <option>3 BHK</option>
            </select>
            <select
              value={filters.furnished}
              onChange={(e) =>
                setFilters({ ...filters, furnished: e.target.value })
              }
            >
              <option>Any furnishing</option>
              <option>Fully furnished</option>
              <option>Semi-furnished</option>
              <option>Unfurnished</option>
            </select>
            <button
              className="filter-chip selected"
              onClick={() =>
                setFilters({
                  ...filters,
                  purpose: filters.purpose === "Rent" ? "Buy" : "Rent",
                })
              }
            >
              {filters.purpose === "Rent" ? "For rent" : "For sale"}{" "}
              <Icon name="close" size={14} />
            </button>
          </div>
          <div className="view-controls">
            <label>
              Sort by{" "}
              <select value={sort} onChange={(e) => setSort(e.target.value)}>
                <option>Recommended</option>
                <option>Price: low to high</option>
                <option>Newest first</option>
              </select>
            </label>
            <div className="view-toggle">
              <button
                className={view === "grid" ? "active" : ""}
                onClick={() => setView("grid")}
                aria-label="Grid view"
              >
                <Icon name="grid" />
              </button>
              <button
                className={view === "map" ? "active" : ""}
                onClick={() => setView("map")}
                aria-label="Map view"
              >
                <Icon name="map" />
              </button>
            </div>
          </div>
        </div>
        {view === "grid" ? (
          <div className="listing-content">
            <aside className="filters-panel">
              <div className="filter-title">
                <b>Filters</b>
                <button
                  onClick={() =>
                    setFilters({
                      bhk: "Any BHK",
                      furnished: "Any furnishing",
                      purpose: "Rent",
                    })
                  }
                >
                  Clear all
                </button>
              </div>
              <FilterGroup
                title="Monthly rent"
                options={[
                  "Under ₹20,000",
                  "₹20,000 – ₹35,000",
                  "₹35,000 – ₹50,000",
                  "Above ₹50,000",
                ]}
              />
              <FilterGroup
                title="Property type"
                options={[
                  "Apartment",
                  "Independent house",
                  "Villa",
                  "PG & co-living",
                ]}
              />
              <FilterGroup
                title="Amenities"
                options={["Parking", "Pet friendly", "Gym", "Power backup"]}
              />
            </aside>
            <section className="listing-grid">
              {properties.map((property) => (
                <PropertyCard
                  key={property.id}
                  property={property}
                  navigate={navigate}
                  compact
                />
              ))}
            </section>
          </div>
        ) : (
          <MapView properties={properties} navigate={navigate} />
        )}
      </main>
    </>
  );
}

export function FilterGroup({ title, options }) {
  const [open, setOpen] = useState(true);
  return (
    <section className="filter-group">
      <button onClick={() => setOpen(!open)}>
        <b>{title}</b>
        <Icon name="chevron" size={16} />
      </button>
      {open && (
        <div>
          {options.map((option) => (
            <label key={option}>
              <input type="checkbox" /> <span>{option}</span>
            </label>
          ))}
        </div>
      )}
    </section>
  );
}

export function MapView({ properties: mapProperties, navigate }) {
  return (
    <section className="map-view">
      <div className="map-canvas">
        <div className="map-grid-lines"></div>
        <span className="map-area hsr">HSR Layout</span>
        <span className="map-area indira">Indiranagar</span>
        <span className="map-area kora">Koramangala</span>
        {mapProperties.slice(0, 5).map((item, index) => (
          <button
            key={item.id}
            className={`map-pin pin-${index}`}
            onClick={() => navigate("property")}
          >
            {money(item.price)}
          </button>
        ))}
        <span className="you-are-here">You are here</span>
      </div>
      <aside className="map-results">
        <b>Homes near you</b>
        {mapProperties.slice(0, 3).map((property) => (
          <button key={property.id} onClick={() => navigate("property")}>
            <img src={property.image} alt="" />
            <span>
              <strong>{property.title}</strong>
              <small>{money(property.price)} / mo</small>
            </span>
            <Icon name="arrow" size={15} />
          </button>
        ))}
      </aside>
    </section>
  );
}

export function PropertyDetailPage({ navigate, notify, page }) {
  const property = properties[0];
  const [activeImage, setActiveImage] = useState(property.image);
  const [sent, setSent] = useState(false);
  const gallery = [
    property.image,
    "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=1000&q=85",
    "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1000&q=85",
    "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1000&q=85",
  ];
  return (
    <>
      <PublicHeader navigate={navigate} page={page} notify={notify} />
      <main className="detail-page">
        <button className="back-link" onClick={() => navigate("listings")}>
          ← Back to all homes
        </button>
        <div className="detail-gallery">
          <img
            className="gallery-main"
            src={activeImage}
            alt="Sunlit apartment living room"
          />
          <div className="gallery-side">
            {gallery.slice(1, 3).map((src) => (
              <button key={src} onClick={() => setActiveImage(src)}>
                <img src={src} alt="Apartment gallery" />
              </button>
            ))}
          </div>
          <button
            className="all-photos"
            onClick={() => setActiveImage(gallery[3])}
          >
            <Icon name="grid" size={16} /> View all 14 photos
          </button>
        </div>
        <div className="detail-layout">
          <article className="detail-content">
            <div className="detail-title">
              <div>
                <p className="eyebrow blue">
                  <Icon name="check" size={14} /> VERIFIED HOME
                </p>
                <h1>{property.title}</h1>
                <p className="detail-address">
                  <Icon name="map" size={16} /> 12th Main Road, Indiranagar,
                  Bengaluru
                </p>
              </div>
              <button
                className="share-save"
                onClick={() => notify("Property saved to your wishlist.")}
              >
                <Icon name="heart" size={19} />
              </button>
            </div>
            <div className="quick-specs">
              <DetailSpec
                icon="home"
                title="2 bedrooms"
                copy="Ideal for a small family"
              />
              <DetailSpec
                icon="grid"
                title="1,120 sq ft"
                copy="Thoughtfully designed"
              />
              <DetailSpec
                icon="building"
                title="3rd floor"
                copy="With lift access"
              />
            </div>
            <section className="detail-section">
              <h2>A little about this home</h2>
              <p>
                Light-filled and calm, this welcoming 2BHK is made for easy
                everyday living. It sits on a quiet, tree-lined street while
                keeping you close to Indiranagar’s cafes, metro, and everything
                else you need.
              </p>
              <p>
                The home has a spacious living area, two well-sized bedrooms,
                and a balcony that catches the morning sun.
              </p>
            </section>
            <section className="detail-section">
              <h2>Everything you need, close by</h2>
              <div className="amenity-grid">
                {[
                  ["⌁", "High-speed Wi-Fi"],
                  ["P", "Covered parking"],
                  ["ϟ", "24/7 power backup"],
                  ["◈", "Security & CCTV"],
                  ["↕", "Lift access"],
                  ["♡", "Pet friendly"],
                ].map(([icon, name]) => (
                  <div key={name}>
                    <span className="amenity-symbol">{icon}</span>
                    {name}
                  </div>
                ))}
              </div>
            </section>
            <section className="detail-section neighborhood">
              <div>
                <h2>Right where you want to be</h2>
                <p>Walk to cafés, parks, essentials and the metro.</p>
              </div>
              <div className="neighborhood-map">
                <span>Indiranagar</span>
                <i className="detail-pin">
                  <Icon name="map" size={21} />
                </i>
                <small>
                  0.5 km from
                  <br />
                  Indiranagar Metro
                </small>
              </div>
            </section>
            <section className="detail-section">
              <div className="section-heading">
                <div>
                  <h2>Similar homes you may love</h2>
                  <p>More lovely spaces in your neighborhood.</p>
                </div>
                <button
                  className="link-button"
                  onClick={() => navigate("listings")}
                >
                  See all <Icon name="arrow" size={15} />
                </button>
              </div>
              <div className="similar-grid">
                {properties.slice(3, 5).map((item) => (
                  <PropertyCard
                    key={item.id}
                    property={item}
                    navigate={navigate}
                    compact
                  />
                ))}
              </div>
            </section>
          </article>
          <aside className="enquiry-card">
            <p className="eyebrow blue">AVAILABLE NOW</p>
            <h2>
              {money(property.price)}
              <small>/ month</small>
            </h2>
            <p className="deposit">Security deposit · ₹64,000</p>
            <div className="line"></div>
            {sent ? (
              <div className="success-message">
                <span>
                  <Icon name="check" />
                </span>
                <h3>Request sent!</h3>
                <p>The owner will be in touch within one business day.</p>
              </div>
            ) : (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  setSent(true);
                }}
              >
                <label>
                  Your name
                  <input required placeholder="Enter your name" />
                </label>
                <label>
                  Phone number
                  <input required type="tel" placeholder="Enter your number" />
                </label>
                <label>
                  When would you like to visit?
                  <select defaultValue="">
                    <option value="" disabled>
                      Select a date
                    </option>
                    <option>Tomorrow, 11:00 AM</option>
                    <option>Saturday, 4:00 PM</option>
                    <option>Sunday, 11:30 AM</option>
                  </select>
                </label>
                <button
                  className="button button-dark full-button"
                  type="submit"
                >
                  Schedule a visit <Icon name="arrow" size={16} />
                </button>
                <button
                  type="button"
                  className="outline-button full-button"
                  onClick={() =>
                    notify("Your enquiry has been sent to the owner.")
                  }
                >
                  Send an enquiry
                </button>
              </form>
            )}
            <small className="enquiry-note">
              <Icon name="shield" size={14} /> Your details stay private. No
              spam, ever.
            </small>
          </aside>
        </div>
      </main>
    </>
  );
}
