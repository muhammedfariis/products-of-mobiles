import mongoose from "mongoose";

const productSchema = new mongoose.Schema({
 brand : {
    type : String ,
    required : true
 },

 color : {
  type : String,
  required : true
 },

 modelnumber : {
    type : Number,
    required : true
 },

 price : {
    type : Number,
    required : true
 }

})

const product = mongoose.model("productofmobile" , productSchema)

export default product