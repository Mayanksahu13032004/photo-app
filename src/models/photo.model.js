import mongoose from "mongoose";

const photoSchema = new mongoose.Schema(
  {
    title: String,
    description: String,
    imageUrl: String,

    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
    },

    likes: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
      },
    ],
  },
  { timestamps: true }
);

export default mongoose.model("Photo", photoSchema);