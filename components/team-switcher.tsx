"use client"

import * as React from "react"
import { ChevronsUpDown, Plus, Network } from "lucide-react"

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  useSidebar,
} from "@/components/ui/sidebar"

/* ----------------------------------------
   TYPES
----------------------------------------- */
type NetworkType = {
  id: string
  name: string
  role: "owner" | "member" | "guest" | "deputy_leader"
}

/* ----------------------------------------
   COMPONENT (UI SAME AS SHADCN)
----------------------------------------- */
export function TeamSwitcher({
  networks,
}: {
  networks: NetworkType[]
}) {
  const { isMobile } = useSidebar()

  // Prefer owner network, else first joined
  const defaultNetwork =
    networks.find((n) => n.role === "owner") ??
    networks[0]

  const [activeTeam, setActiveTeam] =
    React.useState<NetworkType | undefined>(
      defaultNetwork
    )

  if (!activeTeam) {
    return null
  }

  return (
    <SidebarMenu>
      <SidebarMenuItem>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <SidebarMenuButton
              size="lg"
              className="data-[state=open]:bg-sidebar-accent data-[state=open]:text-sidebar-accent-foreground"
            >
              {/* ICON (kept generic, UI unchanged) */}
              <div className="bg-sidebar-primary text-sidebar-primary-foreground flex aspect-square size-8 items-center justify-center rounded-lg">
                <Network className="size-4" />
              </div>

              {/* NAME + ROLE */}
              <div className="grid flex-1 text-left text-sm leading-tight">
                <span className="truncate font-medium">
                  {activeTeam.name}
                </span>
                <span className="truncate text-xs capitalize">
                  {activeTeam.role.replace("_", " ")}
                </span>
              </div>

              <ChevronsUpDown className="ml-auto" />
            </SidebarMenuButton>
          </DropdownMenuTrigger>

          <DropdownMenuContent
            className="w-(--radix-dropdown-menu-trigger-width) min-w-56 rounded-lg"
            align="start"
            side={isMobile ? "bottom" : "right"}
            sideOffset={4}
          >
            <DropdownMenuLabel className="text-muted-foreground text-xs">
              Networks
            </DropdownMenuLabel>

            {networks.map((network, index) => (
              <DropdownMenuItem
                key={network.id}
                onClick={() => setActiveTeam(network)}
                className="gap-2 p-2"
              >
                <div className="flex size-6 items-center justify-center rounded-md border">
                  <Network className="size-3.5 shrink-0" />
                </div>
                {network.name}
                <DropdownMenuShortcut>
                  ⌘{index + 1}
                </DropdownMenuShortcut>
              </DropdownMenuItem>
            ))}

            <DropdownMenuSeparator />

            {/* FUTURE: add network */}
            <DropdownMenuItem className="gap-2 p-2">
              <div className="flex size-6 items-center justify-center rounded-md border bg-transparent">
                <Plus className="size-4" />
              </div>
              <div className="text-muted-foreground font-medium">
                Add network
              </div>
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </SidebarMenuItem>
    </SidebarMenu>
  )
}
