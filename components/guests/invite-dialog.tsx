"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"

import { inviteGuestAction } from "@/app/actions/guest.actions"

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

export default function InviteGuestDialog({
  networkId,
  ownerId,
}: {
  networkId: string
  ownerId: string
}) {
  const router = useRouter()
  const [email, setEmail] = useState("")
  const [loading, setLoading] = useState(false)

  async function invite() {
    if (!email) return

    setLoading(true)
    await inviteGuestAction(networkId, email, ownerId)
    setEmail("")
    setLoading(false)

    // ✅ THIS IS THE FIX
    router.refresh()
  }

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button>Invite +</Button>
      </DialogTrigger>

      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Invite Guest</DialogTitle>
        </DialogHeader>

        <div className="space-y-4">
          <Input
            placeholder="Enter email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <Button
            className="w-full"
            onClick={invite}
            disabled={loading}
          >
            Invite
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  )
}
