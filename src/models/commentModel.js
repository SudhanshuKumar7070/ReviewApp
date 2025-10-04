import mongoose from "mongoose";
const commentSchema= new mongoose.Schema({
   comment:{
    type:String,
    required: true
   },
   productId:{
       type:mongoose.Schema.Types.ObjectId,
       ref:"products"
   },
   commentId:{
       type:mongoose.Schema.Types.ObjectId,
       ref:"comments"
   },
   owner:{
    type: mongoose.Schema.Types.ObjectId,
    ref:"users"
   },


},{timestamps:true})

export const Comment = mongoose.model("comments",commentSchema);