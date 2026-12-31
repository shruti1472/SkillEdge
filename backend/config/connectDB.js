import mongoose from "mongoose";

const connectDB = async () => {
    try {
        console.log("MongoDB URL exists:", !!process.env.MONGODB_URL);
        console.log("MongoDB URL starts correctly:",
            process.env.MONGODB_URL?.startsWith("mongodb+srv://")
        );

        await mongoose.connect(process.env.MONGODB_URL);

        console.log("Connected to MongoDB successfully");
    } catch (error) {
        console.log("Error connecting to MongoDB:", error);
    }
};

export default connectDB;