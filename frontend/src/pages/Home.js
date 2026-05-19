import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import PropertyCard from '../components/PropertyCard';
import './Home.css';

export default function Home() {
  const [featured, setFeatured] = useState([]);
  const [search, setSearch] = useState('');
  const [type, setType] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    axios.get('/api/properties').then(res => setFeatured(res.data.slice(0, 6))).catch(() => {});
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    navigate(`/properties?search=${search}&type=${type}`);
  };

  return (
    <div className="home">
      {/* Hero */}
      <section className="hero">
        <div className="hero-overlay" />
        <div className="container hero-content">
          <p className="hero-eyebrow">Find Your Perfect Home</p>
          <h1 className="hero-title">
            Discover Luxury <br />
            <em>Real Estate</em>
          </h1>
          <p className="hero-subtitle">Premium properties across Andhra Pradesh — curated for the discerning buyer.</p>

          <form className="search-bar" onSubmit={handleSearch}>
            <input
              type="text"
              placeholder="Search by city, area, or address..."
              value={search}
              onChange={e => setSearch(e.target.value)}
            />
            <select value={type} onChange={e => setType(e.target.value)}>
              <option value="">All Types</option>
              <option value="sale">For Sale</option>
              <option value="rent">For Rent</option>
            </select>
            <button type="submit" className="btn btn-gold">Search</button>
          </form>

          <div className="hero-stats">
            <div><strong>500+</strong><span>Properties</span></div>
            <div><strong>200+</strong><span>Happy Clients</span></div>
            <div><strong>15+</strong><span>Cities</span></div>
          </div>
        </div>
      </section>

      {/* Quick Links */}
      <section className="quick-links">
        <div className="container">
          <div className="quick-grid">
            {[
              { icon: '🏠', label: 'Houses', type: 'house' },
              { icon: '🏢', label: 'Apartments', type: 'apartment' },
              { icon: '🏡', label: 'Villas', type: 'villa' },
              { icon: '🌿', label: 'Plots', type: 'plot' },
            ].map(q => (
              <Link key={q.type} to={`/properties?property_type=${q.type}`} className="quick-card">
                <span className="quick-icon">{q.icon}</span>
                <span>{q.label}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Properties */}
      <section className="section">
        <div className="container">
          <p className="section-eyebrow">Hand-picked for you</p>
          <h2 className="section-title">Featured Properties</h2>
          <p className="section-subtitle">Explore our latest and most popular listings</p>
          <div className="grid-3">
            {featured.map(p => <PropertyCard key={p.id} property={p} />)}
          </div>
          <div style={{ textAlign: 'center', marginTop: 48 }}>
            <Link to="/properties" className="btn btn-primary">View All Properties →</Link>
          </div>
        </div>
      </section>

      {/* Feature Highlights */}
      <section className="features-section">
        <div className="container">
          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-icon">🗺️</div>
              <h3>Interactive Maps</h3>
              <p>Explore properties on real maps with GPS-based location tracking and neighborhood insights.</p>
              <Link to="/properties" className="feature-link">Explore →</Link>
            </div>
            <div className="feature-card">
              <div className="feature-icon">🎯</div>
              <h3>Virtual Tours</h3>
              <p>Take immersive 3D virtual tours of properties from the comfort of your home.</p>
              <Link to="/properties" className="feature-link">Tour Now →</Link>
            </div>
            <div className="feature-card">
              <div className="feature-icon">🏦</div>
              <h3>Loan Assistance</h3>
              <p>Compare mortgage rates from top banks and find the best loan for your budget.</p>
              <Link to="/loans" className="feature-link">Compare Loans →</Link>
            </div>
            <div className="feature-card">
              <div className="feature-icon">📊</div>
              <h3>Cost of Living</h3>
              <p>Compare cost of living across cities to make an informed relocation decision.</p>
              <Link to="/cost-of-living" className="feature-link">Compare Cities →</Link>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="container">
          <div className="footer-logo">⬡ EstateElite</div>
          <p>Premium real estate, simplified.</p>
          <p style={{ marginTop: 12, opacity: 0.5, fontSize: 13 }}>© 2025 EstateElite. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
