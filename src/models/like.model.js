import mongoose from "mongoose";

const likeSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "InstaUser",
      required: [true, "user is required"],
    },
    post: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "InstaPost",
      required: [true, "Post is required "],
    },
  },
  { timestamps: true },
);


const likeModel = mongoose.model("Likes",likeSchema)

export default likeModel
