import mongoose, { Schema, models, Types } from "mongoose"

const ChatRoomSchema = new Schema(
  {
    networkId: { type: Types.ObjectId, ref: "Network" },
    members: [{ type: Types.ObjectId, ref: "User" }],
  },
  { timestamps: true }
)

export default models.ChatRoom ||
  mongoose.model("ChatRoom", ChatRoomSchema)
