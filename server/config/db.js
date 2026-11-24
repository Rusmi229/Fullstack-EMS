import mongoose from "mongoose";

const connectDB = async () => {
    try {
         mongoose.connection.on('connected' , ()=> console.log("Databse connected"))
         await mongoose.connect(process.env.MONGODB_URL)
    }catch (error) {
       console.error("Database connection failed:", error.message)
    }
}

export default connectDB;