const path = require('path');
const dotenv = require('dotenv');
const mongoose = require('mongoose');

dotenv.config({ path: path.resolve(__dirname, '../.env') });

const DEFAULT_LOCAL = 'mongodb://127.0.0.1:27017/ecommerce';

const connectDB = async () => {
  const uri = process.env.MONGO_URI || DEFAULT_LOCAL;

  try {
    await mongoose.connect(uri);
    console.log('MongoDB Connected');
    return true;
  } catch (error) {
    console.error('MongoDB connection error:', error.message);
    if (
      error.message &&
      /auth|authentication|bad auth/i.test(error.message)
    ) {
      console.error('Authentication failed. Check MONGO_URI credentials in .env');
    }

    // If we attempted remote and failed, try local fallback once
    if (uri !== DEFAULT_LOCAL) {
      console.log('Attempting local MongoDB fallback...');
      try {
        await mongoose.connect(DEFAULT_LOCAL);
        console.log('Connected to local MongoDB fallback');
        return true;
      } catch (err2) {
        console.error('Local fallback failed:', err2.message);
      }
    }

    // Return false so caller can decide whether to continue without DB
    return false;
  }
};

module.exports = connectDB;
