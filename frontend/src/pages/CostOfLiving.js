import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './CostOfLiving.css';

const metrics = [
  { key: 'grocery_index', label: 'Grocery', icon: '🛒' },
  { key: 'transport_index', label: 'Transport', icon: '🚗' },
  { key: 'utilities_index', label: 'Utilities', icon: '💡' },
  { key: 'healthcare_index', label: 'Healthcare', icon: '🏥' },
  { key: 'misc_index', label: 'Misc', icon: '🛍️' },
  { key: 'overall_index', label: 'Overall', icon: '📊' },
];

export default function CostOfLiving() {
  const [data, setData] = useState([]);
  const [selected, setSelected] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios.get('/api/cost-of-living').then(res => {
      setData(res.data);
      setSelected(res.data.slice(0, 3).map(d => d.id));
      setLoading(false);
    }).catch(() => setLoading(false));
  }, []);

  const toggle = (id) => {
    setSelected(s => s.includes(id) ? s.filter(i => i !== id) : [...s, id]);
  };

  const comparisons = data.filter(d => selected.includes(d.id));

  if (loading) return <div className="loading">Loading cost of living data...</div>;

  return (
    <div className="col-page">
      <div className="page-hero">
        <div className="container">
          <h1 style={{ fontFamily: 'Cormorant Garamond,serif', fontSize: 48, color: '#fff', marginBottom: 8 }}>Cost of Living</h1>
          <p style={{ color: 'rgba(255,255,255,0.6)' }}>Compare living costs across North Carolina cities</p>
        </div>
      </div>

      <div className="container">
        {/* City Selector */}
        <div className="city-selector">
          <h2>Select Cities to Compare</h2>
          <div className="city-chips">
            {data.map(d => (
              <button
                key={d.id}
                className={`city-chip ${selected.includes(d.id) ? 'active' : ''}`}
                onClick={() => toggle(d.id)}
              >
                📍 {d.city}, {d.state}
              </button>
            ))}
          </div>
        </div>

        {/* Comparison Table */}
        {comparisons.length > 0 && (
          <>
            <div className="comparison-table">
              <table>
                <thead>
                  <tr>
                    <th>Category</th>
                    {comparisons.map(c => <th key={c.id}>{c.city}</th>)}
                  </tr>
                </thead>
                <tbody>
                  {metrics.map(m => {
                    const vals = comparisons.map(c => c[m.key]);
                    const min = Math.min(...vals);
                    const max = Math.max(...vals);
                    return (
                      <tr key={m.key}>
                        <td className="metric-label">{m.icon} {m.label}</td>
                        {comparisons.map(c => (
                          <td key={c.id} className={`metric-val ${c[m.key] === min ? 'best' : c[m.key] === max && vals.length > 1 ? 'worst' : ''}`}>
                            {c[m.key]}
                            {c[m.key] === min && vals.length > 1 && <span className="tag-best">Best</span>}
                          </td>
                        ))}
                      </tr>
                    );
                  })}
                  <tr className="price-row">
                    <td className="metric-label">🏠 Avg Home Price</td>
                    {comparisons.map(c => <td key={c.id}>₹{(Number(c.avg_home_price)/100000).toFixed(0)}L</td>)}
                  </tr>
                  <tr>
                    <td className="metric-label">🛏 1BR Rent/mo</td>
                    {comparisons.map(c => <td key={c.id}>₹{Number(c.avg_rent_1br).toLocaleString('en-IN')}</td>)}
                  </tr>
                  <tr>
                    <td className="metric-label">🛏 2BR Rent/mo</td>
                    {comparisons.map(c => <td key={c.id}>₹{Number(c.avg_rent_2br).toLocaleString('en-IN')}</td>)}
                  </tr>
                </tbody>
              </table>
            </div>

            {/* City Cards */}
            <div className="city-cards">
              {comparisons.map(c => (
                <div key={c.id} className="city-card card">
                  <div className="city-card-header">
                    <h3>📍 {c.city}, {c.state}</h3>
                    <div className={`overall-badge ${c.overall_index < 98 ? 'green' : c.overall_index < 103 ? 'yellow' : 'red'}`}>
                      {c.overall_index < 98 ? '✓ Affordable' : c.overall_index < 103 ? '~ Average' : '↑ Above Avg'}
                    </div>
                  </div>
                  <div className="city-stats">
                    <div><span>Overall Index</span><strong>{c.overall_index}</strong></div>
                    <div><span>Avg Home</span><strong>₹{(Number(c.avg_home_price)/100000).toFixed(0)}L</strong></div>
                    <div><span>1BR Rent</span><strong>₹{Number(c.avg_rent_1br).toLocaleString('en-IN')}/mo</strong></div>
                  </div>
                  <div className="index-bars">
                    {metrics.slice(0, 5).map(m => (
                      <div key={m.key} className="index-bar">
                        <span>{m.icon} {m.label}</span>
                        <div className="bar-track">
                          <div className="bar-fill" style={{ width: `${Math.min(c[m.key], 120) / 120 * 100}%`, background: c[m.key] > 105 ? '#e55' : c[m.key] > 100 ? '#e98' : '#5a5' }} />
                        </div>
                        <span className="bar-val">{c[m.key]}</span>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
