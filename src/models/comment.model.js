import mongoose from "mongoose";

const commentSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "InstaUser",
      required: [true, "User is required"],
    },
    post: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "InstaPost",
      required: [true, "Post is required"],
    },
    parentComment: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "InstaPostComment",
      default: null,
    },
    comment: {
      type: String,
      required: [true, "Comment is required"],
      trim: true,
      maxlength: [300, "Comment cannot exceed 300 characters"],
    },
  },
  {
    timestamps: true,
  },
);

const commentModel = mongoose.model("InstaPostComemnt", commentSchema);

export default commentModel

