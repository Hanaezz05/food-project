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
// Paste this block between the M2 banner comments in backend/server.js.
// It uses what Member 1's skeleton already has: app, FoodItem and isValidId().

// Sort options allowed by the API contract. An unknown value falls back to newest.
// The second key keeps the order stable when two dishes have the same price/rating/date.
const ITEM_SORTS = {
  price_asc: { price: 1, _id: 1 },
  price_desc: { price: -1, _id: 1 },
  rating_desc: { rating: -1, _id: 1 },
  newest: { createdAt: -1, _id: -1 },
};

// Get all dishes. Optional query: category, search, available=true, sort
app.get('/api/items', async (req, res, next) => {
  try {
    const { category, search, available, sort } = req.query;
    const filter = {};

    // Only plain strings are accepted. This blocks tricks like ?category[$ne]=x
    if (typeof category === 'string' && category.trim()) {
      filter.category = category.trim();
    }

    if (available === 'true') {
      filter.isAvailable = true;
    }

    // Case-insensitive "contains" search on the name. Special characters are escaped
    // so searching for "(" or "." cannot break the regular expression.
    if (typeof search === 'string' && search.trim()) {
      const escaped = search.trim().replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      filter.name = { $regex: escaped, $options: 'i' };
    }

    const sortBy = ITEM_SORTS[sort] || ITEM_SORTS.newest;
    const items = await FoodItem.find(filter).sort(sortBy);
    res.status(200).json(items); // an empty array is a normal answer
  } catch (err) {
    next(err);
  }
});

// Get one dish. 400 if the id is bad, 404 if it does not exist
app.get('/api/items/:id', async (req, res, next) => {
  try {
    if (!isValidId(req.params.id)) {
      return res.status(400).json({ error: 'Invalid item id' });
    }
    const item = await FoodItem.findById(req.params.id);
    if (!item) {
      return res.status(404).json({ error: 'Item not found' });
    }
    res.status(200).json(item);
  } catch (err) {
    next(err);
  }
});

// ===== ITEMS: WRITE ROUTES (M3) =====

// The only fields a client may send for a dish. Anything else (_id, createdAt...) is ignored.
const ITEM_FIELDS = ['name', 'category', 'price', 'shortDesc', 'longDesc', 'image', 'rating', 'isAvailable'];

// Copy only the allowed fields that were actually sent in the body
function pickItemFields(body) {
  const data = {};
  if (!body || typeof body !== 'object') return data;
  ITEM_FIELDS.forEach((field) => {
    if (body[field] !== undefined) data[field] = body[field];
  });
  return data;
}

// Add a dish. 201 with the new dish, 400 if a field is missing or invalid
app.post('/api/items', async (req, res, next) => {
  try {
    const data = pickItemFields(req.body);
    const item = await FoodItem.create(data); // Mongoose checks the model rules here
    res.status(201).json(item);
  } catch (err) {
    next(err); // ValidationError -> 400 in the global error handler
  }
});

// Edit a dish. 400 bad id / empty body / invalid value, 404 not found, 200 updated dish
app.put('/api/items/:id', async (req, res, next) => {
  try {
    if (!isValidId(req.params.id)) {
      return res.status(400).json({ error: 'Invalid item id' });
    }
    const data = pickItemFields(req.body);
    if (Object.keys(data).length === 0) {
      return res.status(400).json({ error: 'No data provided to update' });
    }
    const item = await FoodItem.findByIdAndUpdate(req.params.id, data, {
      new: true, // return the dish AFTER the change
      runValidators: true, // apply the model rules (price >= 0, category list...) on update too
    });
    if (!item) {
      return res.status(404).json({ error: 'Item not found' });
    }
    res.status(200).json(item);
  } catch (err) {
    next(err);
  }
});

// Delete a dish. 400 bad id, 404 not found, 200 with the deleted dish
app.delete('/api/items/:id', async (req, res, next) => {
  try {
    if (!isValidId(req.params.id)) {
      return res.status(400).json({ error: 'Invalid item id' });
    }
    const item = await FoodItem.findByIdAndDelete(req.params.id);
    if (!item) {
      return res.status(404).json({ error: 'Item not found' });
    }
    res.status(200).json({ message: 'Item deleted', item });
  } catch (err) {
    next(err);
  }
});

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
