const mongoose = require('mongoose');

const connectDB = async () => {
  let uri = process.env.MONGODB_URI;
  if (process.env.NODE_ENV === 'test') {
    uri = process.env.TEST_MONGODB_URI;
    if (!uri) {
      throw new Error('TEST_MONGODB_URI is required for tests.');
    }
  }
  if (!uri) {
    throw new Error('MONGODB_URI is not set. Please define it in your environment.');
  }

  const conn = await mongoose.connect(uri);
  console.log(`MongoDB connected: ${conn.connection.host}`);
  return conn;
};

module.exports = connectDB;
