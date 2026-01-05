import mongoose from "mongoose";

const connectDB = async (url) => {
    if (!url) {
        console.warn(
            'MONGO_URL is not set. Skipping MongoDB connection. Add a valid MONGO_URL to .env or your environment.'
        );
        return false;
    }

    try {
        // Mongoose v6+ uses sensible defaults; don't pass legacy options that newer
        // drivers no longer accept.
        await mongoose.connect(url);
        console.log("MongoDB connected successfully");
        return true;
    } catch (error) {
        console.error("MongoDB connection failed:", error);
        // Do not exit the process here; return false so caller can decide how to proceed.
        return false;
    }
};

export default connectDB;
