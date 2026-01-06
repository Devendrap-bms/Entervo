"use client"

import { approveEventAction } from "@/app/actions/event.actions"
import { Button } from "@/components/ui/button"

export default function ApproveEventCard({ event }: any) {
  return (
    <div className="rounded-xl border p-4 flex items-center justify-between">
      <div>
        <div className="font-medium">{event.title}</div>
        <div className="text-sm text-muted-foreground">
          {event.description}
        </div>
      </div>

      <Button
        size="sm"
        onClick={async () => {
          await approveEventAction(event._id)
          location.reload()
        }}
      >
        Approve
      </Button>
    </div>
  )
}
