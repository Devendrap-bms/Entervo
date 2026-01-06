import mongoose, { Schema, models, Types } from "mongoose"

const ReferralSchema = new Schema(
  {
    networkId: { type: Types.ObjectId, ref: "Network", required: true },
    userId: { type: Types.ObjectId, ref: "User", required: true },

    name: String,
    role: String,
    company: String,
    description: String,
    tags: [String],
  },
  { timestamps: true }
)

export default models.Referral ||
  mongoose.model("Referral", ReferralSchema)
