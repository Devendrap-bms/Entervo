"use client"

import { Card } from "@/components/ui/card"
import { Handshake } from "lucide-react"

export default function ReferralCard({ data, onHandshake }: any) {
  return (
    <Card className="p-4 relative">
      <button
        onClick={onHandshake}
        className="absolute top-3 right-3"
      >
        <Handshake size={16} />
      </button>

      <h3 className="font-semibold">{data.name}</h3>
      <p className="text-sm text-muted-foreground">
        {data.role}
      </p>
      <p className="mt-2 text-sm">{data.description}</p>
    </Card>
  )
}
