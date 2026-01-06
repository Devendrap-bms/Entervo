"use server"

import { connectDB } from "@/lib/db"
import Testimony from "@/models/testimony.model"

export async function createTestimony(input: {
  networkId: string
  userId: string
  name: string
  message: string
}) {
  await connectDB()

  await Testimony.create({
    networkId: input.networkId,
    createdBy: input.userId,
    name: input.name,
    message: input.message,
  })
}
