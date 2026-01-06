import mongoose, { Schema, models, Types } from "mongoose"

const TestimonySchema = new Schema(
  {
    networkId: {
      type: Types.ObjectId,
      ref: "Network",
      required: true,
      index: true,
    },

    createdBy: {
      type: Types.ObjectId,
      ref: "User",
      required: true,
    },

    name: {
      type: String,
      required: true,
    },

    message: {
      type: String,
      required: true,
    },
  },
  { timestamps: true }
)

export default models.Testimony ||
  mongoose.model("Testimony", TestimonySchema)
