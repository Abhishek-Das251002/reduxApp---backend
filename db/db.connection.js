const mongoose = require("mongoose");
require("dotenv").config()

const mongoURI = process.env.MONGODB_URI;

const initializeDatabase = async () => {
  await mongoose.connect(mongoURI)
  .then(() => console.log("connect to DB."))
  .catch((error) => console.log("error occured while connecting to database", error))
};

module.exports = { initializeDatabase };
