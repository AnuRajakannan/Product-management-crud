
require("dotenv").config(); 

const express = require("express");
const cors = require("cors");

const connectDB = require("./config/db");
const productRoutes = require("./routes/productRoutes");
const orderRoutes = require("./routes/orderRoutes");

const app = express();

app.use(cors());
app.use(express.json()); 

app.use("/api/products", productRoutes);

app.use("/api/orders", orderRoutes);


const PORT = process.env.PORT || 5000;

connectDB().then(function () {
  app.listen(PORT, function () {
    console.log("Server running on http://localhost:" + PORT);
  });
});
