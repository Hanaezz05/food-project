require("dotenv").config();

const mongoose = require("mongoose");
const FoodItem = require("./models/FoodItem");
const Review = require("./models/Review");
const { foodItems, reviews } = require("./data");

async function seed() {
  try {
    await mongoose.connect(
      process.env.MONGODB_URI ||
      "mongodb://127.0.0.1:27017/food_ordering"
    );

    console.log("Connected to MongoDB");

    // Clear existing data
    await Review.deleteMany({});
    await FoodItem.deleteMany({});

    // Insert food items
    const insertedItems = await FoodItem.insertMany(foodItems);

    // Match dish names with MongoDB IDs
    const itemIds = new Map();

    insertedItems.forEach((item) => {
      itemIds.set(item.name, item._id);
    });

    // Prepare reviews
    const reviewData = reviews.map(({ dishName, ...review }) => {
      if (dishName) {
        const foodItem = itemIds.get(dishName);

        if (!foodItem) {
          throw new Error("Dish not found: " + dishName);
        }

        return { ...review, foodItem };
      }

      return review;
    });

    // Insert reviews
    await Review.insertMany(reviewData);

    // Verify inserted data
    const itemCount = await FoodItem.countDocuments();
    const reviewCount = await Review.countDocuments();

    console.log("Food items inserted:", itemCount);
    console.log("Reviews inserted:", reviewCount);
    console.log("Seeding completed successfully!");

  } catch (error) {
    console.error("Seeding failed:", error.message);
    process.exitCode = 1;

  } finally {
    await mongoose.disconnect();
  }
}

seed();