"use server"

import { connectDB } from "@/lib/db"
import CompanyProfile from "@/models/company-profile.model"

export async function saveCompanyProfile(input: any) {
  await connectDB()

  await CompanyProfile.findOneAndUpdate(
    {
      userId: input.userId,
      networkId: input.networkId,
    },
    input,
    { upsert: true }
  )
}
