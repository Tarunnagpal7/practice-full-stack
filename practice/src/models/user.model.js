import mongoose from "mongoose";
import { Schema } from "mongoose";

const userSchema = new Schema({
    firstname :{
        type:String,
        required:true
    },
    lastname:{
        type:String,
        require:true
    },
    email: {
        type:String,
        unique:true,
        required : true
    },
    jobtitle:{
        type:String,
        required:true
    },
    gender:{
        type:String,
        required: true
    }

},{
    timestamps:true
})

export const User =  mongoose.model("user",userSchema);