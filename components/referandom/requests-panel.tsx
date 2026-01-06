import { Button } from "@/components/ui/button"

export default function RequestsPanel({
  networkId,
}: {
  networkId: string
}) {
  return (
    <div className="p-4">
      <h2 className="font-semibold mb-4">
        Join Requests
      </h2>

      {/* TEMP UI (DB hookup comes later) */}
      <div className="border p-4 rounded">
        <p className="mb-2">User wants to join this network</p>
        <Button size="sm">Approve</Button>
      </div>
    </div>
  )
}
