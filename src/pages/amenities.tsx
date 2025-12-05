import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import '../styles/galaxy-homes.css';

export default function Amenities() {
  useEffect(() => {
    document.title = 'World-Class Amenities - Galaxy Homes';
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
            <li><Link to="/amenities" className="active">Amenities</Link></li>
            <li><Link to="/contact">Contact</Link></li>
          </ul>
        </nav>
      </header>

      <main>
        <section className="content-section galaxy-container">
          <h1>World-Class Amenities</h1>
          <article>
            <p style={{ fontSize: '1.2rem', color: 'var(--text-secondary)', maxWidth: '900px', margin: '0 auto 3rem', textAlign: 'center' }}>
              Galaxy Homes properties offer exceptional amenities designed to enhance your 
              lifestyle. From state-of-the-art fitness centers to resort-style pools, every 
              detail is crafted for your comfort, convenience, and enjoyment.
            </p>
          </article>

          <div className="amenities-grid">
            <article className="amenity-card">
              <img src="/amenity-gym.png" alt="State-of-the-art Fitness Center" className="amenity-image" />
              <h3>Premium Fitness Centers</h3>
              <p>
                State-of-the-art fitness facilities equipped with the latest cardio machines, 
                strength training equipment, and free weights. Many locations also feature 
                yoga studios, Pilates rooms, and personal training services.
              </p>
            </article>

            <article className="amenity-card">
              <img src="/amenity-pool.png" alt="Resort-style Swimming Pool" className="amenity-image" />
              <h3>Resort-Style Pools</h3>
              <p>
                Luxurious swimming pools with cabanas, hot tubs, and stunning views. 
                Perfect for relaxation or entertaining guests. Many properties feature 
                both indoor and outdoor pool facilities.
              </p>
            </article>

            <article className="amenity-card">
              <div style={{ 
                width: '100%', 
                height: '250px', 
                background: 'linear-gradient(135deg, rgba(156, 39, 176, 0.3), rgba(123, 31, 162, 0.3))',
                borderRadius: '15px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '4rem',
                marginBottom: '1.5rem'
              }}>
                🎭
              </div>
              <h3>Entertainment Lounges</h3>
              <p>
                Private screening rooms, game rooms, and entertainment spaces for residents. 
                Host movie nights, game tournaments, or social gatherings in style with 
                premium audio-visual equipment.
              </p>
            </article>

            <article className="amenity-card">
              <div style={{ 
                width: '100%', 
                height: '250px', 
                background: 'linear-gradient(135deg, rgba(156, 39, 176, 0.3), rgba(123, 31, 162, 0.3))',
                borderRadius: '15px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '4rem',
                marginBottom: '1.5rem'
              }}>
                🧘
              </div>
              <h3>Spa & Wellness</h3>
              <p>
                Luxurious spa facilities including saunas, steam rooms, massage rooms, 
                and meditation gardens. Dedicated spaces for yoga, Pilates, and holistic 
                wellness practices.
              </p>
            </article>

            <article className="amenity-card">
              <div style={{ 
                width: '100%', 
                height: '250px', 
                background: 'linear-gradient(135deg, rgba(156, 39, 176, 0.3), rgba(123, 31, 162, 0.3))',
                borderRadius: '15px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '4rem',
                marginBottom: '1.5rem'
              }}>
                💼
              </div>
              <h3>Business Centers</h3>
              <p>
                Professional co-working spaces with private offices, conference rooms, 
                and high-speed internet. Perfect for remote work or hosting business 
                meetings without leaving home.
              </p>
            </article>

            <article className="amenity-card">
              <div style={{ 
                width: '100%', 
                height: '250px', 
                background: 'linear-gradient(135deg, rgba(156, 39, 176, 0.3), rgba(123, 31, 162, 0.3))',
                borderRadius: '15px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '4rem',
                marginBottom: '1.5rem'
              }}>
                🎾
              </div>
              <h3>Sports Facilities</h3>
              <p>
                Tennis courts, basketball courts, and golf simulators. Stay active with 
                a variety of recreational sports options right at your doorstep. Many 
                properties offer professional coaching.
              </p>
            </article>
          </div>

          <section style={{ marginTop: '5rem' }}>
            <h2>Amenities Comparison by Property Type</h2>
            <table>
              <thead>
                <tr>
                  <th>Amenity</th>
                  <th>Mansions</th>
                  <th>Penthouses</th>
                  <th>Apartments</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Private Pool</td>
                  <td>✓ Included</td>
                  <td>✓ Select Units</td>
                  <td>✗ Shared Access</td>
                </tr>
                <tr>
                  <td>Fitness Center</td>
                  <td>✓ Private Gym</td>
                  <td>✓ Building Access</td>
                  <td>✓ Building Access</td>
                </tr>
                <tr>
                  <td>Concierge Service</td>
                  <td>✓ Personal Staff</td>
                  <td>✓ 24/7 Building</td>
                  <td>✓ 24/7 Building</td>
                </tr>
                <tr>
                  <td>Tennis Court</td>
                  <td>✓ Private Court</td>
                  <td>✗ Not Available</td>
                  <td>✗ Not Available</td>
                </tr>
                <tr>
                  <td>Home Theater</td>
                  <td>✓ Private Theater</td>
                  <td>✓ In Select Units</td>
                  <td>✗ Shared Screening</td>
                </tr>
                <tr>
                  <td>Wine Cellar</td>
                  <td>✓ Private Cellar</td>
                  <td>✓ Climate Storage</td>
                  <td>✗ Not Available</td>
                </tr>
                <tr>
                  <td>Rooftop Access</td>
                  <td>✗ N/A</td>
                  <td>✓ Private Terrace</td>
                  <td>✓ Shared Lounge</td>
                </tr>
                <tr>
                  <td>Smart Home System</td>
                  <td>✓ Full Integration</td>
                  <td>✓ Full Integration</td>
                  <td>✓ Basic System</td>
                </tr>
              </tbody>
            </table>
          </section>

          <section style={{ marginTop: '4rem' }}>
            <h2>Additional Premium Services</h2>
            <ol style={{ 
              listStylePosition: 'inside',
              background: 'var(--glass-bg)', 
              backdropFilter: 'blur(10px)', 
              border: '1px solid var(--glass-border)', 
              borderRadius: '15px', 
              padding: '2rem' 
            }}>
              <li style={{ padding: '1rem', margin: '0.5rem 0', background: 'rgba(156, 39, 176, 0.1)', borderRadius: '8px' }}>
                <strong>24/7 Concierge Services:</strong> Personal assistance for reservations, deliveries, and special requests
              </li>
              <li style={{ padding: '1rem', margin: '0.5rem 0', background: 'rgba(156, 39, 176, 0.1)', borderRadius: '8px' }}>
                <strong>Valet Parking:</strong> Professional valet service available at select properties
              </li>
              <li style={{ padding: '1rem', margin: '0.5rem 0', background: 'rgba(156, 39, 176, 0.1)', borderRadius: '8px' }}>
                <strong>Pet Services:</strong> Dog walking, grooming, and pet-sitting services available
              </li>
              <li style={{ padding: '1rem', margin: '0.5rem 0', background: 'rgba(156, 39, 176, 0.1)', borderRadius: '8px' }}>
                <strong>Housekeeping:</strong> Optional daily or weekly housekeeping services
              </li>
              <li style={{ padding: '1rem', margin: '0.5rem 0', background: 'rgba(156, 39, 176, 0.1)', borderRadius: '8px' }}>
                <strong>Private Chef:</strong> In-home dining experiences with professional chefs
              </li>
              <li style={{ padding: '1rem', margin: '0.5rem 0', background: 'rgba(156, 39, 176, 0.1)', borderRadius: '8px' }}>
                <strong>Property Maintenance:</strong> 24/7 on-call maintenance and repair services
              </li>
              <li style={{ padding: '1rem', margin: '0.5rem 0', background: 'rgba(156, 39, 176, 0.1)', borderRadius: '8px' }}>
                <strong>Package Handling:</strong> Secure package storage and delivery notifications
              </li>
              <li style={{ padding: '1rem', margin: '0.5rem 0', background: 'rgba(156, 39, 176, 0.1)', borderRadius: '8px' }}>
                <strong>Event Planning:</strong> Assistance with private events and gatherings
              </li>
            </ol>
          </section>

          <section style={{ marginTop: '4rem' }}>
            <h2>Sustainability Features</h2>
            <ul style={{ 
              listStyle: 'none',
              background: 'var(--glass-bg)', 
              backdropFilter: 'blur(10px)', 
              border: '1px solid var(--glass-border)', 
              borderRadius: '15px', 
              padding: '2rem' 
            }}>
              <li style={{ padding: '1rem', margin: '0.5rem 0', background: 'rgba(156, 39, 176, 0.1)', borderRadius: '8px' }}>
                <strong>Solar Energy Systems:</strong> Many properties feature solar panels for sustainable power
              </li>
              <li style={{ padding: '1rem', margin: '0.5rem 0', background: 'rgba(156, 39, 176, 0.1)', borderRadius: '8px' }}>
                <strong>Smart Climate Control:</strong> Energy-efficient HVAC systems with zone control
              </li>
              <li style={{ padding: '1rem', margin: '0.5rem 0', background: 'rgba(156, 39, 176, 0.1)', borderRadius: '8px' }}>
                <strong>Water Conservation:</strong> Low-flow fixtures and drought-resistant landscaping
              </li>
              <li style={{ padding: '1rem', margin: '0.5rem 0', background: 'rgba(156, 39, 176, 0.1)', borderRadius: '8px' }}>
                <strong>EV Charging Stations:</strong> Electric vehicle charging infrastructure available
              </li>
            </ul>
          </section>
        </section>
      </main>

      <footer>
        <p>&copy; 2024 Galaxy Homes. All rights reserved. | Founded by David Ahiaku</p>
      </footer>
    </>
  );
}
