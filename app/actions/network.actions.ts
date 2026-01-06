"use server"

import { connectDB } from "@/lib/db"
import Network from "@/models/network.model"
import NetworkMember from "@/models/network-member.model"
import User from "@/models/user.model"

/* ============================
   STEP 1 — CREATE DRAFT
============================ */
export async function createNetworkDraft(input: {
  ownerId: string
  name: string
  type: "hybrid" | "online" | "offline"
  maxMembers: number
  description?: string
}) {
  await connectDB()

  const existing = await Network.findOne({
    owner: input.ownerId,
  })

  if (existing) {
    return existing._id.toString()
  }

  const network = await Network.create({
    owner: input.ownerId,
    name: input.name,
    type: input.type,
    maxMembers: input.maxMembers,
    description: input.description,
    isDraft: true,
  })

  return network._id.toString()
}

/* ============================
   STEP 2 — INVITE MEMBER
============================ */
export async function inviteNetworkMember(input: {
  networkId: string
  email: string
  role: "member" | "guest" | "deputy_leader"
}) {
  await connectDB()

  // ✅ Prevent duplicate email invites per network
  const exists = await NetworkMember.findOne({
    networkId: input.networkId,
    email: input.email,
  })

  if (exists) return

  await NetworkMember.create({
    networkId: input.networkId,
    email: input.email,
    role: input.role,
    userId: null, // ✅ explicit
  })
}

/* ============================
   FINALIZE NETWORK
============================ */
export async function finalizeNetwork(
  networkId: string,
  ownerId: string,
  ownerEmail: string
) {
  await connectDB()

  await Network.findByIdAndUpdate(networkId, {
    isDraft: false,
  })

  // ✅ Owner as member
  const exists = await NetworkMember.findOne({
    networkId,
    email: ownerEmail,
  })

  if (!exists) {
    await NetworkMember.create({
      networkId,
      userId: ownerId,
      email: ownerEmail,
      role: "owner",
    })
  }

  await User.findByIdAndUpdate(ownerId, {
    hasBuiltNetwork: true,
  })
}
