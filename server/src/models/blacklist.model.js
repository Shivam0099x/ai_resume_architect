import mongoose from "mongoose";

const blackListTokenSchema = new mongoose.Schema({
    token:{
        required:[true,"Token is required for blacklisting "],
        type:String
    }
},{timestamps:true})

const Token = mongoose.model("Token", blackListTokenSchema)
export default Token