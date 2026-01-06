"use client"

import { approveEventAction } from "@/app/actions/event.actions"
import { Button } from "@/components/ui/button"

export function PendingEvents({
  events,
}: {
  events: any[]
}) {
  if (events.length === 0) return null

  return (
    <div className="space-y-3">
      <h3 className="font-medium">
        Pending Approvals
      </h3>

      {events.map((event) => (
        <div
          key={event._id}
          className="flex items-center justify-between rounded-lg border p-3"
        >
          <div>
            <p className="font-medium">
              {event.title}
            </p>
            <p className="text-sm text-muted-foreground">
              {new Date(event.eventDate).toDateString()}
            </p>
          </div>

          <Button
            size="sm"
            onClick={async () => {
              await approveEventAction(event._id)
              window.location.reload()
            }}
          >
            Approve
          </Button>
        </div>
      ))}
    </div>
  )
}
