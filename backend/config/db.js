const mongoose = require("mongoose");

const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGO_URI, {
      serverSelectionTimeoutMS: 5000,
    });

    console.log("MongoDB Connected:", conn.connection.host);
  } catch (error) {
    console.error("MongoDB connection FAILED:");
    console.error(error.message);
    process.exit(1); // ⛔ force stop if DB fails
  }
};

module.exports = connectDB;
