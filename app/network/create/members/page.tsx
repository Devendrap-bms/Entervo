import { redirect } from "next/navigation"
import { getCurrentUser } from "@/lib/auth"
import { connectDB } from "@/lib/db"

import NetworkMember from "@/models/network-member.model"

import InviteMemberForm from "@/components/network/invite-member-form"
import { AppSidebar } from "@/components/app-sidebar"
import { SidebarProvider, SidebarInset } from "@/components/ui/sidebar"

type PageProps = {
  searchParams: Promise<{
    network?: string
  }>
}

export default async function MembersPage({ searchParams }: PageProps) {
  const params = await searchParams
  const networkId = params.network

  const user = await getCurrentUser()
  if (!user) redirect("/login")
  if (!networkId) redirect("/dashboard")

  await connectDB()

  const members = await NetworkMember.find({
    networkId,
  })
    .sort({ createdAt: -1 })
    .lean()

  const safeUser = {
    _id: user._id.toString(),
    email: user.email,
  }

  return (
    <SidebarProvider>
      <AppSidebar user={safeUser} networks={[]} />

      <SidebarInset className="p-10 space-y-6">
        <h1 className="text-2xl font-semibold">Network Members</h1>

        <InviteMemberForm
          networkId={networkId}
          ownerId={safeUser._id}
          ownerEmail={safeUser.email}
          initialMembers={members.map((m) => ({
            id: m._id.toString(),
            email: m.email,
            role: m.role,
          }))}
        />
      </SidebarInset>
    </SidebarProvider>
  )
}
