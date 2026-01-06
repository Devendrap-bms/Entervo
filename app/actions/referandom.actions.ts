"use server"

import { connectDB } from "@/lib/db"
import Referral from "@/models/referral.model"

export async function fetchReferrals(networkId: string) {
  await connectDB()
  return Referral.find({ networkId }).lean()
}

export async function createReferral(input: any) {
  await connectDB()
  await Referral.create(input)
}
