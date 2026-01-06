import mongoose, { Schema, models, Types } from "mongoose"

const NetworkMemberSchema = new Schema(
  {
    networkId: {
      type: Types.ObjectId,
      ref: "Network",
      required: true,
      index: true,
    },

    userId: {
      type: Types.ObjectId,
      ref: "User",
      default: null, // ✅ important
    },

    email: {
      type: String,
      required: true,
    },

    role: {
      type: String,
      enum: ["owner", "deputy_leader", "member", "guest"],
      required: true,
    },
  },
  { timestamps: true }
)

// ✅ IMPORTANT: NO UNIQUE COMPOUND INDEX
// Invites are email-based, not userId-based

export default models.NetworkMember ||
  mongoose.model("NetworkMember", NetworkMemberSchema)
