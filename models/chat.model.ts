import mongoose, { Schema, models, Types } from "mongoose"

const ChatSchema = new Schema(
  {
    networkId: { type: Types.ObjectId, ref: "Network", required: true },
    users: [{ type: Types.ObjectId, ref: "User" }],
  },
  { timestamps: true }
)

export default models.Chat ||
  mongoose.model("Chat", ChatSchema)
