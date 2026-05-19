import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import './PropertyDetails.css';

export default function PropertyDetails() {
  const { id } = useParams();
  const { user } = useAuth();
  const [property, setProperty] = useState(null);
  const [loading, setLoading] = useState(true);
  const [showTour, setShowTour] = useState(false);
  const [activeImg, setActiveImg] = useState(0);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    axios.get(`/api/properties/${id}`).then(res => {
      setProperty(res.data);
      setLoading(false);
    }).catch(() => setLoading(false));
  }, [id]);

  const handleSave = async () => {
    if (!user) return alert('Please login to save properties');
    try {
      await axios.post(`/api/properties/${id}/save`);
      setSaved(!saved);
    } catch { alert('Error saving property'); }
  };

  if (loading) return <div className="loading">Loading property...</div>;
  if (!property) return <div className="loading">Property not found</div>;

  const images = typeof property.images === 'string' ? JSON.parse(property.images) : property.images || [];
  const amenities = typeof property.amenities === 'string' ? JSON.parse(property.amenities) : property.amenities || [];

  const formatPrice = (price) => {
    const amt = Number(price);
    if (property.type === 'rent') return `₹${amt.toLocaleString('en-IN')}/month`;
    if (amt >= 10000000) return `₹${(amt / 10000000).toFixed(2)} Crore`;
    if (amt >= 100000) return `₹${(amt / 100000).toFixed(2)} Lakh`;
    return `₹${amt.toLocaleString('en-IN')}`;
  };

  const mapsUrl = `https://www.openstreetmap.org/?mlat=${property.latitude}&mlon=${property.longitude}#map=15/${property.latitude}/${property.longitude}`;

  return (
    <div className="detail-page">
      <div className="gallery">
        <div className="gallery-main">
          <img src={images[activeImg] || 'https://images.unsplash.com/photo-1568605114967-8130f3a36994?w=1200'} alt={property.title} />
          {property.virtual_tour_url && (
            <button className="tour-btn" onClick={() => setShowTour(true)}>🎯 Launch 3D Virtual Tour</button>
          )}
        </div>
        {images.length > 1 && (
          <div className="gallery-thumbs">
            {images.map((img, i) => (
              <img key={i} src={img} alt="" className={i === activeImg ? 'active' : ''} onClick={() => setActiveImg(i)} />
            ))}
          </div>
        )}
      </div>

      {showTour && (
        <div className="tour-modal" onClick={() => setShowTour(false)}>
          <div className="tour-inner" onClick={e => e.stopPropagation()}>
            <button className="tour-close" onClick={() => setShowTour(false)}>✕ Close</button>
            <iframe src={property.virtual_tour_url} title="Virtual Tour" allowFullScreen />
          </div>
        </div>
      )}

      <div className="container detail-layout">
        <div className="detail-main">
          <div className="detail-header">
            <div>
              <span className={`badge badge-${property.type}`}>{property.type === 'rent' ? 'For Rent' : 'For Sale'}</span>
              <h1 className="detail-title">{property.title}</h1>
              <p className="detail-location">📍 {property.address}, {property.city}, {property.state} - {property.pincode}</p>
            </div>
            <div className="detail-price">{formatPrice(property.price)}</div>
          </div>

          <div className="detail-stats">
            {property.bedrooms > 0 && <div><span>🛏</span><strong>{property.bedrooms}</strong><small>Bedrooms</small></div>}
            {property.bathrooms > 0 && <div><span>🚿</span><strong>{property.bathrooms}</strong><small>Bathrooms</small></div>}
            {property.area && <div><span>📐</span><strong>{Number(property.area).toLocaleString()}</strong><small>sq.ft</small></div>}
            <div><span>🏠</span><strong style={{ textTransform: 'capitalize' }}>{property.property_type}</strong><small>Type</small></div>
          </div>

          <div className="detail-section">
            <h2>Description</h2>
            <p>{property.description}</p>
          </div>

          {amenities.length > 0 && (
            <div className="detail-section">
              <h2>Amenities</h2>
              <div className="amenities-grid">
                {amenities.map(a => <span key={a} className="amenity-item">✓ {a}</span>)}
              </div>
            </div>
          )}

          <div className="detail-section">
            <h2>Location & Map</h2>
            <div className="map-container">
              <iframe
                title="Property Location"
                width="100%"
                height="350"
                frameBorder="0"
                scrolling="no"
                src={`https://www.openstreetmap.org/export/embed.html?bbox=${property.longitude - 0.01}%2C${property.latitude - 0.01}%2C${property.longitude + 0.01}%2C${property.latitude + 0.01}&layer=mapnik&marker=${property.latitude}%2C${property.longitude}`}
                style={{ borderRadius: 12, border: '1px solid var(--border)' }}
              />
              <a href={mapsUrl} target="_blank" rel="noreferrer" className="btn btn-outline" style={{ marginTop: 12, display: 'inline-flex' }}>
                🗺️ Open Full Map
              </a>
            </div>
          </div>
        </div>

        <div className="detail-sidebar">
          <div className="contact-card">
            <h3>Interested in this property?</h3>
            <p>Contact our agent for more information and to schedule a viewing.</p>
            <button className="btn btn-gold" style={{ width: '100%', marginBottom: 12 }}>📞 Contact Agent</button>
            <button className="btn btn-outline" style={{ width: '100%', marginBottom: 12 }} onClick={() => setShowTour(true)}>🎯 Virtual Tour</button>
            <button className={`btn ${saved ? 'btn-primary' : 'btn-outline'}`} style={{ width: '100%' }} onClick={handleSave}>
              {saved ? '❤️ Saved' : '🤍 Save Property'}
            </button>
          </div>

          <div className="loan-cta">
            <h3>💰 Calculate EMI</h3>
            <p>Find the best loan for this property</p>
            <Link to="/loans" className="btn btn-primary" style={{ width: '100%', marginTop: 12 }}>Compare Loan Rates</Link>
          </div>

          <div className="share-card">
            <h3>Share Property</h3>
            <div className="share-btns">
              <button className="share-btn">📧 Email</button>
              <button className="share-btn">💬 SMS</button>
              <button className="share-btn" onClick={() => navigator.clipboard.writeText(window.location.href)}>🔗 Copy Link</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}