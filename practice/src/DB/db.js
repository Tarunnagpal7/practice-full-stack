import mongoose from "mongoose";

 const connectDB = async()=>{
   await mongoose
    .connect("mongodb+srv://tarunnagpal:tarun123@cluster0.tjwcmwl.mongodb.net/shortURL")
    .then((e)=>{console.log(e.connection.host)})
    .catch((error)=>console.log(error))
}

export default connectDB;