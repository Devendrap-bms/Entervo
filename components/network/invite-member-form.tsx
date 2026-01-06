"use client"

import { useState, useTransition } from "react"
import { useRouter } from "next/navigation"

import {
  inviteNetworkMember,
  finalizeNetwork,
} from "@/app/actions/network.actions"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from "@/components/ui/select"

type Member = {
  id: string
  email: string
  role: string
}

export default function InviteMemberForm({
  networkId,
  ownerId,
  ownerEmail,
  initialMembers,
}: {
  networkId: string
  ownerId: string
  ownerEmail: string
  initialMembers: Member[]
}) {
  const router = useRouter()
  const [pending, startTransition] = useTransition()

  const [members, setMembers] = useState<Member[]>(initialMembers)
  const [email, setEmail] = useState("")
  const [role, setRole] =
    useState<"member" | "guest" | "deputy_leader">("member")

  async function invite() {
    if (!email) return

    await inviteNetworkMember({ networkId, email, role })

    setMembers((prev) => [
      {
        id: crypto.randomUUID(),
        email,
        role,
      },
      ...prev,
    ])

    setEmail("")
    setRole("member")
  }

  function finish() {
    startTransition(async () => {
      await finalizeNetwork(networkId, ownerId, ownerEmail)
      router.replace(`/network/${networkId}`)
    })
  }

  return (
    <div className="space-y-6">
      {/* Invite Row */}
      <div className="flex gap-3">
        <Input
          placeholder="Enter email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <Select value={role} onValueChange={(v) => setRole(v as any)}>
          <SelectTrigger className="w-40">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="member">Member</SelectItem>
            <SelectItem value="guest">Guest</SelectItem>
            <SelectItem value="deputy_leader">Deputy Leader</SelectItem>
          </SelectContent>
        </Select>

        <Button onClick={invite}>Invite</Button>
      </div>

      {/* Members List */}
      <div className="space-y-3">
        {members.length === 0 && (
          <p className="text-muted-foreground text-sm">
            No members invited yet
          </p>
        )}

        {members.map((m) => (
          <div
            key={m.id}
            className="flex items-center justify-between rounded-lg border p-3"
          >
            <span>{m.email}</span>
            <span className="text-sm text-muted-foreground capitalize">
              {m.role.replace("_", " ")}
            </span>
          </div>
        ))}
      </div>

      {/* Finish */}
      <div className="flex justify-end">
        <Button onClick={finish} disabled={pending}>
          Finish
        </Button>
      </div>
    </div>
  )
}
