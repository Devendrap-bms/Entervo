"use server"

import { connectDB } from "@/lib/db"
import Event from "@/models/event.model"
import Network from "@/models/network.model"

/* CREATE EVENT */
export async function createEventAction(input: {
  networkId: string
  userId: string
  title: string
  description?: string
  eventDate: string
}) {
  await connectDB()

  const network = await Network.findById(input.networkId)
  if (!network) throw new Error("Network not found")

  const isOwner = network.owner.toString() === input.userId

  await Event.create({
    networkId: input.networkId,
    createdBy: input.userId,
    title: input.title,
    description: input.description,
    eventDate: new Date(input.eventDate),
    status: isOwner ? "approved" : "pending",
  })
}

/* GET APPROVED EVENTS */
export async function getApprovedEvents(networkId: string) {
  await connectDB()

  return Event.find({
    networkId,
    status: "approved",
  }).sort({ eventDate: 1 }).lean()
}

/* GET PENDING EVENTS (OWNER ONLY) */
export async function getPendingEvents(networkId: string) {
  await connectDB()

  return Event.find({
    networkId,
    status: "pending",
  }).sort({ createdAt: -1 }).lean()
}

/* APPROVE EVENT */
export async function approveEventAction(eventId: string) {
  await connectDB()

  await Event.findByIdAndUpdate(eventId, {
    status: "approved",
  })
}
