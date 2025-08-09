const mongoose = require("mongoose");

const db = async () => {
  try {
    mongoose.set("strictQuery", false);
    await mongoose.connect(process.env.MONGO_URL);
    // await mongoose.connect("mongodb://localhost:27017/expense-tracker-mern");
    console.log("Db Connected");
  } catch (error) {
    console.log("DB Connection Error");
  }
};

module.exports = { db };
