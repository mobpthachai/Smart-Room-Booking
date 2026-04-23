import mongoose from "mongoose";

export const connectMongoDB = async () => {
    try {
        await mongoose.connect(process.env.MONGODB_URI, {
            dbName: "Accounts", // ย้ายมาใส่ตรงนี้ครับ
        });
        console.log("Connected to MONGODB");
    } catch (error) {
        console.log("Error connecting to MongoDB: ", error);
    }
}