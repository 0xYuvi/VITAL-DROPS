// Database configuration
const mongoose = require('mongoose');

const connectDB = async () => {
  try {
    // Use a local MongoDB instance or MongoDB Atlas connection string
    const conn = await mongoose.connect(process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/vitaldrops', {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log(`MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    console.error(`Error: ${error.message}`);
    console.log('Running in memory-only mode');
    // In a real implementation, you might want to use an in-memory database or fallback
    // For now, we'll just continue without MongoDB
  }
};

module.exports = { connectDB };