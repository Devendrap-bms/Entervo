import mongoose, { Schema, models, Types } from "mongoose"

const NetworkSchema = new Schema(
  {
    owner: {
      type: Types.ObjectId,
      ref: "User",
      required: true,
      unique: true,
    },

    name: {
      type: String,
      required: true,
    },

    type: {
      type: String,
      enum: ["hybrid", "online", "offline"],
      required: true,
    },

    maxMembers: {
      type: Number,
      required: true,
    },

    description: String,

    isDraft: {
      type: Boolean,
      default: true,
    },
  },
  { timestamps: true }
)

export default models.Network ||
  mongoose.model("Network", NetworkSchema)
