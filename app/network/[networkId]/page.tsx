import { redirect } from "next/navigation"
import Link from "next/link"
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
import { Avatar, AvatarFallback } from "@/components/ui/avatar"

type PageProps = {
  params: Promise<{ networkId: string }>
}

export default async function NetworkOverview({
  params,
}: PageProps) {
  const { networkId } = await params

  const user = await getCurrentUser()
  if (!user) redirect("/login")

  await connectDB()

  const network = await Network.findById(networkId)
  if (!network || network.isDraft) redirect("/dashboard")

  const isOwner =
    network.owner.toString() === user._id.toString()

  const member = await NetworkMember.findOne({
    networkId: network._id,
    email: user.email,
  })

  if (!isOwner && !member) redirect("/dashboard")

  /* ===== DATA ===== */
  const members = await NetworkMember.find({
    networkId: network._id,
  })

  const totalMembers = members.length
  const pendingInvites = members.filter(
    (m) => !m.userId
  ).length

  const safeUser = {
    _id: user._id.toString(),
    name: user.name,
    email: user.email,
  }

  const networks = [
    {
      id: network._id.toString(),
      name: network.name,
      role: isOwner ? "owner" : member!.role,
    },
  ]

  return (
    <SidebarProvider>
      <AppSidebar user={safeUser} networks={networks} />

      <SidebarInset>
        {/* HEADER */}
        <header className="flex h-16 items-center justify-between px-6">
          <div className="flex items-center gap-2">
            <SidebarTrigger />
            <Separator orientation="vertical" className="h-4" />
            <h1 className="font-medium">{network.name}</h1>
          </div>

          <div className="flex gap-2">
            <Button variant="outline">Invite</Button>
            <Button>Add+</Button>
          </div>
        </header>

        {/* TABS */}
        <div className="px-6 pt-4">
          <div className="flex gap-2">
            <Tab active label="Overview" />
            <Link href={`/network/${networkId}/analytics`}>
              <Tab label="Analytics" />
            </Link>
            <Link href={`/network/${networkId}/reports`}>
              <Tab label="Reports" />
            </Link>
          </div>
        </div>

        {/* CONTENT */}
        <div className="p-6 grid grid-cols-12 gap-6">
          {/* LEFT */}
          <div className="col-span-8 space-y-6">
            {/* STATS */}
            <div className="grid grid-cols-4 gap-4">
              <Stat label="Network Type" value={network.type} />
              <Stat label="Total Members" value={totalMembers} />
              <Stat label="Pending Invites" value={pendingInvites} />
              <Stat label="Max Members" value={network.maxMembers} />
            </div>

            {/* GRAPH PLACEHOLDER */}
            <div className="h-56 border rounded-lg bg-muted/30" />

            {/* POSTS */}
            <div className="grid grid-cols-3 gap-4">
              <PostCard name="Dilip" />
              <PostCard name="Devendra" />
              <PostCard name="Deepkala" />
            </div>
          </div>

          {/* RIGHT */}
          <div className="col-span-4 space-y-4">
            <div className="border rounded-lg p-4">
              <h3 className="font-semibold mb-3">
                Network Members
              </h3>

              <div className="space-y-3">
                {members.map((m) => (
                  <div
                    key={m._id.toString()}
                    className="flex items-center justify-between"
                  >
                    <div className="flex items-center gap-2">
                      <Avatar className="h-8 w-8">
                        <AvatarFallback>
                          {m.email[0].toUpperCase()}
                        </AvatarFallback>
                      </Avatar>
                      <span className="text-sm">
                        {m.email}
                      </span>
                    </div>

                    <span className="text-xs capitalize border rounded px-2 py-1">
                      {m.role}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </SidebarInset>
    </SidebarProvider>
  )
}

/* ===== SMALL UI PARTS ===== */

function Tab({
  label,
  active = false,
}: {
  label: string
  active?: boolean
}) {
  return (
    <div
      className={`px-4 py-1.5 rounded-md text-sm ${
        active
          ? "bg-muted font-medium"
          : "text-muted-foreground"
      }`}
    >
      {label}
    </div>
  )
}

function Stat({
  label,
  value,
}: {
  label: string
  value: string | number
}) {
  return (
    <div className="border rounded-lg p-4">
      <p className="text-sm text-muted-foreground">
        {label}
      </p>
      <p className="text-xl font-semibold capitalize">
        {value}
      </p>
    </div>
  )
}

function PostCard({ name }: { name: string }) {
  return (
    <div className="border rounded-lg p-4">
      <p className="font-medium">{name}</p>
      <p className="text-sm text-muted-foreground mt-2">
        This space is for network members to share updates.
      </p>
    </div>
  )
}
