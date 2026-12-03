import mongoose from 'mongoose';

// Function to connect to MongoDB database
export const connectDB = async (): Promise<void> => {
  try {
    // Read the connection string from .env
    const mongoURI = process.env.MONGO_URI;

    // Check if MONGO_URI is defined
    if (!mongoURI) {
      console.error('MONGO_URI is not defined in .env file');
      process.exit(1);
    }

    // Attempt connection
    const conn = await mongoose.connect(mongoURI);

    console.log(`MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    console.error('MongoDB connection error:', error);
    // Exit application with failure
    process.exit(1);
  }
};