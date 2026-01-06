"use server"

import { connectDB } from "@/lib/db"
import JoinRequest from "@/models/join-request.model"
import NetworkMember from "@/models/network-member.model"

export async function requestToJoinNetwork(
  networkId: string,
  userId: string,
  email: string
) {
  await connectDB()

  const exists = await JoinRequest.findOne({
    networkId,
    userId,
  })

  if (exists) return

  await JoinRequest.create({
    networkId,
    userId,
  })
}

/* OWNER APPROVAL (used later in Referandom) */
export async function approveJoinRequest(
  requestId: string,
  networkId: string,
  userId: string,
  email: string
) {
  await connectDB()

  await JoinRequest.findByIdAndUpdate(requestId, {
    status: "approved",
  })

  await NetworkMember.create({
    networkId,
    userId,
    email,
    role: "member",
  })
}
