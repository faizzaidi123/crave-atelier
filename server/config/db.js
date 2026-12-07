import mongoose from 'mongoose';

let isMongoConnected = false;

export const connectDB = async () => {
  if (process.env.VERCEL && !process.env.MONGODB_URI) {
    isMongoConnected = false;
    return false;
  }
  try {
    const uri = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/crave-atelier';
    const conn = await mongoose.connect(uri, {
      serverSelectionTimeoutMS: 2500,
    });
    isMongoConnected = true;
    console.log(`MongoDB Connected: ${conn.connection.host}`);
    return true;
  } catch (error) {
    isMongoConnected = false;
    console.log(`MongoDB daemon not reachable (${error.message}). Switching to High-Speed In-Memory Production Store with seeded data.`);
    return false;
  }
};

export const getDbStatus = () => isMongoConnected;
