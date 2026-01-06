import { Bell } from "lucide-react"

export default function NotificationsPanel({
  onOpenChat,
}: any) {
  return (
    <div>
      <h2 className="font-semibold mb-4 flex gap-2">
        <Bell /> Requests?
      </h2>

      <div
        className="cursor-pointer border p-3 rounded"
        onClick={onOpenChat}
      >
        New message request
      </div>
    </div>
  )
}
