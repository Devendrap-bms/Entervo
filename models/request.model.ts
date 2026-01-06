import mongoose, { Schema, models, Types } from "mongoose"

const RequestSchema = new Schema(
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

export default models.Request ||
  mongoose.model("Request", RequestSchema)
