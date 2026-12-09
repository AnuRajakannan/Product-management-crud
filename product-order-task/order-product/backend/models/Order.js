
const mongoose = require("mongoose");

const orderSchema = new mongoose.Schema({
  customerName: { type: String, required: true },

  productId: { type: mongoose.Schema.Types.ObjectId, ref: "Product", required: true },

  productName: { type: String, required: true },
  quantity: { type: Number, required: true, min: 1 },
  amount: { type: Number, required: true },

  status: {
    type: String,
    enum: ["Pending", "Confirmed", "Cancelled", "Delivered"],
    default: "Pending",
  },

  createdAt: { type: Date, default: Date.now }, 
});

module.exports = mongoose.model("Order", orderSchema);
