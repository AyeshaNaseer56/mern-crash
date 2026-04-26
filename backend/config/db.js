import mongoose  from "mongoose";

export default async function connectDB(){
    try{
        const conn = await mongoose.connect(process.env.MONGO_URI);
       
        console.log("MONGODB connected successfully")
    }catch(error){
console.log("Error found", error)
process.exit(1); // 1 means failure and exit // 0 means successfull
    }
}