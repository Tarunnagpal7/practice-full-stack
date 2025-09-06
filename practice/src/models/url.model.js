import mongoose, { Schema } from "mongoose";
import { type } from "os";

const URLSchema = new Schema({

    shortURL:{
        type:String,
        required : true,
        unique : true
    },
    redirectURL:{
        type : String,
        unique : true
    },
    visitedHistory : [{timestamp : {type : Number}}]

},{timestamps:true})

const url  = mongoose.model("url", URLSchema);
export default url;