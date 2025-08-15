// create a database connection
const mongoose = require("mongoose");
const connect = mongoose.connect("mongodb://127.0.0.1:27017/login-tute");

connect
  .then(() => {
    console.log("✅ MongoDB Connected");
  })

  .catch(() => {
    console.log("database cannot be connected");
  });

// create schema
const loginSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },
  password: {
    type: String,
  },
});

// create a model
// collection part
const collection = new mongoose.model("user", loginSchema);

module.exports = collection;
