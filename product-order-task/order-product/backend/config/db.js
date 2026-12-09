
const mongoose = require("mongoose");

function connectDB() {

  return mongoose
    .connect(process.env.MONGO_URI)
    .then(function () {
      console.log("MongoDB connected");
    })
    .catch(function (error) {
      console.log("MongoDB connection failed: " + error.message);
      process.exit(1); 
    });
}

module.exports = connectDB;
