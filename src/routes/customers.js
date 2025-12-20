
// src/routes/customers.js
const express = require('express');
const router = express.Router();
const pool = require('../db');

// GET /api/customers - list for main page (limited fields)
router.get('/', async (req, res) => {
  try {
    const [rows] = await pool.query(
      'SELECT customerid, fullname, addressline FROM customers ORDER BY customerid ASC'
    );
    res.json(rows);
  } catch (err) {
    console.error('GET /customers error:', err);
    res.status(500).json({ error: 'Server error' });
  }
});

// GET /api/customers/:id - full details
router.get('/:id', async (req, res) => {
  try {
    const [rows] = await pool.query(
      'SELECT customerid, fullname, addressline, emailaddress, mobilephoneno, birthdate FROM customers WHERE customerid = ?',
      [req.params.id]
    );
    if (rows.length === 0) return res.status(404).json({ error: 'Not found' });
    res.json(rows[0]);
  } catch (err) {
    console.error('GET /customers/:id error:', err);
    res.status(500).json({ error: 'Server error' });
  }
});

// POST /api/customers - create
router.post('/', async (req, res) => {
  try {
    const { fullname, addressline, emailaddress, mobilephoneno, birthdate } = req.body;
    if (!fullname) return res.status(400).json({ error: 'fullname is required' });

    const [result] = await pool.query(
      `INSERT INTO customers (fullname, addressline, emailaddress, mobilephoneno, birthdate)
       VALUES (?, ?, ?, ?, ?)`,
      [fullname, addressline || null, emailaddress || null, mobilephoneno || null, birthdate || null]
    );
    res.status(201).json({ customerid: result.insertId });
  } catch (err) {
    console.error('POST /customers error:', err);
    if (err.code === 'ER_DUP_ENTRY') {
      return res.status(409).json({ error: 'Email already exists' });
    }
    res.status(500).json({ error: 'Server error' });
  }
});

// PUT /api/customers/:id - update
router.put('/:id', async (req, res) => {
  try {
    const id = req.params.id;
    const { fullname, addressline, emailaddress, mobilephoneno, birthdate } = req.body;

    const [result] = await pool.query(
      `UPDATE customers
       SET fullname = ?, addressline = ?, emailaddress = ?, mobilephoneno = ?, birthdate = ?
       WHERE customerid = ?`,
      [fullname || null, addressline || null, emailaddress || null, mobilephoneno || null, birthdate || null, id]
    );

    if (result.affectedRows === 0) return res.status(404).json({ error: 'Not found' });
    res.json({ success: true });
  } catch (err) {
    console.error('PUT /customers/:id error:', err);
    if (err.code === 'ER_DUP_ENTRY') {
      return res.status(409).json({ error: 'Email already exists' });
    }
    res.status(500).json({ error: 'Server error' });
  }
});

// DELETE /api/customers/:id - delete
router.delete('/:id', async (req, res) => {
  try {
    const [result] = await pool.query(
      'DELETE FROM customers WHERE customerid = ?',
      [req.params.id]
    );
    if (result.affectedRows === 0) return res.status(404).json({ error: 'Not found' });
    res.json({ success: true });
  } catch (err) {
    console.error('DELETE /customers/:id error:', err);
    res.status(500).json({ error: 'Server error' });
  }
});

module.exports = router;
