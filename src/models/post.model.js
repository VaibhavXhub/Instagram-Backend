import mongoose from "mongoose";

const postSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "InstaUser",
    required: [true, "User is required"],
  },
  media: [
    {
      // array of objects multiple media in a single post can be attached
      url: {
        type: String,
        required: [true, "Media URL is required"],
      },
      mediaType: {
        type: String,
        enum: ["image", "video"],
        required: [true, "Media Type is required"],
      },
    },
  ],
  
  caption:{
    type:String,
    trim:true,
    maxlength:[2200,"Caption cannot exceed 2200 characters"]
  }
});

const postModel = mongoose.model("InstaPost",postSchema)

export default postModel;
