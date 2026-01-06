import mongoose, { Schema, models } from "mongoose"

const UserSchema = new Schema(
  {
    name: { type: String, required: true },

    email: {
      type: String,
      unique: true,
      required: true,
    },

    password: {
      type: String,
      required: true,
    },

    verified: {
      type: Boolean,
      default: false,
    },

    hasBuiltNetwork: {
      type: Boolean,
      default: false,
    },
  },
  { timestamps: true }
)

export default models.User || mongoose.model("User", UserSchema)
