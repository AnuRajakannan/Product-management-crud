
const mongoose = require("mongoose");

const productSchema = new mongoose.Schema({
  name: { type: String, required: true },
  price: { type: Number, required: true, min: 0.01 },
  quantity: { type: Number, required: true, min: 0 },
  shortName:{type:String,required:true,minLength:1,maxLength:4} ,
});

module.exports = mongoose.model("Product", productSchema);
