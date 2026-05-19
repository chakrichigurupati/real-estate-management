import React from 'react';
import { Link } from 'react-router-dom';
import './PropertyCard.css';

export default function PropertyCard({ property }) {
  const images = typeof property.images === 'string' ? JSON.parse(property.images) : property.images || [];
  const amenities = typeof property.amenities === 'string' ? JSON.parse(property.amenities) : property.amenities || [];
  const img = images[0] || 'https://images.unsplash.com/photo-1568605114967-8130f3a36994?w=800';

  const formatPrice = (price) => {
    const amt = Number(price);
    if (property.type === 'rent') return `₹${amt.toLocaleString('en-IN')}/mo`;
    if (amt >= 10000000) return `₹${(amt / 10000000).toFixed(2)} Cr`;
    if (amt >= 100000) return `₹${(amt / 100000).toFixed(2)} L`;
    return `₹${amt.toLocaleString('en-IN')}`;
  };

  return (
    <Link to={`/properties/${property.id}`} className="property-card card">
      <div className="property-img">
        <img src={img} alt={property.title} loading="lazy" />
        <span className={`badge badge-${property.type}`}>{property.type === 'rent' ? 'For Rent' : 'For Sale'}</span>
        {property.virtual_tour_url && <span className="tour-badge">🎯 3D Tour</span>}
      </div>
      <div className="property-info">
        <div className="property-price">{formatPrice(property.price)}</div>
        <h3 className="property-title">{property.title}</h3>
        <p className="property-location">📍 {property.address}, {property.city}, {property.state}</p>
        <div className="property-meta">
          {property.bedrooms > 0 && <span>🛏 {property.bedrooms} Beds</span>}
          {property.bathrooms > 0 && <span>🚿 {property.bathrooms} Baths</span>}
          {property.area && <span>📐 {Number(property.area).toLocaleString()} sqft</span>}
        </div>
        {amenities.length > 0 && (
          <div className="property-amenities">
            {amenities.slice(0, 3).map(a => <span key={a} className="amenity-tag">{a}</span>)}
            {amenities.length > 3 && <span className="amenity-tag">+{amenities.length - 3}</span>}
          </div>
        )}
      </div>
    </Link>
  );
}
