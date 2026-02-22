const mongoose=require("mongoose")
const post_schema=new mongoose.Schema(
{
title:String,
content:String,
 user:{type:mongoose.Schema.Types.ObjectId,ref:"User"}

})
module.exports= mongoose.model("Post",post_schema)
