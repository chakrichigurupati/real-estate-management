import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import './AdminDashboard.css';

export default function AdminDashboard() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [stats, setStats] = useState({});
  const [properties, setProperties] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('overview');
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ title: '', description: '', price: '', type: 'sale', property_type: 'house', bedrooms: '', bathrooms: '', area: '', address: '', city: '', state: 'NC', zipcode: '', latitude: '', longitude: '', virtual_tour_url: '', amenities: '', images: '' });
  const [msg, setMsg] = useState('');

  useEffect(() => {
    if (!user || user.role !== 'admin') { navigate('/'); return; }
    Promise.all([
      axios.get('/api/admin/stats'),
      axios.get('/api/properties')
    ]).then(([s, p]) => {
      setStats(s.data);
      setProperties(p.data);
      setLoading(false);
    }).catch(() => setLoading(false));
  }, [user, navigate]);

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this property?')) return;
    await axios.delete(`/api/properties/${id}`);
    setProperties(p => p.filter(x => x.id !== id));
  };

  const handleAddProperty = async (e) => {
    e.preventDefault();
    try {
      const payload = {
        ...form,
        amenities: form.amenities.split(',').map(a => a.trim()).filter(Boolean),
        images: form.images.split(',').map(i => i.trim()).filter(Boolean),
      };
      await axios.post('/api/properties', payload);
      setMsg('Property added successfully!');
      setShowForm(false);
      const res = await axios.get('/api/properties');
      setProperties(res.data);
    } catch { setMsg('Error adding property'); }
  };

  if (loading) return <div className="loading">Loading admin dashboard...</div>;

  return (
    <div className="admin-page">
      <div className="admin-sidebar">
        <div className="admin-logo">⬡ Admin Panel</div>
        {['overview', 'properties', 'add'].map(tab => (
          <button key={tab} className={`sidebar-btn ${activeTab === tab ? 'active' : ''}`} onClick={() => setActiveTab(tab)}>
            {tab === 'overview' ? '📊 Overview' : tab === 'properties' ? '🏠 Properties' : '➕ Add Property'}
          </button>
        ))}
      </div>

      <div className="admin-content">
        <div className="admin-header">
          <h1>Admin Dashboard</h1>
          <span>Welcome, {user?.name}</span>
        </div>

        {/* Overview */}
        {activeTab === 'overview' && (
          <div>
            <div className="stats-grid">
              {[
                { label: 'Total Properties', value: stats.total, icon: '🏠' },
                { label: 'Active Listings', value: stats.active, icon: '✅' },
                { label: 'Sold Properties', value: stats.sold, icon: '🔑' },
                { label: 'Registered Users', value: stats.users, icon: '👤' },
                { label: 'Avg Sale Price', value: `$${Number(stats.avgPrice || 0).toLocaleString()}`, icon: '💰' },
              ].map(s => (
                <div key={s.label} className="stat-card">
                  <div className="stat-icon">{s.icon}</div>
                  <div className="stat-val">{s.value}</div>
                  <div className="stat-label">{s.label}</div>
                </div>
              ))}
            </div>
            <div className="recent-section">
              <h2>Recent Listings</h2>
              <table className="admin-table">
                <thead><tr><th>Title</th><th>City</th><th>Type</th><th>Price</th><th>Status</th></tr></thead>
                <tbody>
                  {properties.slice(0, 5).map(p => (
                    <tr key={p.id}>
                      <td>{p.title}</td>
                      <td>{p.city}</td>
                      <td><span className={`badge badge-${p.type}`}>{p.type}</span></td>
                      <td>${Number(p.price).toLocaleString()}</td>
                      <td><span className="status-badge">{p.status}</span></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Properties Tab */}
        {activeTab === 'properties' && (
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 24 }}>
              <h2>All Properties ({properties.length})</h2>
              <button className="btn btn-gold" onClick={() => setActiveTab('add')}>+ Add New</button>
            </div>
            <table className="admin-table">
              <thead><tr><th>Title</th><th>City</th><th>Type</th><th>Price</th><th>Status</th><th>Actions</th></tr></thead>
              <tbody>
                {properties.map(p => (
                  <tr key={p.id}>
                    <td>{p.title}</td>
                    <td>{p.city}</td>
                    <td><span className={`badge badge-${p.type}`}>{p.type}</span></td>
                    <td>${Number(p.price).toLocaleString()}</td>
                    <td><span className="status-badge">{p.status}</span></td>
                    <td>
                      <button className="action-btn view" onClick={() => navigate(`/properties/${p.id}`)}>👁 View</button>
                      <button className="action-btn delete" onClick={() => handleDelete(p.id)}>🗑 Delete</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* Add Property Tab */}
        {activeTab === 'add' && (
          <div className="add-property-form">
            <h2>Add New Property</h2>
            {msg && <div className={msg.includes('Error') ? 'error' : 'success'}>{msg}</div>}
            <form onSubmit={handleAddProperty}>
              <div className="form-row">
                <div className="form-group"><label>Title</label><input value={form.title} onChange={e => setForm(f => ({ ...f, title: e.target.value }))} required /></div>
                <div className="form-group"><label>Price ($)</label><input type="number" value={form.price} onChange={e => setForm(f => ({ ...f, price: e.target.value }))} required /></div>
              </div>
              <div className="form-row">
                <div className="form-group"><label>Listing Type</label><select value={form.type} onChange={e => setForm(f => ({ ...f, type: e.target.value }))}><option value="sale">Sale</option><option value="rent">Rent</option></select></div>
                <div className="form-group"><label>Property Type</label><select value={form.property_type} onChange={e => setForm(f => ({ ...f, property_type: e.target.value }))}><option value="house">House</option><option value="apartment">Apartment</option><option value="condo">Condo</option><option value="townhouse">Townhouse</option></select></div>
              </div>
              <div className="form-row">
                <div className="form-group"><label>Bedrooms</label><input type="number" value={form.bedrooms} onChange={e => setForm(f => ({ ...f, bedrooms: e.target.value }))} /></div>
                <div className="form-group"><label>Bathrooms</label><input type="number" value={form.bathrooms} onChange={e => setForm(f => ({ ...f, bathrooms: e.target.value }))} /></div>
                <div className="form-group"><label>Area (sqft)</label><input type="number" value={form.area} onChange={e => setForm(f => ({ ...f, area: e.target.value }))} /></div>
              </div>
              <div className="form-group"><label>Description</label><textarea rows={3} value={form.description} onChange={e => setForm(f => ({ ...f, description: e.target.value }))} /></div>
              <div className="form-row">
                <div className="form-group"><label>Address</label><input value={form.address} onChange={e => setForm(f => ({ ...f, address: e.target.value }))} /></div>
                <div className="form-group"><label>City</label><input value={form.city} onChange={e => setForm(f => ({ ...f, city: e.target.value }))} /></div>
              </div>
              <div className="form-row">
                <div className="form-group"><label>State</label><input value={form.state} onChange={e => setForm(f => ({ ...f, state: e.target.value }))} /></div>
                <div className="form-group"><label>Zipcode</label><input value={form.zipcode} onChange={e => setForm(f => ({ ...f, zipcode: e.target.value }))} /></div>
              </div>
              <div className="form-row">
                <div className="form-group"><label>Latitude</label><input type="number" step="any" value={form.latitude} onChange={e => setForm(f => ({ ...f, latitude: e.target.value }))} /></div>
                <div className="form-group"><label>Longitude</label><input type="number" step="any" value={form.longitude} onChange={e => setForm(f => ({ ...f, longitude: e.target.value }))} /></div>
              </div>
              <div className="form-group"><label>Amenities (comma-separated)</label><input value={form.amenities} onChange={e => setForm(f => ({ ...f, amenities: e.target.value }))} placeholder="Pool, Gym, Parking..." /></div>
              <div className="form-group"><label>Image URLs (comma-separated)</label><input value={form.images} onChange={e => setForm(f => ({ ...f, images: e.target.value }))} placeholder="https://..." /></div>
              <div className="form-group"><label>Virtual Tour URL</label><input value={form.virtual_tour_url} onChange={e => setForm(f => ({ ...f, virtual_tour_url: e.target.value }))} placeholder="https://my.matterport.com/..." /></div>
              <div style={{ display: 'flex', gap: 12 }}>
                <button type="submit" className="btn btn-gold">Add Property</button>
                <button type="button" className="btn btn-outline" onClick={() => setActiveTab('properties')}>Cancel</button>
              </div>
            </form>
          </div>
        )}
      </div>
    </div>
  );
}
