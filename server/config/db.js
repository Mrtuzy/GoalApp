import mongoose from "mongoose";

const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGO_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log(`MongoDB connected to the ${conn.connection.host}`.green.bold.underline);
  } catch (error) {
    console.error(`MongoDB connection failed: ${error.message}`.red.bold.underline);
    process.exit(1);
  }
};

export default connectDB;
