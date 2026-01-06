import mongoose, { Schema, models, Types } from "mongoose"

const EventSchema = new Schema(
  {
    networkId: {
      type: Types.ObjectId,
      ref: "Network",
      required: true,
    },

    createdBy: {
      type: Types.ObjectId,
      ref: "User",
      required: true,
    },

    title: {
      type: String,
      required: true,
    },

    description: {
      type: String,
    },

    eventDate: {
      type: Date,
      required: true,
    },

    status: {
      type: String,
      enum: ["approved", "pending"],
      default: "pending",
    },
  },
  { timestamps: true }
)

export default models.Event || mongoose.model("Event", EventSchema)
