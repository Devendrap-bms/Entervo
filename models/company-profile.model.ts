import mongoose, { Schema, models, Types } from "mongoose"

const CompanyProfileSchema = new Schema(
  {
    userId: { type: Types.ObjectId, ref: "User", required: true },
    networkId: { type: Types.ObjectId, ref: "Network", required: true },

    name: String,
    about: String,
    services: [String],
    industries: [String],
    location: String,
    budget: String,
    experience: String,
    timeRequired: String,
  },
  { timestamps: true }
)

export default
  models.CompanyProfile ||
  mongoose.model("CompanyProfile", CompanyProfileSchema)
