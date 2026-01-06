import mongoose, { Schema, models, Types } from "mongoose"

const MessageSchema = new Schema(
  {
    roomId: { type: Types.ObjectId, ref: "ChatRoom" },
    senderId: { type: Types.ObjectId, ref: "User" },
    text: String,
  },
  { timestamps: true }
)

export default models.Message ||
  mongoose.model("Message", MessageSchema)
