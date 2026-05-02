const mongoose = require("mongoose");

const connectDB = async () => {
  try {
    await mongoose.connect("mongodb+srv://sushmitanaik2703:Sushmitanaik2703@cluster0.dgiyiex.mongodb.net/assignmentDB?retryWrites=true&w=majority");
    console.log("MongoDB Connected ✅");
  } catch (error) {
    console.log(error);
  }
};

module.exports = connectDB;