// Load the settings from the .env file into process.env
require('dotenv').config();

const path = require('path');
const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
const Review = require('./models/Review');
const FoodItem = require('./models/FoodItem');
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
// Get reviews, newest first. Optional query: foodItem, limit
app.get('/api/reviews', async (req, res, next) => {
  try {
    const filter = {};

    // If foodItem is given, it must be a valid id
    if (req.query.foodItem !== undefined) {
      if (!isValidId(req.query.foodItem)) {
        return res.status(400).json({ error: 'Invalid foodItem id' });
      }
      filter.foodItem = req.query.foodItem;
    }

    // Newest reviews first
    let query = Review.find(filter).sort({ createdAt: -1 });

    // limit must be a positive whole number, otherwise it is ignored (max 100)
    const limit = Number(req.query.limit);
    if (Number.isInteger(limit) && limit > 0) {
      query = query.limit(Math.min(limit, 100));
    }

    const reviews = await query;
    res.status(200).json(reviews);
  } catch (err) {
    next(err);
  }
});
// Create a review. Required: customerName, email, rating, comment
app.post('/api/reviews', async (req, res, next) => {
  try {
    // Save only the allowed fields
    const { customerName, email, rating, comment, foodItem, avatar } = req.body;
    const data = { customerName, email, rating, comment, avatar };

    // If foodItem is given, check the id and that the dish exists
    if (foodItem !== undefined && foodItem !== null && foodItem !== '') {
      if (!isValidId(foodItem)) {
        return res.status(400).json({ error: 'Invalid foodItem id' });
      }
      const dish = await FoodItem.findById(foodItem);
      if (!dish) {
        return res.status(404).json({ error: 'Item not found' });
      }
      data.foodItem = foodItem;
    }

    const review = await Review.create(data);
    res.status(201).json(review);
  } catch (err) {
    next(err);
  }
});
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