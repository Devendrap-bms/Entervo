"use client"

import ChatPanel from "./chat-panel"
import NotificationsPanel from "./notifications-panel"
import RequestsPanel from "./requests-panel"

export default function SplitPanel({
  panel,
  onClose,
  networkId,
  currentUserId,
  isOwner,
}: {
  panel: any
  onClose: () => void
  networkId: string
  currentUserId: string
  isOwner: boolean
}) {
  return (
    <div className="relative w-[360px] border-l bg-white h-full">
      {/* CLOSE */}
      <button
        onClick={onClose}
        className="absolute top-3 right-3 text-muted-foreground"
      >
        ✕
      </button>

      {panel.type === "chat" && (
        <ChatPanel
          networkId={networkId}
          currentUserId={currentUserId}
          targetUserId={panel.userId}
        />
      )}

      {panel.type === "notifications" && (
        <NotificationsPanel />
      )}

      {panel.type === "requests" && isOwner && (
        <RequestsPanel networkId={networkId} />
      )}
    </div>
  )
}
