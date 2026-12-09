const mongoose = require("mongoose");
require("dotenv").config();

const url = process.env.DATABASE_URL;

const connectDB = async () => {
  try {
    await mongoose.connect(url);

    console.log("✅ Database connected");
  } catch (error) {
    console.error("❌ Database connection failed");
    console.error(error);
  }
};

module.exports = connectDB;