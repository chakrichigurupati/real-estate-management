const express = require('express');
const router = express.Router();
const db = require('../config/db');

// Get all banks sorted by rating
router.get('/banks', async (req, res) => {
  try {
    const [rows] = await db.query('SELECT * FROM banks ORDER BY rating DESC');
    res.json(rows);
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
});

// Get cost of living for a city
router.get('/cost-of-living', async (req, res) => {
  try {
    const { city } = req.query;
    let query = 'SELECT * FROM cost_of_living';
    const params = [];
    if (city) { query += ' WHERE city LIKE ?'; params.push(`%${city}%`); }
    const [rows] = await db.query(query, params);
    res.json(rows);
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
});

// Admin stats
router.get('/admin/stats', async (req, res) => {
  try {
    const [[{ total }]] = await db.query('SELECT COUNT(*) as total FROM properties');
    const [[{ active }]] = await db.query('SELECT COUNT(*) as active FROM properties WHERE status="active"');
    const [[{ sold }]] = await db.query('SELECT COUNT(*) as sold FROM properties WHERE status="sold"');
    const [[{ users }]] = await db.query('SELECT COUNT(*) as users FROM users');
    const [[{ avgPrice }]] = await db.query('SELECT AVG(price) as avgPrice FROM properties WHERE type="sale"');
    res.json({ total, active, sold, users, avgPrice: Math.round(avgPrice) });
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
});

module.exports = router;
