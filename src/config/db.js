import mongoose from "mongoose";

export async function connectDB() {
  if (!process.env.MONGODB_URI) {
    throw new Error("MONGODB_URI .env mein nahi mila");
  }
  await mongoose.connect(process.env.MONGODB_URI);
  console.log("MongoDB connect ho gaya");
}
