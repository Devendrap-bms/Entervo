"use client"

import { Button } from "@/components/ui/button"
import { requestToJoinNetwork } from "@/app/actions/join-network.actions"

export default function NetworkDetails({
  network,
  user,
}: {
  network: any
  user: { _id: string; email: string }
}) {
  async function requestJoin() {
    await requestToJoinNetwork(
      network.id,
      user._id,
      user.email
    )
    alert("Request sent")
  }

  return (
    <div className="border rounded-xl p-6 space-y-4">
      <h2 className="text-xl font-semibold">
        {network.name}
      </h2>

      <p className="text-muted-foreground">
        {network.description}
      </p>

      <div className="flex justify-end gap-3">
        <Button variant="outline">
          Schedule a Meeting
        </Button>
        <Button onClick={requestJoin}>
          Request to Join +
        </Button>
      </div>
    </div>
  )
}
