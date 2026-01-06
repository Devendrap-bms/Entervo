import mongoose, { Schema, models, Types } from "mongoose"

const JoinRequestSchema = new Schema(
  {
    networkId: { type: Types.ObjectId, ref: "Network", required: true },
    userId: { type: Types.ObjectId, ref: "User", required: true },
    status: {
      type: String,
      enum: ["pending", "approved", "rejected"],
      default: "pending",
    },
  },
  { timestamps: true }
)

export default models.JoinRequest ||
  mongoose.model("JoinRequest", JoinRequestSchema)
