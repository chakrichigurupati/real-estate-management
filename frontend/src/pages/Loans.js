import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './Loans.css';

export default function Loans() {
  const [banks, setBanks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [calc, setCalc] = useState({ price: 5000000, down: 20, rate: 8.50, years: 20 });
  const [monthly, setMonthly] = useState(0);

  useEffect(() => {
    axios.get('/api/banks').then(res => { setBanks(res.data); setLoading(false); }).catch(() => setLoading(false));
  }, []);

  useEffect(() => {
    const loan = calc.price * (1 - calc.down / 100);
    const r = calc.rate / 100 / 12;
    const n = calc.years * 12;
    const m = loan * (r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
    setMonthly(Math.round(m));
  }, [calc]);

  if (loading) return <div className="loading">Loading loan options...</div>;

  return (
    <div className="loans-page">
      <div className="page-hero">
        <div className="container">
          <h1 style={{ fontFamily: 'Cormorant Garamond,serif', fontSize: 48, color: '#fff', marginBottom: 8 }}>Mortgage & Loans</h1>
          <p style={{ color: 'rgba(255,255,255,0.6)' }}>Compare top Indian lenders and calculate your monthly EMI</p>
        </div>
      </div>

      <div className="container">
        {/* Mortgage Calculator */}
        <div className="calculator-section">
          <h2>Mortgage Calculator</h2>
          <div className="calculator-grid">
            <div className="calc-inputs">
              {[
                { label: 'Property Price (₹)', key: 'price', min: 1000000, max: 50000000, step: 500000 },
                { label: 'Down Payment (%)', key: 'down', min: 10, max: 50, step: 5 },
                { label: 'Interest Rate (%)', key: 'rate', min: 6, max: 15, step: 0.05 },
                { label: 'Loan Term (Years)', key: 'years', min: 5, max: 30, step: 5 },
              ].map(({ label, key, min, max, step }) => (
                <div key={key} className="form-group">
                  <label>{label}: <strong>{key === 'price' ? `$${Number(calc[key]).toLocaleString()}` : calc[key]}{key === 'down' ? '%' : key === 'rate' ? '%' : key === 'years' ? ' yrs' : ''}</strong></label>
                  <input type="range" min={min} max={max} step={step} value={calc[key]}
                    onChange={e => setCalc(c => ({ ...c, [key]: parseFloat(e.target.value) }))} />
                </div>
              ))}
            </div>
            <div className="calc-result">
              <div className="monthly-payment">
                <p>Estimated Monthly EMI</p>
                <div className="monthly-amount">₹{monthly.toLocaleString('en-IN')}</div>
                <small>/month</small>
              </div>
              <div className="calc-breakdown">
                <div><span>Loan Amount</span><strong>₹{Math.round(calc.price * (1 - calc.down / 100)).toLocaleString('en-IN')}</strong></div>
                <div><span>Down Payment</span><strong>₹{Math.round(calc.price * calc.down / 100).toLocaleString('en-IN')}</strong></div>
                <div><span>Total Interest</span><strong>₹{Math.round((monthly * calc.years * 12) - calc.price * (1 - calc.down / 100)).toLocaleString('en-IN')}</strong></div>
                <div><span>Total Cost</span><strong>₹{Math.round(monthly * calc.years * 12).toLocaleString('en-IN')}</strong></div>
              </div>
            </div>
          </div>
        </div>

        {/* Bank Listings */}
        <div className="banks-section">
          <h2>Top Lenders</h2>
          <p className="section-subtitle">Compare rates from leading banks and credit unions</p>
          <div className="banks-grid">
            {banks.map(bank => {
              const features = typeof bank.features === 'string' ? JSON.parse(bank.features) : bank.features || [];
              return (
                <div key={bank.id} className="bank-card card">
                  <div className="bank-header">
                    <div className="bank-name">{bank.name}</div>
                    <div className="bank-rating">⭐ {bank.rating}</div>
                  </div>
                  <div className="bank-rate">
                    <span className="rate-num">{bank.interest_rate}%</span>
                    <span className="rate-label">APR</span>
                  </div>
                  <div className="bank-details">
                    <div><span>Max Loan</span><strong>₹{(bank.max_loan_amount / 10000000).toFixed(0)} Cr</strong></div>
                    <div><span>Min Credit</span><strong>{bank.min_credit_score}+</strong></div>
                    <div><span>Down Payment</span><strong>{bank.down_payment_percent}%</strong></div>
                    <div><span>Term</span><strong>{bank.loan_term_years} yrs</strong></div>
                  </div>
                  <div className="bank-features">
                    {features.map(f => <span key={f} className="feature-tag">✓ {f}</span>)}
                  </div>
                  <div className="bank-actions">
                    <a href={bank.website} target="_blank" rel="noreferrer" className="btn btn-primary" style={{ flex: 1, justifyContent: 'center' }}>Apply Now</a>
                    <a href={`tel:${bank.phone}`} className="btn btn-outline" style={{ flex: 1, justifyContent: 'center' }}>📞 Call</a>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
