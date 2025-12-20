
// src/server.js
//require('dotenv').config();
const path = require('path');
const express = require('express');

const app = express();
const PORT = 3000;

app.use(express.json());

// Static frontend
app.use(express.static(path.join(__dirname, '..', 'public')));

// API routes
const customersRouter = require('./routes/customers');
app.use('/api/customers', customersRouter);

// Fallback to index.html for any non-API routes (optional)
app.get('*', (req, res, next) => {
  if (req.path.startsWith('/api')) return next();
  res.sendFile(path.join(__dirname, '..', 'public', 'index.html'));
});

app.listen(PORT, () => {
  console.log(`Server listening on http://localhost:${PORT}`);
});
