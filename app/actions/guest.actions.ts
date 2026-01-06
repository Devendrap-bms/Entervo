"use server"

import { connectDB } from "@/lib/db"
import GuestInvite from "@/models/guest-invite.model"

export async function inviteGuestAction(
  networkId: string,
  email: string,
  ownerId: string
) {
  await connectDB()

  const exists = await GuestInvite.findOne({
    networkId,
    email,
  })

  if (exists) return

  await GuestInvite.create({
    networkId,
    email,
    invitedBy: ownerId,
  })
}
