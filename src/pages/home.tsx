import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import '../styles/galaxy-homes.css';

export default function Home() {
  useEffect(() => {
    document.title = 'Galaxy Homes - Luxury Living Among the Stars';
  }, []);

  return (
    <>
      <header>
        <nav>
          <div className="logo">🌌 Galaxy Homes</div>
          <ul className="nav-links">
            <li><Link to="/" className="active">Home</Link></li>
            <li><Link to="/mansions">Mansions</Link></li>
            <li><Link to="/penthouses">Penthouses</Link></li>
            <li><Link to="/apartments">Apartments</Link></li>
            <li><Link to="/amenities">Amenities</Link></li>
            <li><Link to="/contact">Contact</Link></li>
          </ul>
        </nav>
      </header>

      <main>
        <section className="hero-section">
          <h1 className="floating">Galaxy Homes</h1>
          <p className="tagline">Luxury Living Among the Stars</p>
          <Link to="/mansions" className="cta-button">Explore Properties</Link>
        </section>

        <section className="content-section galaxy-container">
          <h2>Welcome to Galaxy Homes</h2>
          <article>
            <p style={{ fontSize: '1.2rem', color: 'var(--text-secondary)', maxWidth: '800px', margin: '0 auto 3rem', textAlign: 'center' }}>
              Discover the finest collection of luxury properties that transcend ordinary living. 
              From magnificent mansions to stunning penthouses and modern apartments, we offer 
              residences that are truly out of this world.
            </p>
          </article>

          <div className="stats-section">
            <div className="stat-card">
              <span className="stat-number">50+</span>
              <span className="stat-label">Luxury Properties</span>
            </div>
            <div className="stat-card">
              <span className="stat-number">500+</span>
              <span className="stat-label">Happy Clients</span>
            </div>
            <div className="stat-card">
              <span className="stat-number">15</span>
              <span className="stat-label">Prime Locations</span>
            </div>
            <div className="stat-card">
              <span className="stat-number">24/7</span>
              <span className="stat-label">Concierge Service</span>
            </div>
          </div>

          <section className="why-choose">
            <h2>Why Choose Galaxy Homes?</h2>
            <ol>
              <li><strong>Unmatched Luxury:</strong> Every property is meticulously selected for its exceptional quality and premium features</li>
              <li><strong>Prime Locations:</strong> All our properties are situated in the most prestigious neighborhoods</li>
              <li><strong>Full-Service Experience:</strong> From viewing to closing, we handle every detail with professional care</li>
              <li><strong>Expert Guidance:</strong> Our team of experienced real estate professionals ensures a seamless experience</li>
              <li><strong>Exclusive Amenities:</strong> Access to world-class facilities including pools, gyms, and concierge services</li>
            </ol>
          </section>

          <h2 style={{ marginTop: '4rem', textAlign: 'center' }}>Featured Properties</h2>
          
          <div className="properties-grid">
            <article className="property-card">
              <img src="/mansion-one.png" alt="Luxury Mansion" className="property-image" />
              <div className="property-info">
                <h3>Royal Estate Mansion</h3>
                <p>
                  Experience the pinnacle of luxury living in this magnificent estate. 
                  This architectural masterpiece features soaring ceilings, marble floors, 
                  and floor-to-ceiling windows that flood the space with natural light.
                </p>
                <ul className="features-list">
                  <li>8 Bedrooms, 10 Bathrooms</li>
                  <li>Private Pool & Tennis Court</li>
                  <li>Home Theater & Wine Cellar</li>
                  <li>10,000 sq ft Living Space</li>
                </ul>
                <div className="price">$12,500,000</div>
              </div>
            </article>

            <article className="property-card reverse">
              <img src="/penthouse-one.png" alt="Luxury Penthouse" className="property-image glass-effect" />
              <div className="property-info">
                <h3>Skyline Penthouse Suite</h3>
                <p>
                  Perched atop a prestigious high-rise, this penthouse offers breathtaking 
                  360-degree city views. Floor-to-ceiling windows, a private terrace, 
                  and ultra-modern design create an unparalleled urban sanctuary.
                </p>
                <ul className="features-list">
                  <li>4 Bedrooms, 5 Bathrooms</li>
                  <li>Private Rooftop Terrace</li>
                  <li>Smart Home Technology</li>
                  <li>5,500 sq ft Interior</li>
                </ul>
                <div className="price">$8,750,000</div>
              </div>
            </article>

            <article className="property-card">
              <img src="/apartment-one.png" alt="Modern Apartment" className="property-image glass-effect" />
              <div className="property-info">
                <h3>Metropolitan Luxury Apartment</h3>
                <p>
                  Modern elegance meets sophisticated design in this stunning apartment. 
                  Located in the heart of the city, enjoy contemporary living with 
                  access to premium building amenities and concierge services.
                </p>
                <ul className="features-list">
                  <li>3 Bedrooms, 3 Bathrooms</li>
                  <li>Gourmet Kitchen</li>
                  <li>Building Gym & Pool Access</li>
                  <li>2,800 sq ft Living Area</li>
                </ul>
                <div className="price">$2,950,000</div>
              </div>
            </article>
          </div>
        </section>
      </main>

      <footer>
        <p>&copy; 2024 Galaxy Homes. All rights reserved. | Founded by David Ahiaku</p>
      </footer>
    </>
  );
}
