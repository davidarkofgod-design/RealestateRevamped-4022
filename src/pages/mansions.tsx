import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import '../styles/galaxy-homes.css';

export default function Mansions() {
  useEffect(() => {
    document.title = 'Luxury Mansions - Galaxy Homes';
  }, []);

  return (
    <>
      <header>
        <nav>
          <div className="logo">🌌 Galaxy Homes</div>
          <ul className="nav-links">
            <li><Link to="/">Home</Link></li>
            <li><Link to="/mansions" className="active">Mansions</Link></li>
            <li><Link to="/penthouses">Penthouses</Link></li>
            <li><Link to="/apartments">Apartments</Link></li>
            <li><Link to="/amenities">Amenities</Link></li>
            <li><Link to="/contact">Contact</Link></li>
          </ul>
        </nav>
      </header>

      <main>
        <section className="content-section galaxy-container">
          <h1>Magnificent Mansions</h1>
          <article>
            <p style={{ fontSize: '1.2rem', color: 'var(--text-secondary)', maxWidth: '900px', margin: '0 auto 3rem', textAlign: 'center' }}>
              Step into a world of grandeur with our exclusive collection of luxury mansions. 
              Each estate is a masterpiece of architecture and design, offering unparalleled 
              space, privacy, and sophistication for the most discerning clients.
            </p>
          </article>

          <h2>Available Mansion Properties</h2>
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
                <td>Royal Estate Mansion</td>
                <td>Beverly Hills, CA</td>
                <td>8</td>
                <td>10</td>
                <td>10,000</td>
                <td>$12,500,000</td>
              </tr>
              <tr>
                <td>Imperial Garden Estate</td>
                <td>Malibu, CA</td>
                <td>10</td>
                <td>12</td>
                <td>15,000</td>
                <td>$18,900,000</td>
              </tr>
              <tr>
                <td>Oceanview Palace</td>
                <td>Miami Beach, FL</td>
                <td>7</td>
                <td>9</td>
                <td>9,500</td>
                <td>$11,200,000</td>
              </tr>
              <tr>
                <td>Mountain Peak Retreat</td>
                <td>Aspen, CO</td>
                <td>9</td>
                <td>11</td>
                <td>12,000</td>
                <td>$14,750,000</td>
              </tr>
            </tbody>
          </table>

          <div className="properties-grid" style={{ marginTop: '4rem' }}>
            <article className="property-card">
              <img src="/mansion-one.png" alt="Royal Estate Mansion" className="property-image" />
              <div className="property-info">
                <h3>Royal Estate Mansion</h3>
                <p>
                  A crown jewel of luxury real estate, this magnificent mansion sits on 3 acres 
                  of meticulously landscaped grounds in prestigious Beverly Hills. The grand 
                  entrance with a circular driveway leads to an architectural marvel featuring 
                  marble throughout, custom millwork, and the finest imported materials.
                </p>
                <h4>Premium Features:</h4>
                <ul className="features-list">
                  <li>Grand double-height foyer with crystal chandelier</li>
                  <li>Gourmet chef's kitchen with professional appliances</li>
                  <li>Master suite with private balcony and spa-like bathroom</li>
                  <li>Olympic-sized infinity pool and spa</li>
                  <li>Regulation tennis court with lighting</li>
                  <li>Private home theater with stadium seating</li>
                  <li>Temperature-controlled wine cellar (2,000 bottles)</li>
                  <li>Smart home automation system</li>
                  <li>6-car garage with car elevator</li>
                  <li>Staff quarters and guest house</li>
                </ul>
                <div className="price">$12,500,000</div>
              </div>
            </article>

            <article className="property-card reverse">
              <img src="/mansion-two.png" alt="Imperial Garden Estate" className="property-image glass-effect" />
              <div className="property-info">
                <h3>Imperial Garden Estate</h3>
                <p>
                  Nestled in the exclusive hills of Malibu, this palatial estate offers 
                  breathtaking ocean views and absolute privacy. The property spans 15,000 
                  square feet of living space, featuring soaring ceilings, floor-to-ceiling 
                  windows, and seamless indoor-outdoor living.
                </p>
                <h4>Exclusive Amenities:</h4>
                <ul className="features-list">
                  <li>Panoramic Pacific Ocean views from every room</li>
                  <li>Resort-style pool complex with waterfalls</li>
                  <li>Full basketball and volleyball courts</li>
                  <li>Private movie theater and game room</li>
                  <li>Professional recording studio</li>
                  <li>Fitness center and yoga pavilion</li>
                  <li>Wine tasting room and cellar</li>
                  <li>10-car underground garage</li>
                  <li>Helipad for private access</li>
                  <li>24/7 security and gate house</li>
                </ul>
                <div className="price">$18,900,000</div>
              </div>
            </article>
          </div>

          <section className="why-choose" style={{ marginTop: '4rem' }}>
            <h2>What Makes Our Mansions Special</h2>
            <ul style={{ 
              listStyle: 'none', 
              background: 'var(--glass-bg)', 
              backdropFilter: 'blur(10px)', 
              border: '1px solid var(--glass-border)', 
              borderRadius: '15px', 
              padding: '2rem' 
            }}>
              <li style={{ padding: '1rem', margin: '0.5rem 0', background: 'rgba(156, 39, 176, 0.1)', borderRadius: '8px' }}>
                <strong>Architectural Excellence:</strong> Each mansion showcases unique design elements and superior craftsmanship
              </li>
              <li style={{ padding: '1rem', margin: '0.5rem 0', background: 'rgba(156, 39, 176, 0.1)', borderRadius: '8px' }}>
                <strong>Prime Locations:</strong> Situated in the most sought-after neighborhoods globally
              </li>
              <li style={{ padding: '1rem', margin: '0.5rem 0', background: 'rgba(156, 39, 176, 0.1)', borderRadius: '8px' }}>
                <strong>Ultimate Privacy:</strong> Gated estates with advanced security systems and expansive grounds
              </li>
              <li style={{ padding: '1rem', margin: '0.5rem 0', background: 'rgba(156, 39, 176, 0.1)', borderRadius: '8px' }}>
                <strong>Luxury Amenities:</strong> From home theaters to tennis courts, every estate is fully equipped
              </li>
              <li style={{ padding: '1rem', margin: '0.5rem 0', background: 'rgba(156, 39, 176, 0.1)', borderRadius: '8px' }}>
                <strong>Investment Value:</strong> Premium properties that appreciate consistently over time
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
