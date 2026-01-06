import { redirect } from "next/navigation"
import { connectDB } from "@/lib/db"
import { getCurrentUser } from "@/lib/auth"

import CompanyProfile from "@/models/company-profile.model"
import Network from "@/models/network.model"

import { AppSidebar } from "@/components/app-sidebar"
import {
  SidebarProvider,
  SidebarInset,
  SidebarTrigger,
} from "@/components/ui/sidebar"
import { Separator } from "@/components/ui/separator"

import EditCompanyProfile from "@/components/company-profile/edit-form"

type PageProps = {
  params: Promise<{ networkId: string }>
}

export default async function CompanyProfilePage({
  params,
}: PageProps) {
  const { networkId } = await params

  const user = await getCurrentUser()
  if (!user) redirect("/login")

  await connectDB()

  const network = await Network.findById(networkId)
  if (!network) redirect("/dashboard")

  const profile = await CompanyProfile.findOne({
    userId: user._id,
    networkId,
  }).lean() // ✅ keep this

  // 🔥 ONLY ADD THIS (FIX)
  const safeProfile = profile
    ? JSON.parse(JSON.stringify(profile))
    : null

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
            role:
              network.owner.toString() === safeUser._id
                ? "owner"
                : "member",
          },
        ]}
      />

      <SidebarInset>
        {/* HEADER */}
        <header className="flex h-16 items-center gap-2 px-4">
          <SidebarTrigger />
          <Separator orientation="vertical" className="h-4" />
          <h1 className="font-medium">Company Profile</h1>
        </header>

        {/* CONTENT */}
        <EditCompanyProfile
          profile={safeProfile}      
          userId={safeUser._id}
          networkId={networkId}
        />
      </SidebarInset>
    </SidebarProvider>
  )
}
