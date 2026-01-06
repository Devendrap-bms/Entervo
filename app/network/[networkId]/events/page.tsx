import { redirect } from "next/navigation"
import { getCurrentUser } from "@/lib/auth"
import { connectDB } from "@/lib/db"

import Network from "@/models/network.model"
import {
  getApprovedEvents,
  getPendingEvents,
} from "@/app/actions/event.actions"

import { AppSidebar } from "@/components/app-sidebar"
import {
  SidebarProvider,
  SidebarInset,
  SidebarTrigger,
} from "@/components/ui/sidebar"
import { Separator } from "@/components/ui/separator"
import { Calendar } from "@/components/ui/calendar"
import { AddEventDialog } from "@/components/events/add-event-dialog"
import { PendingEvents } from "@/components/events/pending-events"

type PageProps = {
  params: Promise<{
    networkId: string
  }>
}

export default async function EventCalendarPage({
  params,
}: PageProps) {
  /* ===========================
     UNWRAP PARAMS (IMPORTANT)
  ============================ */
  const { networkId } = await params

  const user = await getCurrentUser()
  if (!user) redirect("/login")

  await connectDB()

  const network = await Network.findById(networkId)
  if (!network || network.isDraft) redirect("/dashboard")

  const isOwner =
    network.owner.toString() === user._id.toString()

  const approvedEvents = await getApprovedEvents(networkId)

  const pendingEvents = isOwner
    ? await getPendingEvents(networkId)
    : []

  const eventDates = approvedEvents.map(
    (e: any) => new Date(e.eventDate)
  )

  const safeUser = {
    _id: user._id.toString(),
    name: user.name,
    email: user.email,
  }

  return (
    <SidebarProvider>
      <AppSidebar
        user={safeUser}
        networks={[
          {
            id: network._id.toString(),
            name: network.name,
            role: isOwner ? "owner" : "member",
          },
        ]}
      />

      <SidebarInset>
        {/* HEADER */}
        <header className="flex h-16 items-center gap-2 px-4">
          <SidebarTrigger />
          <Separator orientation="vertical" className="h-4" />
          <h1 className="font-medium">Event Calendar</h1>

          <div className="ml-auto">
            <AddEventDialog
              networkId={networkId}
              userId={safeUser._id}
            />
          </div>
        </header>

        {/* CONTENT */}
        <div className="flex gap-10 px-8 py-6">
          {/* LEFT */}
          <div className="w-[340px] space-y-6">
            <Calendar
              mode="multiple"
              selected={eventDates}
            />

            {isOwner && (
              <PendingEvents events={pendingEvents} />
            )}
          </div>

          {/* RIGHT */}
          <div className="flex-1 space-y-4">
            {approvedEvents.length === 0 && (
              <div className="text-muted-foreground">
                No events yet
              </div>
            )}

            {approvedEvents.map((event: any) => (
              <div
                key={event._id.toString()}
                className="rounded-xl border p-4"
              >
                <p className="font-medium">
                  {event.title}
                </p>
                <p className="text-sm text-muted-foreground">
                  {new Date(
                    event.eventDate
                  ).toDateString()}
                </p>

                {event.description && (
                  <p className="mt-2 text-sm">
                    {event.description}
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>
      </SidebarInset>
    </SidebarProvider>
  )
}
