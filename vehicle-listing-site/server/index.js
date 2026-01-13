const express = require('express');
const bodyParser = require('body-parser');
const path = require('path');
const db = require('../database/db');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, '../public')));

// API Routes

// Get all vehicles
app.get('/api/vehicles', (req, res) => {
  const { type } = req.query;

  let query = 'SELECT * FROM vehicles ORDER BY created_at DESC';
  let params = [];

  if (type) {
    query = 'SELECT * FROM vehicles WHERE type = ? ORDER BY created_at DESC';
    params = [type];
  }

  db.all(query, params, (err, rows) => {
    if (err) {
      res.status(500).json({ error: err.message });
      return;
    }
    res.json({ vehicles: rows });
  });
});

// Get single vehicle
app.get('/api/vehicles/:id', (req, res) => {
  const { id } = req.params;

  db.get('SELECT * FROM vehicles WHERE id = ?', [id], (err, row) => {
    if (err) {
      res.status(500).json({ error: err.message });
      return;
    }
    if (!row) {
      res.status(404).json({ error: 'Vehicle not found' });
      return;
    }
    res.json({ vehicle: row });
  });
});

// Create new vehicle listing
app.post('/api/vehicles', (req, res) => {
  const { type, make, model, year, price, mileage, hours, description, contact, location } = req.body;

  // Validation
  if (!type || !make || !model || !year || !price || !contact) {
    res.status(400).json({ error: 'Missing required fields: type, make, model, year, price, contact' });
    return;
  }

  if (!['car', 'plane', 'helicopter'].includes(type.toLowerCase())) {
    res.status(400).json({ error: 'Type must be car, plane, or helicopter' });
    return;
  }

  const query = `
    INSERT INTO vehicles (type, make, model, year, price, mileage, hours, description, contact, location)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `;

  db.run(
    query,
    [type, make, model, year, price, mileage || null, hours || null, description || '', contact, location || ''],
    function(err) {
      if (err) {
        res.status(500).json({ error: err.message });
        return;
      }
      res.status(201).json({
        message: 'Vehicle listing created successfully',
        id: this.lastID
      });
    }
  );
});

// Delete vehicle listing
app.delete('/api/vehicles/:id', (req, res) => {
  const { id } = req.params;

  db.run('DELETE FROM vehicles WHERE id = ?', [id], function(err) {
    if (err) {
      res.status(500).json({ error: err.message });
      return;
    }
    if (this.changes === 0) {
      res.status(404).json({ error: 'Vehicle not found' });
      return;
    }
    res.json({ message: 'Vehicle listing deleted successfully' });
  });
});

// Serve main page
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, '../public/index.html'));
});

// Start server
app.listen(PORT, () => {
  console.log(`Vehicle Listing Server running on http://localhost:${PORT}`);
});
