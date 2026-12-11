// Load the settings from the .env file into process.env
require('dotenv').config();

const path = require('path');
const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
const app = express();
const PORT = process.env.PORT || 3000;

// ===== MIDDLEWARE =====
// Allow requests from other addresses
app.use(cors());
// Read JSON bodies sent by the browser (needed for POST and PUT)
app.use(express.json());
// Serve the website files from the frontend folder
app.use(express.static(path.join(__dirname, '..', 'frontend')));
// ===== DATABASE CONNECTION =====
const MONGODB_URI =
  process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/food_ordering';

mongoose
  .connect(MONGODB_URI)
  .then(() => console.log('Connected to MongoDB'))
  .catch((err) => console.error('MongoDB connection error:', err.message));
// Start listening for requests
// ===== HELPER =====
// Returns true only if the id is exactly 24 hexadecimal characters
function isValidId(id) {
  return /^[0-9a-fA-F]{24}$/.test(id);
}

// ===== ITEMS: READ ROUTES (M2) =====

// ===== ITEMS: WRITE ROUTES (M3) =====

// ===== REVIEWS ROUTES (M1) =====

// ===== 404 AND ERROR HANDLING =====
// Any unknown /api/... URL answers with a JSON 404
app.use('/api', (req, res) => {
  res.status(404).json({ error: 'Route not found' });
});

// Global error handler: every next(err) ends here
app.use((err, req, res, next) => {
  if (err.name === 'ValidationError') {
    const messages = Object.values(err.errors).map((e) => e.message);
    return res.status(400).json({ error: messages.join(', ') });
  }
  if (err.name === 'CastError') {
    return res.status(400).json({ error: err.message });
  }
  console.error(err);
  res.status(500).json({ error: 'Server error' });
});
app.listen(PORT, () => {
  console.log(`Server listening on http://localhost:${PORT}`);
});