import { connectDB } from "@/lib/db"
import { getCurrentUser } from "@/lib/auth"
import { redirect } from "next/navigation"
import Network from "@/models/network.model"

import { AppSidebar } from "@/components/app-sidebar"
import { SidebarProvider, SidebarInset, SidebarTrigger } from "@/components/ui/sidebar"
import { Separator } from "@/components/ui/separator"

import ReferralGrid from "@/components/referandom/referral-grid"

type Props = {
  params: Promise<{ networkId: string }>
}

export default async function ReferandomPage({ params }: Props) {
  const { networkId } = await params
  const user = await getCurrentUser()
  if (!user) redirect("/login")

  await connectDB()
  const network = await Network.findById(networkId)
  if (!network) redirect("/dashboard")

  const safeUser = {
    _id: user._id.toString(),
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
            role:
              network.owner.toString() === safeUser._id
                ? "owner"
                : "member",
          },
        ]}
      />

      <SidebarInset>
        <header className="flex h-16 items-center gap-2 px-4">
          <SidebarTrigger />
          <Separator orientation="vertical" className="h-4" />
          <h1 className="font-medium">Referandom</h1>
        </header>

        <ReferralGrid
          networkId={networkId}
          currentUserId={safeUser._id}
          isOwner={network.owner.toString() === safeUser._id}
        />
      </SidebarInset>
    </SidebarProvider>
  )
}
