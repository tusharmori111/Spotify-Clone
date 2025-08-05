import mongoose from "mongoose";

export const connectDB = async () => {
  try {
    console.log("Loaded URI:", process.env.MONGODB_URI);  // <--- DEBUG LINE
    const conn = await mongoose.connect(process.env.MONGODB_URI);
    console.log(`✅ Connected to MongoDB: ${conn.connection.host}`);
  } catch (error) {
    console.error("❌ Failed to connect to MongoDB", error);
    process.exit(1);
  }
};
