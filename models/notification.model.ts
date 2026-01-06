import mongoose, { Schema, models, Types } from "mongoose"

const NotificationSchema = new Schema(
  {
    userId: { type: Types.ObjectId, ref: "User" },
    title: String,
    relatedUserId: { type: Types.ObjectId, ref: "User" },
    type: String, // "chat" | "request"
  },
  { timestamps: true }
)

export default models.Notification ||
  mongoose.model("Notification", NotificationSchema)
