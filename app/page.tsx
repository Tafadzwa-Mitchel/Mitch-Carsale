import Image from 'next/image';

export default function HomePage() {
  const vehicles = [
    { name: 'Roadster', image: '/Vehicles/roadster.jpg' },
    { name: 'SUV Elite', image: '/Vehicles/SUV_elite.jpg' },
    { name: 'Electric Touring', image: '/Vehicles/electric_touring.jpg' },
  ];

  return (
    <main className="page-shell">
      <section className="hero-section">
        <div className="hero-copy">
          <span className="eyebrow">Mitch Carsale</span>
          <h1>Discover luxury vehicles with effortless confidence.</h1>
          <p>
            Shop curated cars, get fast financing, and experience a premium journey
            built for modern drivers.
          </p>
          <div className="hero-actions">
            <a href="#inventory" className="button primary">
              View inventory
            </a>
            <a href="#experience" className="button secondary">
              Why Mitch Carsale
            </a>
          </div>
        </div>
        <div className="hero-card">
          <div className="highlight-pill">Best-in-class trade offers</div>
          <h2>Your next car awaits</h2>
          <p>Search premium models, secure financing, and schedule a test drive in minutes.</p>
          <div className="stat-grid">
            <div>
              <span>500+</span>
              <p>Ready vehicles</p>
            </div>
            <div>
              <span>4.9/5</span>
              <p>Customer rating</p>
            </div>
          </div>
        </div>
      </section>

      <section id="inventory" className="showroom-section">
        <div className="section-head">
          <p className="section-label">Featured collection</p>
          <h2>High-performance cars with exceptional value.</h2>
        </div>
        <div className="card-grid">
          {vehicles.map((vehicle) => (
            <article key={vehicle.name} className="inventory-card">
              <div className="inventory-image">
                <Image
                  src={vehicle.image}
                  alt={vehicle.name}
                  fill
                  style={{ objectFit: 'cover' }}
                />
              </div>
              <h3>{vehicle.name}</h3>
              <p>Stylish design, advanced safety, and seamless driving comfort.</p>
              <a href="#contact" className="button text-link">
                Book a consultation
              </a>
            </article>
          ))}
        </div>
      </section>

      <section id="experience" className="features-section">
        <div className="section-head">
          <p className="section-label">Smooth purchase journey</p>
          <h2>Carefully designed for every step.</h2>
        </div>
        <div className="feature-columns">
          <div className="feature-card">
            <h3>Transparent pricing</h3>
            <p>Clear offers and no surprises so you can buy with confidence.</p>
          </div>
          <div className="feature-card">
            <h3>Fast approvals</h3>
            <p>Finance decisions in minutes with expert support.</p>
          </div>
          <div className="feature-card">
            <h3>Personalized service</h3>
            <p>Dedicated advisors help match you to the perfect vehicle.</p>
          </div>
        </div>
      </section>

      <section className="testimonial-section">
        <div className="testimonial-card">
          <p>
            “Mitch Carsale made buying my dream car completely effortless. The team
            was responsive and the whole process felt premium.”
          </p>
          <div>
            <strong>Jordan Reed</strong>
            <span>Happy owner</span>
          </div>
        </div>
      </section>

      <section id="contact" className="contact-section">
        <div className="section-head">
          <p className="section-label">Connect with us</p>
          <h2>Ready to upgrade your drive?</h2>
        </div>
        <div className="contact-grid">
          <div>
            <p className="contact-copy">
              Reach out for tailored recommendations, test drive scheduling, or
              vehicle appraisal.
            </p>
            <ul className="contact-list">
              <li>📍 Harare,Zimbabwe</li>
              <li>✉️ hello@mitchcarsale.com</li>
              <li>📞 (263) 715433506</li>
            </ul>
          </div>
          <form className="contact-form">
            <label>
              Name
              <input type="text" placeholder="Your full name" />
            </label>
            <label>
              Email
              <input type="email" placeholder="you@example.com" />
            </label>
            <label>
              Message
              <textarea placeholder="Tell us what you're looking for" />
            </label>
            <button type="submit" className="button primary">
              Send message
            </button>
          </form>
        </div>
      </section>
    </main>
  );
}
