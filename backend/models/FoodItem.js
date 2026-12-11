const mongoose = require('mongoose');

// Describes one dish in the menu
const foodItemSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'name is required'],
      trim: true,
    },
    category: {
      type: String,
      required: [true, 'category is required'],
      enum: {
        values: ['Burgers', 'Pizza', 'Desserts', 'Drinks'],
        message: 'category must be one of: Burgers, Pizza, Desserts, Drinks',
      },
    },
    price: {
      type: Number,
      required: [true, 'price is required'],
      min: [0, 'price must be 0 or more'],
    },
    shortDesc: {
      type: String,
      required: [true, 'shortDesc is required'],
      trim: true,
    },
    longDesc: {
      type: String,
      default: '',
    },
    image: {
      type: String,
      default: 'default-dish.jpg',
    },
    rating: {
      type: Number,
      min: [0, 'rating must be between 0 and 5'],
      max: [5, 'rating must be between 0 and 5'],
      default: 4,
    },
    isAvailable: {
      type: Boolean,
      default: true,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('FoodItem', foodItemSchema);