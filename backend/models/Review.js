const mongoose = require('mongoose');

// Describes one review (a landing testimonial or a dish review)
const reviewSchema = new mongoose.Schema(
  {
    customerName: {
      type: String,
      required: [true, 'customerName is required'],
      trim: true,
    },
    email: {
      type: String,
      required: [true, 'email is required'],
      trim: true,
      match: [/^\S+@\S+\.\S+$/, 'email is not valid'],
    },
    rating: {
      type: Number,
      required: [true, 'rating is required'],
      min: [1, 'rating must be a whole number from 1 to 5'],
      max: [5, 'rating must be a whole number from 1 to 5'],
      validate: {
        validator: Number.isInteger,
        message: 'rating must be a whole number from 1 to 5',
      },
    },
    comment: {
      type: String,
      required: [true, 'comment is required'],
      maxlength: [500, 'comment must be 500 characters or less'],
    },
    // The reviewed dish. Empty for landing page testimonials
    foodItem: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'FoodItem',
    },
    // File name inside assets/images/landing/. Empty means default avatar
    avatar: {
      type: String,
      default: '',
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Review', reviewSchema);