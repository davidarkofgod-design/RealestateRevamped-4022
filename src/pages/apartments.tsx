import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import '../styles/galaxy-homes.css';

export default function Apartments() {
  useEffect(() => {
    document.title = 'Luxury Apartments - Galaxy Homes';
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
            <li><Link to="/apartments" className="active">Apartments</Link></li>
            <li><Link to="/amenities">Amenities</Link></li>
            <li><Link to="/contact">Contact</Link></li>
          </ul>
        </nav>
      </header>

      <main>
        <section className="content-section galaxy-container">
          <h1>Modern Luxury Apartments</h1>
          <article>
            <p style={{ fontSize: '1.2rem', color: 'var(--text-secondary)', maxWidth: '900px', margin: '0 auto 3rem', textAlign: 'center' }}>
              Discover sophisticated urban living in our curated collection of luxury apartments. 
              Each residence combines contemporary design, premium finishes, and world-class 
              amenities for the discerning city dweller.
            </p>
          </article>

          <h2>Featured Apartment Residences</h2>
          <table>
            <thead>
              <tr>
                <th>Property Name</th>
                <th>Location</th>
                <th>Bedrooms</th>
                <th>Bathrooms</th>
                <th>Sq Ft</th>
                <th>Price</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Metropolitan Luxury Apartment</td>
                <td>Midtown Manhattan</td>
                <td>3</td>
                <td>3</td>
                <td>2,800</td>
                <td>$2,950,000</td>
              </tr>
              <tr>
                <td>Urban Oasis Suite</td>
                <td>West Hollywood, CA</td>
                <td>2</td>
                <td>2.5</td>
                <td>2,200</td>
                <td>$1,850,000</td>
              </tr>
              <tr>
                <td>Waterfront Contemporary</td>
                <td>Seattle, WA</td>
                <td>3</td>
                <td>2.5</td>
                <td>2,500</td>
                <td>$2,100,000</td>
              </tr>
              <tr>
                <td>City Heights Residence</td>
                <td>Boston, MA</td>
                <td>2</td>
                <td>2</td>
                <td>1,900</td>
                <td>$1,650,000</td>
              </tr>
              <tr>
                <td>Harbor View Loft</td>
                <td>San Diego, CA</td>
                <td>3</td>
                <td>3</td>
                <td>2,600</td>
                <td>$2,400,000</td>
              </tr>
            </tbody>
          </table>

          <div className="properties-grid" style={{ marginTop: '4rem' }}>
            <article className="property-card reverse">
              <img src="/apartment-one.png" alt="Metropolitan Luxury Apartment" className="property-image glass-effect" />
              <div className="property-info">
                <h3>Metropolitan Luxury Apartment</h3>
                <p>
                  Located in the heart of Midtown Manhattan, this stunning apartment offers 
                  the perfect blend of modern elegance and urban convenience. With soaring 
                  10-foot ceilings, hardwood floors, and floor-to-ceiling windows, this 
                  residence captures the essence of sophisticated city living.
                </p>
                <h4>Premium Features:</h4>
                <ul className="features-list">
                  <li>Open-concept living and dining area</li>
                  <li>Gourmet kitchen with Miele appliances</li>
                  <li>Master suite with walk-in closet</li>
                  <li>Spa-inspired bathrooms with marble finishes</li>
                  <li>In-unit washer and dryer</li>
                  <li>Smart home system included</li>
                  <li>Private balcony with city views</li>
                  <li>Building gym and pool access</li>
                  <li>24/7 doorman and concierge</li>
                  <li>1 parking space included</li>
                </ul>
                <div className="price">$2,950,000</div>
              </div>
            </article>

            <article className="property-card">
              <img src="/apartment-two.png" alt="Urban Oasis Suite" className="property-image" />
              <div className="property-info">
                <h3>Urban Oasis Suite</h3>
                <p>
                  Experience the best of West Hollywood living in this beautifully designed 
                  apartment. Features include designer finishes throughout, an open floor plan 
                  perfect for entertaining, and access to resort-style building amenities. 
                  Walking distance to premier shopping and dining.
                </p>
                <h4>Modern Amenities:</h4>
                <ul className="features-list">
                  <li>Contemporary open-concept design</li>
                  <li>Chef's kitchen with quartz countertops</li>
                  <li>European oak hardwood flooring</li>
                  <li>Floor-to-ceiling windows throughout</li>
                  <li>Dual master suites</li>
                  <li>Smart climate control system</li>
                  <li>Private outdoor terrace</li>
                  <li>Rooftop pool and lounge access</li>
                  <li>Fitness center and yoga studio</li>
                  <li>Secure underground parking</li>
                </ul>
                <div className="price">$1,850,000</div>
              </div>
            </article>
          </div>

          <section style={{ marginTop: '4rem' }}>
            <h2>Apartment Living Advantages</h2>
            <ul style={{ 
              listStyle: 'none',
              background: 'var(--glass-bg)', 
              backdropFilter: 'blur(10px)', 
              border: '1px solid var(--glass-border)', 
              borderRadius: '15px', 
              padding: '2rem' 
            }}>
              <li style={{ padding: '1rem', margin: '0.5rem 0', background: 'rgba(156, 39, 176, 0.1)', borderRadius: '8px' }}>
                <strong>Prime Urban Locations:</strong> Live in the heart of the city near work, dining, and entertainment
              </li>
              <li style={{ padding: '1rem', margin: '0.5rem 0', background: 'rgba(156, 39, 176, 0.1)', borderRadius: '8px' }}>
                <strong>Full-Service Buildings:</strong> Enjoy doorman, concierge, and maintenance services
              </li>
              <li style={{ padding: '1rem', margin: '0.5rem 0', background: 'rgba(156, 39, 176, 0.1)', borderRadius: '8px' }}>
                <strong>Resort-Style Amenities:</strong> Access to pools, gyms, rooftop lounges, and more
              </li>
              <li style={{ padding: '1rem', margin: '0.5rem 0', background: 'rgba(156, 39, 176, 0.1)', borderRadius: '8px' }}>
                <strong>Modern Design:</strong> Contemporary finishes and smart home technology
              </li>
              <li style={{ padding: '1rem', margin: '0.5rem 0', background: 'rgba(156, 39, 176, 0.1)', borderRadius: '8px' }}>
                <strong>Lock-and-Leave Lifestyle:</strong> Perfect for busy professionals and frequent travelers
              </li>
              <li style={{ padding: '1rem', margin: '0.5rem 0', background: 'rgba(156, 39, 176, 0.1)', borderRadius: '8px' }}>
                <strong>Security & Safety:</strong> Secure entry systems and 24/7 surveillance
              </li>
            </ul>
          </section>

          <section style={{ marginTop: '4rem' }}>
            <h2>What Our Clients Say</h2>
            <div className="stats-section">
              <div className="stat-card">
                <span className="stat-number">98%</span>
                <span className="stat-label">Client Satisfaction</span>
              </div>
              <div className="stat-card">
                <span className="stat-number">4.9</span>
                <span className="stat-label">Average Rating</span>
              </div>
              <div className="stat-card">
                <span className="stat-number">200+</span>
                <span className="stat-label">Happy Residents</span>
              </div>
            </div>
          </section>
        </section>
      </main>

      <footer>
        <p>&copy; 2024 Galaxy Homes. All rights reserved. | Founded by David Ahiaku</p>
      </footer>
    </>
  );
}
