import { redirect } from "next/navigation"
import { connectDB } from "@/lib/db"
import { getCurrentUser } from "@/lib/auth"

import Network from "@/models/network.model"
import Testimony from "@/models/testimony.model"

import { AppSidebar } from "@/components/app-sidebar"
import {
  SidebarProvider,
  SidebarInset,
  SidebarTrigger,
} from "@/components/ui/sidebar"
import { Separator } from "@/components/ui/separator"
import AddTestimonyDialog from "@/components/testimonies/add-dialog"

type PageProps = {
  params: Promise<{ networkId: string }>
}

export default async function TestimoniesPage({
  params,
}: PageProps) {
  const { networkId } = await params

  const user = await getCurrentUser()
  if (!user) redirect("/login")

  await connectDB()

  const network = await Network.findById(networkId)
  if (!network) redirect("/dashboard")

  const testimonies = await Testimony.find({
    networkId,
  })
    .sort({ createdAt: -1 })
    .lean()

  const safeUser = {
    _id: user._id.toString(),
    name: user.name,
    email: user.email,
  }

  const isOwner = network.owner.toString() === safeUser._id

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
          <Separator orientation="vertical" className="h-4" />
          <h1 className="font-medium">Testimonies</h1>

          
        </header>

        {/* CONTENT */}
        <div className="p-8">
          <div className="flex items-center mb-8">
            <h2 className="text-3xl font-semibold mb-8">
            Givers Gain
          </h2>

          {isOwner && (
            <div className="ml-auto">
              <AddTestimonyDialog
                networkId={networkId}
                userId={safeUser._id}
              />
            </div>
          )}


          </div>
          

          <div className="grid grid-cols-3 gap-8">
            {testimonies.map((t: any) => (
              <div
                key={t._id.toString()}
                className="rounded-xl border p-6 flex flex-col justify-between"
              >
                <div className="h-40 bg-muted rounded-lg mb-6" />

                <div>
                  <h3 className="font-semibold mb-2">
                    {t.name}
                  </h3>

                  <p className="text-muted-foreground text-sm">
                    {t.message}
                  </p>
                </div>

                <div className="mt-6 text-sm text-muted-foreground">
                  ⭐ 20k · Updated{" "}
                  {new Date(t.createdAt).toLocaleDateString()}
                </div>
              </div>
            ))}
          </div>
        </div>
      </SidebarInset>
    </SidebarProvider>
  )
}
