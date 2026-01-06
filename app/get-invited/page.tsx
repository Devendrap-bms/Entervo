import { redirect } from "next/navigation"
import { connectDB } from "@/lib/db"
import { getCurrentUser } from "@/lib/auth"

import Network from "@/models/network.model"

import { AppSidebar } from "@/components/app-sidebar"
import {
  SidebarProvider,
  SidebarInset,
  SidebarTrigger,
} from "@/components/ui/sidebar"
import { Separator } from "@/components/ui/separator"

import GetInvitedClient from "@/components/get-invited/get-invited-client"

export default async function GetInvitedPage() {
  const user = await getCurrentUser()
  if (!user) redirect("/login")

  await connectDB()

  const networks = await Network.find({ isDraft: false }).lean()

  const safeUser = {
    _id: user._id.toString(),
    name: user.name,
    email: user.email,
  }

  return (
    <SidebarProvider>
      {/* ✅ SIDEBAR */}
      <AppSidebar user={safeUser} networks={[]} />

      <SidebarInset>
        {/* ✅ HEADER */}
        <header className="flex h-16 items-center gap-2 px-4">
          <SidebarTrigger />
          <Separator orientation="vertical" className="h-4" />
          <h1 className="font-medium">Get Invited</h1>
        </header>

        {/* ✅ PAGE CONTENT */}
        <GetInvitedClient
          user={{
            _id: safeUser._id,
            email: safeUser.email,
          }}
          networks={networks.map((n) => ({
            id: n._id.toString(),
            name: n.name,
            description: n.description,
            type: n.type,
          }))}
        />
      </SidebarInset>
    </SidebarProvider>
  )
}
