import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import axios from 'axios';
import PropertyCard from '../components/PropertyCard';
import './Properties.css';

export default function Properties() {
  const [searchParams] = useSearchParams();
  const [properties, setProperties] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({
    search: searchParams.get('search') || '',
    type: searchParams.get('type') || '',
    property_type: searchParams.get('property_type') || '',
    city: '',
    min_price: '',
    max_price: '',
    bedrooms: '',
  });

  const fetchProperties = async () => {
    setLoading(true);
    try {
      const params = Object.fromEntries(Object.entries(filters).filter(([, v]) => v !== ''));
      const res = await axios.get('/api/properties', { params });
      setProperties(res.data);
    } catch {
      setProperties([]);
    }
    setLoading(false);
  };

  useEffect(() => { fetchProperties(); }, []);

  const handleFilter = (e) => {
    e.preventDefault();
    fetchProperties();
  };

  const handleChange = (e) => setFilters(f => ({ ...f, [e.target.name]: e.target.value }));

  return (
    <div className="properties-page">
      <div className="page-hero">
        <div className="container">
          <h1 style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: 48, color: '#fff', marginBottom: 8 }}>Properties</h1>
          <p style={{ color: 'rgba(255,255,255,0.6)' }}>Browse {properties.length} available listings</p>
        </div>
      </div>

      <div className="container properties-layout">
        {/* Filters Sidebar */}
        <aside className="filters-panel">
          <h3>Filter Properties</h3>
          <form onSubmit={handleFilter}>
            <div className="form-group">
              <label>Search</label>
              <input name="search" value={filters.search} onChange={handleChange} placeholder="Keyword..." />
            </div>
            <div className="form-group">
              <label>Listing Type</label>
              <select name="type" value={filters.type} onChange={handleChange}>
                <option value="">All</option>
                <option value="sale">For Sale</option>
                <option value="rent">For Rent</option>
              </select>
            </div>
            <div className="form-group">
              <label>Property Type</label>
              <select name="property_type" value={filters.property_type} onChange={handleChange}>
                <option value="">All</option>
                <option value="house">House</option>
                <option value="apartment">Apartment</option>
                <option value="condo">Condo</option>
                <option value="townhouse">Townhouse</option>
              </select>
            </div>
            <div className="form-group">
              <label>City</label>
              <input name="city" value={filters.city} onChange={handleChange} placeholder="Charlotte, Raleigh..." />
            </div>
            <div className="form-group">
              <label>Min Price ($)</label>
              <input name="min_price" type="number" value={filters.min_price} onChange={handleChange} placeholder="0" />
            </div>
            <div className="form-group">
              <label>Max Price ($)</label>
              <input name="max_price" type="number" value={filters.max_price} onChange={handleChange} placeholder="5,000,000" />
            </div>
            <div className="form-group">
              <label>Min Bedrooms</label>
              <select name="bedrooms" value={filters.bedrooms} onChange={handleChange}>
                <option value="">Any</option>
                <option value="1">1+</option>
                <option value="2">2+</option>
                <option value="3">3+</option>
                <option value="4">4+</option>
              </select>
            </div>
            <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>Apply Filters</button>
            <button type="button" className="btn btn-outline" style={{ width: '100%', marginTop: 10 }}
              onClick={() => setFilters({ search: '', type: '', property_type: '', city: '', min_price: '', max_price: '', bedrooms: '' })}>
              Clear Filters
            </button>
          </form>
        </aside>

        {/* Results */}
        <div className="properties-results">
          {loading ? (
            <div className="loading">Loading properties...</div>
          ) : properties.length === 0 ? (
            <div className="loading">No properties found. Try adjusting filters.</div>
          ) : (
            <div className="grid-3">
              {properties.map(p => <PropertyCard key={p.id} property={p} />)}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
