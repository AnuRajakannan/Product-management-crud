
const express = require("express");
const mongoose = require("mongoose");
const Product = require("../models/Product");
const Order = require("../models/Order");

const router = express.Router();


router.get("/", async function (req, res) {
  try {
    const orders = await Order.find().sort({ createdAt: -1 });
    res.json(orders);
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
});

router.post("/", async function (req, res) {
  try {
    const customerName = req.body.customerName;
    const productId = req.body.productId;
    const quantity = Number(req.body.quantity);

    if (!customerName || String(customerName).trim() === "") {
      return res.status(400).json({ message: "Please enter the customer name" });
    }
    if (!productId || !mongoose.Types.ObjectId.isValid(productId)) {
      return res.status(400).json({ message: "Please choose a valid product" });
    }
    if (req.body.quantity === "" || isNaN(quantity) || quantity <= 0 || quantity % 1 !== 0) {
      return res.status(400).json({ message: "Quantity must be a whole number more than 0" });
    }

    
    const product = await Product.findById(productId);
    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }
    if (product.quantity === 0) {
      return res.status(400).json({ message: product.name + " is out of stock" });
    }
    if (quantity > product.quantity) {
      return res.status(400).json({
        message: "Not enough stock. Only " + product.quantity + " available, but you asked for " + quantity,
      });
    }

    product.quantity = product.quantity - quantity;
    await product.save();

    const order = new Order({
      customerName: customerName,
      productId: product._id,
      productName: product.name,
      quantity: quantity,
      amount: product.price * quantity,
    });
    await order.save();

    res.status(201).json(order);
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
});

router.patch("/:id/status", async function (req, res) {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json({ message: "Order id is not valid" });
    }

    const newStatus = req.body.status;

    
    const allowedStatuses = ["Confirmed", "Delivered", "Cancelled"];
    if (!allowedStatuses.includes(newStatus)) {
      return res.status(400).json({ message: "Status must be Confirmed, Delivered or Cancelled" });
    }

    const order = await Order.findById(req.params.id);
    if (!order) {
      return res.status(404).json({ message: "Order not found" });
    }

    if (newStatus === "Confirmed" && order.status !== "Pending") {
      return res.status(400).json({ message: "Only a Pending order can be Confirmed" });
    }

    
    if (newStatus === "Delivered" && order.status !== "Confirmed") {
      return res.status(400).json({ message: "Only a Confirmed order can be Delivered" });
    }

 
    if (newStatus === "Cancelled") {
      if (order.status === "Cancelled") {
        return res.status(400).json({ message: "This order is already cancelled" });
      }
      if (order.status === "Delivered") {
        return res.status(400).json({ message: "A delivered order can not be cancelled" });
      }

     
      const product = await Product.findById(order.productId);
      if (product) {
        product.quantity = product.quantity + order.quantity;
        await product.save();
      }
    }

    order.status = newStatus;
    await order.save();

    res.json(order);
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
});

module.exports = router;
