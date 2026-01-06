"use client"

import { useEffect, useState } from "react"
import { fetchReferrals } from "@/app/actions/referandom.actions"
import ReferralCard from "./referral-card"
import SplitPanel from "./split-panel"

export default function ReferralGrid({
  networkId,
  currentUserId,
  isOwner,
}: {
  networkId: string
  currentUserId: string
  isOwner: boolean
}) {
  const [referrals, setReferrals] = useState<any[]>([])
  const [panel, setPanel] = useState<null | any>(null)

  useEffect(() => {
    fetchReferrals(networkId).then(setReferrals)
  }, [networkId])

  return (
    <div className="relative flex w-full">
      {/* 🔔 Bell icon */}
      <div className="absolute top-4 right-6 z-10">
        <button
          onClick={() => setPanel({ type: "notifications" })}
          className="h-9 w-9 rounded-full border flex items-center justify-center hover:bg-muted"
        >
          🔔
        </button>
      </div>

      {/* MAIN GRID */}
      <div className="grid grid-cols-3 gap-6 p-8 flex-1">
        {/* EMPTY STATE */}
        {referrals.length === 0 && (
          <div className="col-span-3 flex flex-col items-center justify-center py-24 text-muted-foreground">
            <p className="text-lg font-medium">No referrals yet</p>
            <p className="text-sm">
              Referrals will appear here once members start giving referrals
            </p>
          </div>
        )}

        {/* REFERRAL CARDS */}
        {referrals.map((r) => (
          <ReferralCard
            key={r._id}
            data={r}
            onHandshake={() =>
              setPanel({ type: "chat", userId: r.userId })
            }
          />
        ))}
      </div>

      {/* SPLIT PANEL */}
      {panel && (
        <SplitPanel
          panel={panel}
          onClose={() => setPanel(null)}
          networkId={networkId}
          currentUserId={currentUserId}
          isOwner={isOwner}
        />
      )}
    </div>
  )
}
