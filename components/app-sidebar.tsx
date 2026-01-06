"use client"

import {
  SquareTerminal,
  Calendar,
  Users,
  MessageSquare,
  PieChart,
  Building2,
  Frame,
  Map,
  Handshake,
} from "lucide-react"

import { NavMain } from "@/components/nav-main"
import { NavProjects } from "@/components/nav-projects"
import { NavUser } from "@/components/nav-user"
import { TeamSwitcher } from "@/components/team-switcher"

import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarRail,
} from "@/components/ui/sidebar"

type Network = {
  id: string
  name: string
  role: "owner" | "member" | "guest" | "deputy_leader"
}

type User = {
  _id: string
  name?: string
  email: string
}

export function AppSidebar({
  user,
  networks = [],
}: {
  user: User
  networks: Network[]
}) {
  const activeNetworkId = networks[0]?.id

  const navMain = [
    {
      title: "My Network",
      url: "/dashboard",
      icon: SquareTerminal,
    },
    {
      title: "Event Calendar",
      url: activeNetworkId
        ? `/network/${activeNetworkId}/events`
        : "/dashboard",
      icon: Calendar,
    },
     {
      title: "Referandom",
      url: activeNetworkId
        ? `/network/${activeNetworkId}/referandom`
        : "/dashboard",
      icon: Handshake,
    },
    {
  title: "Guests",
  url: activeNetworkId
    ? `/network/${activeNetworkId}/guests`
    : "/dashboard",
  icon: Users,
},
{
  title: "Testimonies",
  url: activeNetworkId
    ? `/network/${activeNetworkId}/testimonies`
    : "/dashboard",
  icon: MessageSquare,
},
{
  title: "Company Profile",
  url: activeNetworkId
    ? `/network/${activeNetworkId}/company-profile`
    : "/dashboard",
  icon: Building2,
},

  ]

  const hasOwnerNetwork = networks.some(
    (n) => n.role === "owner"
  )

  const projects = [
    {
      name: "Build Your Network",
      url: "/network/create",
      icon: Frame,
      disabled: hasOwnerNetwork,
    },
    {
      name: "Get Invited",
      url: "/get-invited",
      icon: Map,
    },
  ]

  return (
    <Sidebar collapsible="icon">
      <SidebarHeader>
        <TeamSwitcher networks={networks} />
      </SidebarHeader>

      <SidebarContent>
        <NavMain items={navMain} />
        <NavProjects projects={projects} />
      </SidebarContent>

      <SidebarFooter>
        <NavUser
          user={{
            name: user.name ?? "User",
            email: user.email,
            avatar: "/avatars/default-user.png",
          }}
        />
      </SidebarFooter>

      <SidebarRail />
    </Sidebar>
  )
}
