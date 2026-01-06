"use client"

import { useEffect, useState } from "react"
import {
  getOrCreateChat,
  fetchMessages,
  sendMessage,
} from "@/app/actions/chat.actions"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

type ChatPanelProps = {
  networkId: string
  currentUserId: string
  targetUserId: string
}

export default function ChatPanel({
  networkId,
  currentUserId,
  targetUserId,
}: ChatPanelProps) {
  const [roomId, setRoomId] = useState<string | null>(null)
  const [messages, setMessages] = useState<any[]>([])
  const [text, setText] = useState("")

  useEffect(() => {
    async function init() {
      const room = await getOrCreateChat(
        networkId,
        currentUserId,
        targetUserId
      )
      setRoomId(room)

      const msgs = await fetchMessages(room)
      setMessages(msgs)
    }

    init()
  }, [networkId, currentUserId, targetUserId])

  async function handleSend() {
    if (!text || !roomId) return

    await sendMessage(roomId, currentUserId, text)
    setMessages((prev) => [
      ...prev,
      { senderId: currentUserId, text },
    ])
    setText("")
  }

  return (
    <div className="flex flex-col h-full p-4">
      <div className="flex-1 space-y-2 overflow-y-auto">
        {messages.map((m, i) => (
          <div
            key={i}
            className={`text-sm p-2 rounded max-w-[80%] ${
              m.senderId === currentUserId
                ? "bg-black text-white ml-auto"
                : "bg-muted"
            }`}
          >
            {m.text}
          </div>
        ))}
      </div>

      <div className="flex gap-2 mt-4">
        <Input
          placeholder="Message..."
          value={text}
          onChange={(e) => setText(e.target.value)}
        />
        <Button onClick={handleSend}>Send</Button>
      </div>
    </div>
  )
}
