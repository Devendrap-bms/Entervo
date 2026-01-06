import mongoose, { Schema, models, Types } from "mongoose"

const GuestInviteSchema = new Schema(
  {
    networkId: {
      type: Types.ObjectId,
      ref: "Network",
      required: true,
      index: true,
    },
    email: {
      type: String,
      required: true,
    },
    invitedBy: {
      type: Types.ObjectId,
      ref: "User",
      required: true,
    },
    accepted: {
      type: Boolean,
      default: false,
    },
  },
  { timestamps: true }
)

export default models.GuestInvite ||
  mongoose.model("GuestInvite", GuestInviteSchema)
