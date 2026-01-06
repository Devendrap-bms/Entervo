import { redirect } from "next/navigation"
import { connectDB } from "@/lib/db"
import { getCurrentUser } from "@/lib/auth"

import GuestInvite from "@/models/guest-invite.model"
import Network from "@/models/network.model"

import { AppSidebar } from "@/components/app-sidebar"
import {
  SidebarProvider,
  SidebarInset,
  SidebarTrigger,
} from "@/components/ui/sidebar"
import { Separator } from "@/components/ui/separator"
import InviteGuestDialog from "@/components/guests/invite-dialog"

type PageProps = {
  params: Promise<{
    networkId: string
  }>
}

export default async function GuestsPage({
  params,
}: PageProps) {
  const { networkId } = await params

  const user = await getCurrentUser()
  if (!user) redirect("/login")

  await connectDB()

  const network = await Network.findById(networkId)
  if (!network) redirect("/dashboard")

  const safeUser = {
    _id: user._id.toString(),
    name: user.name,
    email: user.email,
  }

  const isOwner =
    network.owner.toString() === safeUser._id

  const invites = await GuestInvite.find({
    networkId,
  }).lean()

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
          <Separator orientation="vertical" />
          <h1 className="text-2xl font-semibold">
            What people think about Us
          </h1>

          <div className="ml-auto">
            {isOwner && (
              <InviteGuestDialog
                networkId={networkId}
                ownerId={safeUser._id}
              />
            )}
          </div>
        </header>

        {/* GUEST CARDS */}
        <div className="grid grid-cols-3 gap-6 p-8">
          {invites.map((g: any) => (
            <div
              key={g._id.toString()}
              className="rounded-xl border p-6 space-y-3"
            >
              <div className="h-40 rounded-lg bg-muted" />

              <div>
                <p className="font-semibold">
                  {g.email.split("@")[0]}
                </p>
                <p className="text-sm text-muted-foreground">
                  {g.email}
                </p>
              </div>

              <p className="text-sm text-muted-foreground">
                {g.accepted ? "Joined" : "Invited"}
              </p>
            </div>
          ))}
        </div>
      </SidebarInset>
    </SidebarProvider>
  )
}
