"use client"

import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"

export default function NetworkCard({
  network,
  onSelect,
}: {
  network: any
  onSelect: () => void
}) {
  return (
    <Card className="p-4 space-y-2">
      <div className="flex justify-between">
        <h3 className="font-medium">{network.name}</h3>
        <span className="text-xs border px-2 rounded">
          {network.type}
        </span>
      </div>

      <p className="text-sm text-muted-foreground line-clamp-2">
        {network.description}
      </p>

      <Button variant="outline" size="sm" onClick={onSelect}>
        View
      </Button>
    </Card>
  )
}
