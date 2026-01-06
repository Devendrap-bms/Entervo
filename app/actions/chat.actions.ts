"use server"

import { connectDB } from "@/lib/db"
import ChatRoom from "@/models/chat-room.model"
import Message from "@/models/message.model"

export async function getOrCreateChat(networkId: string, a: string, b: string) {
  await connectDB()

  let room = await ChatRoom.findOne({
    networkId,
    members: { $all: [a, b] },
  })

  if (!room) {
    room = await ChatRoom.create({
      networkId,
      members: [a, b],
    })
  }

  return room._id.toString()
}

export async function sendMessage(roomId: string, senderId: string, text: string) {
  await connectDB()
  await Message.create({ roomId, senderId, text })
}

export async function fetchMessages(roomId: string) {
  await connectDB()
  return Message.find({ roomId }).sort({ createdAt: 1 }).lean()
}
