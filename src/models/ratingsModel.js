import mongoose from "mongoose"
const ratingSchema = new mongoose.Schema({
productName:{
    type:mongoose.Schema.Types.ObjectId,
    ref:"products",
    required:true
},
review:{
    type:String
},
rating:{
    type:Number
}
});
export const Rating = mongoose.model("ratings",ratingSchema)