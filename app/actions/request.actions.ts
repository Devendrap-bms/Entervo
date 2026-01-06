"use server"

import { connectDB } from "@/lib/db"
import JoinRequest from "@/models/join-request.model"
import NetworkMember from "@/models/network-member.model"

export async function requestToJoin(networkId: string, userId: string) {
  await connectDB()
  await JoinRequest.create({ networkId, userId })
}

export async function approveRequest(requestId: string) {
  await connectDB()
  const req = await JoinRequest.findById(requestId)
  if (!req) return

  req.status = "approved"
  await req.save()

  await NetworkMember.create({
    networkId: req.networkId,
    userId: req.userId,
    role: "member",
  })
}
