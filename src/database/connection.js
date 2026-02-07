import mongoose from "mongoose";
import configService from "../config/config.service.js";
const connectDB = async () => {
  try {
    await mongoose.connect(configService.MONGODB_URI);
    console.log("MongoDB Connected Successfully ");
  } catch (error) {
    console.error("DB Error ", error.message);
    process.exit(1);
  }
};

export default connectDB;
