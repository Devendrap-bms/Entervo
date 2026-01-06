import { redirect } from "next/navigation"
import { getCurrentUser } from "@/lib/auth"
import { connectDB } from "@/lib/db"

import Network from "@/models/network.model"
import NetworkMember from "@/models/network-member.model"

import { AppSidebar } from "@/components/app-sidebar"
import {
  SidebarProvider,
  SidebarInset,
  SidebarTrigger,
} from "@/components/ui/sidebar"
import { Separator } from "@/components/ui/separator"
import { Button } from "@/components/ui/button"

export default async function DashboardPage() {
  const user = await getCurrentUser()
  if (!user) redirect("/login")

  await connectDB()

  /* ================================
     1️⃣ CHECK OWNED FINAL NETWORK
  ================================= */
  const ownedNetwork = await Network.findOne({
    owner: user._id,
    isDraft: false,
  })

  if (ownedNetwork) {
    redirect(`/network/${ownedNetwork._id}`)
  }

  /* ================================
     2️⃣ CHECK JOINED FINAL NETWORK
  ================================= */
  const memberEntry = await NetworkMember.findOne({
    email: user.email,
  })

  if (memberEntry) {
    const joinedNetwork = await Network.findOne({
      _id: memberEntry.networkId,
      isDraft: false,
    })

    if (joinedNetwork) {
      redirect(`/network/${joinedNetwork._id}`)
    }
  }

  /* ================================
     3️⃣ EMPTY DASHBOARD
  ================================= */
  const safeUser = {
    _id: user._id.toString(),
    name: user.name,
    email: user.email,
  }

  return (
    <SidebarProvider>
      <AppSidebar user={safeUser} networks={[]} />

      <SidebarInset>
        <header className="flex h-16 items-center gap-2 px-4">
          <SidebarTrigger />
          <Separator orientation="vertical" className="h-4" />
          <h1 className="font-medium">Network</h1>
        </header>

        <div className="flex flex-1 items-center justify-center">
          <div className="text-center space-y-4">
            <h2 className="text-lg font-semibold">
              Grow your business with trusted connections
            </h2>
            <p className="text-muted-foreground">
              Create or join a network to get started.
            </p>

            <div className="flex gap-4 justify-center">
              <Button asChild>
                <a href="/network/create">
                  + Build Your Network
                </a>
              </Button>

              <Button variant="outline" asChild>
                <a href="/network/join">
                  + Join Network
                </a>
              </Button>
            </div>
          </div>
        </div>
      </SidebarInset>
    </SidebarProvider>
  )
}
