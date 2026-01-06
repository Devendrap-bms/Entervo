import { redirect } from "next/navigation"
import { getCurrentUser } from "@/lib/auth"
import { createNetworkDraft } from "@/app/actions/network.actions"

import { AppSidebar } from "@/components/app-sidebar"
import {
  SidebarProvider,
  SidebarInset,
  SidebarTrigger,
} from "@/components/ui/sidebar"
import { Separator } from "@/components/ui/separator"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from "@/components/ui/select"

export default async function BuildNetworkPage() {
  const user = await getCurrentUser()
  if (!user) redirect("/login")

  const safeUser = {
    _id: user._id.toString(),
    email: user.email,
  }

  async function action(formData: FormData) {
    "use server"

    const id = await createNetworkDraft({
      ownerId: safeUser._id,
      name: formData.get("name") as string,
      type: formData.get("type") as any,
      maxMembers: Number(formData.get("maxMembers")),
      description: formData.get("description") as string,
    })

    redirect(`/network/create/members?network=${id}`)
  }

  return (
    <SidebarProvider>
      <AppSidebar user={safeUser} networks={[]} />

      <SidebarInset>
        <header className="flex h-16 items-center gap-2 px-4">
          <SidebarTrigger />
          <Separator orientation="vertical" className="h-4" />
          <h1 className="font-medium">Build Network</h1>
        </header>

        <form action={action} className="flex gap-16 px-12 py-10">
          {/* STEPPER */}
          <div className="w-64">
            <div className="flex gap-4">
              <div className="flex flex-col items-center">
                <div className="h-8 w-8 rounded-full bg-black text-white flex items-center justify-center">
                  01
                </div>
                <div className="h-10 w-px bg-border" />
                <div className="h-8 w-8 rounded-full bg-muted flex items-center justify-center">
                  02
                </div>
              </div>
              <div>
                <p className="font-medium">Network Details</p>
                <p className="text-sm text-muted-foreground">
                  Enter network details
                </p>
              </div>
            </div>
          </div>

          {/* FORM */}
          <div className="flex-1 max-w-2xl space-y-6">
            <Input name="name" placeholder="Network Name" required />

            <Select name="type" required>
              <SelectTrigger>
                <SelectValue placeholder="Select type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="hybrid">Hybrid</SelectItem>
                <SelectItem value="online">Online</SelectItem>
                <SelectItem value="offline">Offline</SelectItem>
              </SelectContent>
            </Select>

            <Input
              name="maxMembers"
              type="number"
              placeholder="Length"
              required
            />

            <Textarea
              name="description"
              placeholder="Description"
            />

            <div className="flex justify-end">
              <Button type="submit">Next</Button>
            </div>
          </div>
        </form>
      </SidebarInset>
    </SidebarProvider>
  )
}
