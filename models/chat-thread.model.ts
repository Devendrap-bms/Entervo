import mongoose, { Schema, models, Types } from "mongoose"

const ChatThreadSchema = new Schema(
  {
    networkId: { type: Types.ObjectId, ref: "Network" },
    members: [{ type: Types.ObjectId, ref: "User" }],
  },
  { timestamps: true }
)

export default models.ChatThread ||
  mongoose.model("ChatThread", ChatThreadSchema)
