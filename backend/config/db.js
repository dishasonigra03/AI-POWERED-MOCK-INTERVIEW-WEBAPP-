const mongoose = require('mongoose');

const connectDB = async () => {
  try {
    let mongoUri = process.env.MONGO_URI;
    
    // Automatically use an in-memory database fallback to avoid ECONNREFUSED when no MongoDB service is running
    if (!mongoUri) {
      try {
        const { MongoMemoryServer } = require('mongodb-memory-server');
        const mongoServer = await MongoMemoryServer.create();
        mongoUri = mongoServer.getUri();
        console.log('Using in-memory MongoDB server as fallback.');
      } catch (err) {
        mongoUri = 'mongodb://127.0.0.1:27017/hackverse_interview';
      }
    }
    
    const conn = await mongoose.connect(mongoUri);
    console.log(`MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    console.error(`Error: ${error.message}`);
    process.exit(1);
  }
};

module.exports = connectDB;
