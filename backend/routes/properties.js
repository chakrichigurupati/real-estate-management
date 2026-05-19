const express = require('express');
const router = express.Router();
const db = require('../config/db');
const { authMiddleware, adminMiddleware } = require('../middleware/auth');

// Get all properties with filters
router.get('/', async (req, res) => {
  try {
    const { type, property_type, city, min_price, max_price, bedrooms, search } = req.query;
    let query = 'SELECT * FROM properties WHERE status = "active"';
    const params = [];
    if (type) { query += ' AND type = ?'; params.push(type); }
    if (property_type) { query += ' AND property_type = ?'; params.push(property_type); }
    if (city) { query += ' AND city LIKE ?'; params.push(`%${city}%`); }
    if (min_price) { query += ' AND price >= ?'; params.push(min_price); }
    if (max_price) { query += ' AND price <= ?'; params.push(max_price); }
    if (bedrooms) { query += ' AND bedrooms >= ?'; params.push(bedrooms); }
    if (search) { query += ' AND (title LIKE ? OR description LIKE ? OR city LIKE ?)'; params.push(`%${search}%`, `%${search}%`, `%${search}%`); }
    query += ' ORDER BY created_at DESC';
    const [rows] = await db.query(query, params);
    res.json(rows);
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
});

// Get single property
router.get('/:id', async (req, res) => {
  try {
    const [rows] = await db.query('SELECT * FROM properties WHERE id = ?', [req.params.id]);
    if (rows.length === 0) return res.status(404).json({ message: 'Property not found' });
    res.json(rows[0]);
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
});

// Save/bookmark property (auth required)
router.post('/:id/save', authMiddleware, async (req, res) => {
  try {
    const [users] = await db.query('SELECT saved_listings FROM users WHERE id = ?', [req.user.id]);
    let saved = JSON.parse(users[0].saved_listings || '[]');
    const propId = parseInt(req.params.id);
    if (saved.includes(propId)) {
      saved = saved.filter(id => id !== propId);
    } else {
      saved.push(propId);
    }
    await db.query('UPDATE users SET saved_listings = ? WHERE id = ?', [JSON.stringify(saved), req.user.id]);
    res.json({ saved });
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
});

// Admin: Create property
router.post('/', authMiddleware, adminMiddleware, async (req, res) => {
  try {
    const { title, description, price, type, property_type, bedrooms, bathrooms, area, address, city, state, zipcode, latitude, longitude, amenities, images, virtual_tour_url } = req.body;
    const [result] = await db.query(
      'INSERT INTO properties (title, description, price, type, property_type, bedrooms, bathrooms, area, address, city, state, zipcode, latitude, longitude, amenities, images, virtual_tour_url) VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)',
      [title, description, price, type, property_type, bedrooms, bathrooms, area, address, city, state, zipcode, latitude, longitude, JSON.stringify(amenities), JSON.stringify(images), virtual_tour_url]
    );
    res.status(201).json({ id: result.insertId, message: 'Property created' });
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
});

// Admin: Update property
router.put('/:id', authMiddleware, adminMiddleware, async (req, res) => {
  try {
    const { title, description, price, status } = req.body;
    await db.query('UPDATE properties SET title=?, description=?, price=?, status=? WHERE id=?', [title, description, price, status, req.params.id]);
    res.json({ message: 'Property updated' });
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
});

// Admin: Delete property
router.delete('/:id', authMiddleware, adminMiddleware, async (req, res) => {
  try {
    await db.query('DELETE FROM properties WHERE id = ?', [req.params.id]);
    res.json({ message: 'Property deleted' });
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
});

module.exports = router;
