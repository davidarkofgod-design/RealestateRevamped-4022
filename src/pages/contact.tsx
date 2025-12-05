import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import '../styles/galaxy-homes.css';

export default function Contact() {
  useEffect(() => {
    document.title = 'Contact Us - Galaxy Homes';
  }, []);

  return (
    <>
      <header>
        <nav>
          <div className="logo">🌌 Galaxy Homes</div>
          <ul className="nav-links">
            <li><Link to="/">Home</Link></li>
            <li><Link to="/mansions">Mansions</Link></li>
            <li><Link to="/penthouses">Penthouses</Link></li>
            <li><Link to="/apartments">Apartments</Link></li>
            <li><Link to="/amenities">Amenities</Link></li>
            <li><Link to="/contact" className="active">Contact</Link></li>
          </ul>
        </nav>
      </header>

      <main>
        <section className="contact-section">
          <h1 style={{ textAlign: 'center' }}>Get in Touch</h1>
          <article>
            <p style={{ fontSize: '1.2rem', color: 'var(--text-secondary)', textAlign: 'center', marginBottom: '3rem' }}>
              Ready to find your dream luxury property? Our team is here to assist you 
              every step of the way. Contact us today to schedule a private viewing.
            </p>
          </article>

          <article className="contact-card">
            <section className="founder-info">
              <h2 className="founder-name">David Ahiaku</h2>
              <p className="founder-title">Founder & CEO</p>
              <p style={{ color: 'var(--text-secondary)', lineHeight: '1.8', marginTop: '1rem' }}>
                With over 15 years of experience in luxury real estate, David Ahiaku founded 
                Galaxy Homes with a vision to redefine premium property services. His 
                commitment to excellence and personalized service has helped hundreds of 
                clients find their perfect home.
              </p>
              <div style={{ 
                marginTop: '2rem', 
                padding: '1.5rem', 
                background: 'var(--glass-bg)', 
                borderRadius: '10px' 
              }}>
                <h3 style={{ fontSize: '1.3rem', marginBottom: '1rem', color: 'var(--accent-color)' }}>
                  Achievements & Recognition
                </h3>
                <ul className="features-list">
                  <li>Top 1% Luxury Real Estate Agent Nationwide</li>
                  <li>$2 Billion+ in Career Sales</li>
                  <li>Featured in Forbes & Wall Street Journal</li>
                  <li>International Real Estate Excellence Award 2023</li>
                  <li>MBA in Real Estate Development, Harvard</li>
                </ul>
              </div>
            </section>

            <h2 style={{ marginTop: '3rem', marginBottom: '1.5rem' }}>Contact Information</h2>
            <ul className="contact-info">
              <li>
                <strong>Email:</strong> david@galaxyhomes.com
              </li>
              <li>
                <strong>Phone:</strong> +1 (555) 123-4567
              </li>
              <li>
                <strong>Office:</strong> 123 Stellar Boulevard, Luxury District, CA 90210
              </li>
              <li>
                <strong>Hours:</strong> Monday - Saturday: 9:00 AM - 7:00 PM
              </li>
            </ul>

            <section style={{ marginTop: '3rem' }}>
              <h2 style={{ marginBottom: '1.5rem' }}>Our Office Locations</h2>
              <table style={{ marginTop: '1rem' }}>
                <thead>
                  <tr>
                    <th>City</th>
                    <th>Address</th>
                    <th>Phone</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>Los Angeles</td>
                    <td>123 Stellar Blvd, Beverly Hills</td>
                    <td>(555) 123-4567</td>
                  </tr>
                  <tr>
                    <td>New York</td>
                    <td>789 Park Avenue, Manhattan</td>
                    <td>(555) 234-5678</td>
                  </tr>
                  <tr>
                    <td>Miami</td>
                    <td>456 Ocean Drive, South Beach</td>
                    <td>(555) 345-6789</td>
                  </tr>
                  <tr>
                    <td>San Francisco</td>
                    <td>321 Golden Gate Ave, Nob Hill</td>
                    <td>(555) 456-7890</td>
                  </tr>
                </tbody>
              </table>
            </section>

            <section style={{ marginTop: '3rem' }}>
              <h2 style={{ marginBottom: '1.5rem' }}>Why Work With Us</h2>
              <ol style={{ 
                listStylePosition: 'inside',
                background: 'rgba(156, 39, 176, 0.05)', 
                borderRadius: '10px', 
                padding: '2rem' 
              }}>
                <li style={{ padding: '0.8rem', margin: '0.5rem 0' }}>
                  <strong>Personalized Service:</strong> Dedicated attention to your unique needs and preferences
                </li>
                <li style={{ padding: '0.8rem', margin: '0.5rem 0' }}>
                  <strong>Expert Market Knowledge:</strong> Deep understanding of luxury real estate markets
                </li>
                <li style={{ padding: '0.8rem', margin: '0.5rem 0' }}>
                  <strong>Exclusive Access:</strong> Early access to off-market and pre-listing properties
                </li>
                <li style={{ padding: '0.8rem', margin: '0.5rem 0' }}>
                  <strong>Full-Service Support:</strong> Assistance from viewing through closing and beyond
                </li>
                <li style={{ padding: '0.8rem', margin: '0.5rem 0' }}>
                  <strong>International Network:</strong> Connections with luxury brokers worldwide
                </li>
                <li style={{ padding: '0.8rem', margin: '0.5rem 0' }}>
                  <strong>Proven Track Record:</strong> Hundreds of successful transactions and satisfied clients
                </li>
              </ol>
            </section>

            <section style={{ marginTop: '3rem' }}>
              <h2 style={{ marginBottom: '1.5rem' }}>Schedule a Consultation</h2>
              <p style={{ color: 'var(--text-secondary)', marginBottom: '2rem' }}>
                Ready to begin your luxury property journey? Contact us today to schedule 
                a private consultation with David Ahiaku or one of our expert agents.
              </p>
              <div style={{ 
                display: 'flex', 
                gap: '1rem', 
                flexWrap: 'wrap',
                justifyContent: 'center',
                marginTop: '2rem'
              }}>
                <a 
                  href="mailto:david@galaxyhomes.com" 
                  className="cta-button"
                  style={{ textDecoration: 'none' }}
                >
                  Email Us
                </a>
                <a 
                  href="tel:+15551234567" 
                  className="cta-button"
                  style={{ 
                    textDecoration: 'none',
                    background: 'var(--glass-bg)',
                    border: '2px solid var(--accent-color)'
                  }}
                >
                  Call Now
                </a>
              </div>
            </section>

            <section style={{ marginTop: '3rem', textAlign: 'center' }}>
              <h3 style={{ marginBottom: '1rem' }}>Follow Us</h3>
              <div style={{ 
                display: 'flex', 
                gap: '2rem', 
                justifyContent: 'center',
                fontSize: '2rem'
              }}>
                <span style={{ cursor: 'pointer', transition: 'transform 0.3s' }}>📘</span>
                <span style={{ cursor: 'pointer', transition: 'transform 0.3s' }}>📷</span>
                <span style={{ cursor: 'pointer', transition: 'transform 0.3s' }}>🐦</span>
                <span style={{ cursor: 'pointer', transition: 'transform 0.3s' }}>💼</span>
              </div>
            </section>
          </article>
        </section>
      </main>

      <footer>
        <p>&copy; 2024 Galaxy Homes. All rights reserved. | Founded by David Ahiaku</p>
      </footer>
    </>
  );
}
