import mongoose from "mongoose";
import _config from "./config.js"

const ConnectToDB = async (req, res) => {
  await mongoose.connect(_config.MONGO_URI);
  console.log("Connected to MONGO DB")
};

export default ConnectToDB;
