import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import '../styles/galaxy-homes.css';

export default function Penthouses() {
  useEffect(() => {
    document.title = 'Luxury Penthouses - Galaxy Homes';
  }, []);

  return (
    <>
      <header>
        <nav>
          <div className="logo">🌌 Galaxy Homes</div>
          <ul className="nav-links">
            <li><Link to="/">Home</Link></li>
            <li><Link to="/mansions">Mansions</Link></li>
            <li><Link to="/penthouses" className="active">Penthouses</Link></li>
            <li><Link to="/apartments">Apartments</Link></li>
            <li><Link to="/amenities">Amenities</Link></li>
            <li><Link to="/contact">Contact</Link></li>
          </ul>
        </nav>
      </header>

      <main>
        <section className="content-section galaxy-container">
          <h1>Spectacular Penthouses</h1>
          <article>
            <p style={{ fontSize: '1.2rem', color: 'var(--text-secondary)', maxWidth: '900px', margin: '0 auto 3rem', textAlign: 'center' }}>
              Elevate your lifestyle to new heights with our exclusive penthouse collection. 
              These sky-high residences offer breathtaking views, exceptional design, and 
              the ultimate urban luxury living experience.
            </p>
          </article>

          <h2>Premium Penthouse Collection</h2>
          <table>
            <thead>
              <tr>
                <th>Property Name</th>
                <th>Location</th>
                <th>Floor</th>
                <th>Bedrooms</th>
                <th>Terrace Sq Ft</th>
                <th>Price</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Skyline Penthouse Suite</td>
                <td>Manhattan, NY</td>
                <td>60th</td>
                <td>4</td>
                <td>2,000</td>
                <td>$8,750,000</td>
              </tr>
              <tr>
                <td>Cloud Nine Residence</td>
                <td>Downtown LA</td>
                <td>75th</td>
                <td>5</td>
                <td>3,500</td>
                <td>$10,500,000</td>
              </tr>
              <tr>
                <td>Horizon View Penthouse</td>
                <td>Chicago, IL</td>
                <td>85th</td>
                <td>4</td>
                <td>2,200</td>
                <td>$7,900,000</td>
              </tr>
              <tr>
                <td>Urban Crown Suite</td>
                <td>San Francisco, CA</td>
                <td>55th</td>
                <td>3</td>
                <td>1,800</td>
                <td>$9,200,000</td>
              </tr>
            </tbody>
          </table>

          <div className="properties-grid" style={{ marginTop: '4rem' }}>
            <article className="property-card">
              <img src="/penthouse-one.png" alt="Skyline Penthouse Suite" className="property-image glass-effect" />
              <div className="property-info">
                <h3>Skyline Penthouse Suite</h3>
                <p>
                  Perched on the 60th floor of Manhattan's most prestigious tower, this 
                  penthouse offers unobstructed 360-degree views of the city skyline. 
                  Floor-to-ceiling windows spanning 14 feet high create an airy, light-filled 
                  space that showcases the stunning vistas from sunrise to sunset.
                </p>
                <h4>Signature Features:</h4>
                <ul className="features-list">
                  <li>360-degree panoramic city views</li>
                  <li>2,000 sq ft private wraparound terrace</li>
                  <li>Chef's kitchen with Italian cabinetry</li>
                  <li>Master suite with spa-inspired bathroom</li>
                  <li>Smart home technology throughout</li>
                  <li>Private elevator entry</li>
                  <li>Wine storage and bar area</li>
                  <li>Home office with skyline views</li>
                  <li>3 parking spaces included</li>
                  <li>Building concierge and security</li>
                </ul>
                <div className="price">$8,750,000</div>
              </div>
            </article>

            <article className="property-card reverse">
              <img src="/penthouse-two.png" alt="Cloud Nine Residence" className="property-image" />
              <div className="property-info">
                <h3>Cloud Nine Residence</h3>
                <p>
                  Experience life above the clouds in this extraordinary 75th-floor penthouse. 
                  This residence redefines luxury urban living with its expansive 3,500 square 
                  foot terrace featuring an outdoor kitchen, fire pit, and infinity-edge pool 
                  with breathtaking city views.
                </p>
                <h4>Elite Amenities:</h4>
                <ul className="features-list">
                  <li>Private rooftop pool and jacuzzi</li>
                  <li>Outdoor kitchen and entertainment area</li>
                  <li>Floor-to-ceiling windows (16 feet high)</li>
                  <li>Two master suites with dressing rooms</li>
                  <li>Private gym and sauna</li>
                  <li>Media room with 4K projection</li>
                  <li>Marble bathrooms with heated floors</li>
                  <li>Climate-controlled wine room</li>
                  <li>4 secure parking spaces</li>
                  <li>24/7 concierge and valet service</li>
                </ul>
                <div className="price">$10,500,000</div>
              </div>
            </article>
          </div>

          <section style={{ marginTop: '4rem' }}>
            <h2>Penthouse Living Benefits</h2>
            <ol style={{ 
              listStylePosition: 'inside',
              background: 'var(--glass-bg)', 
              backdropFilter: 'blur(10px)', 
              border: '1px solid var(--glass-border)', 
              borderRadius: '15px', 
              padding: '2rem' 
            }}>
              <li style={{ padding: '1rem', margin: '0.5rem 0', background: 'rgba(156, 39, 176, 0.1)', borderRadius: '8px' }}>
                <strong>Unparalleled Views:</strong> Enjoy breathtaking panoramic vistas from every room
              </li>
              <li style={{ padding: '1rem', margin: '0.5rem 0', background: 'rgba(156, 39, 176, 0.1)', borderRadius: '8px' }}>
                <strong>Maximum Privacy:</strong> Located on top floors with private elevator access
              </li>
              <li style={{ padding: '1rem', margin: '0.5rem 0', background: 'rgba(156, 39, 176, 0.1)', borderRadius: '8px' }}>
                <strong>Outdoor Living Space:</strong> Expansive terraces for entertainment and relaxation
              </li>
              <li style={{ padding: '1rem', margin: '0.5rem 0', background: 'rgba(156, 39, 176, 0.1)', borderRadius: '8px' }}>
                <strong>Premium Building Services:</strong> Concierge, valet, security, and maintenance
              </li>
              <li style={{ padding: '1rem', margin: '0.5rem 0', background: 'rgba(156, 39, 176, 0.1)', borderRadius: '8px' }}>
                <strong>Smart Home Integration:</strong> Cutting-edge technology for comfort and convenience
              </li>
              <li style={{ padding: '1rem', margin: '0.5rem 0', background: 'rgba(156, 39, 176, 0.1)', borderRadius: '8px' }}>
                <strong>Natural Light:</strong> Floor-to-ceiling windows flood spaces with sunlight
              </li>
            </ol>
          </section>
        </section>
      </main>

      <footer>
        <p>&copy; 2024 Galaxy Homes. All rights reserved. | Founded by David Ahiaku</p>
      </footer>
    </>
  );
}
