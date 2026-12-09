

const express = require("express");
const mongoose = require("mongoose");
const Product = require("../models/Product");
const Order = require("../models/Order");

const router = express.Router();
function checkProduct(body) {
  const price = Number(body.price);
  const quantity = Number(body.quantity);

  if (!body.name || String(body.name).trim() === "") {
    return "Please enter the product name";
  }
  if (isNaN(price) || price <= 0) {
    return "Price must be more than 0";
  }
  if (body.quantity === "" || isNaN(quantity) || quantity < 0 || quantity % 1 !== 0) {
    return "Quantity must be a whole number (0 or more)";
  }
  if(!body.shortName || String(body.shortName).trim() === "" || body.shortName.length>4){
    return "ShortName length must be only 4 Characters";
  }
  return "";
}

router.get("/", async function (req, res) {
  try {
    const products = await Product.find();
    res.json(products);
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
});


router.post("/", async function (req, res) {
  try {
    const problem = checkProduct(req.body);
    if (problem !== "") {
      return res.status(400).json({ message: problem });
    }

    const product = new Product({
      name: req.body.name,
      price: Number(req.body.price),
      quantity: Number(req.body.quantity),
      shortName:req.body.shortName,
    });
    await product.save();

    res.status(201).json(product);
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
});


router.put("/:id", async function (req, res) {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json({ message: "Product id is not valid" });
    }

    const problem = checkProduct(req.body);
    if (problem !== "") {
      return res.status(400).json({ message: problem });
    }

    const product = await Product.findById(req.params.id);
    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }

    product.name = req.body.name;
    product.price = Number(req.body.price);
    product.quantity = Number(req.body.quantity);
    await product.save();

    res.json(product);
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
});


router.delete("/:id", async function (req, res) {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json({ message: "Product id is not valid" });
    }

    const product = await Product.findById(req.params.id);
    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }

    
    const orders = await Order.find({ productId: req.params.id });
    if (orders.length > 0) {
      return res.status(400).json({
        message: "This product has orders, so it cannot be deleted. Change its quantity to 0 instead.",
      });
    }

    await Product.findByIdAndDelete(req.params.id);
    res.json({ message: "Product deleted" });
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
});

module.exports = router;
