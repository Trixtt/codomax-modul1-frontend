const mongoose = require('mongoose');

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/blogapp';

async function connectDB() {
  try {
    if (process.env.DNS_SERVERS) {
      const dns = require('dns');
      dns.setServers(process.env.DNS_SERVERS.split(','));
    }
    await mongoose.connect(MONGODB_URI);
    console.log(`Connected to MongoDB`);
  } catch (err) {
    console.error('MongoDB connection error:', err.message);
    process.exit(1);
  }
}

module.exports = connectDB;
