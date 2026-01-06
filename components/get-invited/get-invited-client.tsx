"use client"

import { useState } from "react"
import NetworkCard from "./network-card"
import NetworkDetails from "./network-details"

export default function GetInvitedClient({
  user,
  networks,
}: {
  user: { _id: string; email: string }
  networks: any[]
}) {
  const [query, setQuery] = useState("")
  const [selected, setSelected] = useState<any>(null)

  const filtered = networks.filter((n) =>
    n.name.toLowerCase().includes(query.toLowerCase())
  )

  return (
    <div className="flex gap-6 p-8">
      {/* LEFT */}
      <div className="w-[420px] space-y-4">
        <input
          className="w-full border rounded px-3 py-2"
          placeholder="Search..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />

        {filtered.map((n) => (
          <NetworkCard
            key={n.id}
            network={n}
            onSelect={() => setSelected(n)}
          />
        ))}
      </div>

      {/* RIGHT */}
      <div className="flex-1">
        {selected ? (
          <NetworkDetails
            network={selected}
            user={user}
          />
        ) : (
          <div className="h-full flex items-center justify-center text-muted-foreground">
            Select a network to view details
          </div>
        )}
      </div>
    </div>
  )
}
