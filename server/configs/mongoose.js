const mongoose = require("mongoose");

const connectDB = async () => {
  try {
    console.log("mongdb is running")
     console.time("MongoDB Connection");
    mongoose.connection.on("connected", () => {
      console.log("DATABASE CONNECTED SUCCESSFULLY");
    });
    await mongoose.connect(`${process.env.MONGO_URI}`);
    console.timeEnd("MongoDB Connection");
  } catch (error) {
    console.log(error.message);
  }
};
module.exports = connectDB;
