"use client"

import {
  Dialog,
  DialogContent,
  DialogTrigger,
} from "@/components/ui/dialog"

export default function TestimonyDialog({
  user,
}: {
  user: any
}) {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <div className="rounded-xl border p-6 cursor-pointer hover:bg-muted transition">
          <div className="text-center">
            <div className="h-24 w-24 mx-auto rounded-full bg-muted" />
            <h3 className="mt-4 font-medium">
              {user.name}
            </h3>
          </div>
        </div>
      </DialogTrigger>

      <DialogContent className="max-w-4xl">
        <h2 className="text-xl font-semibold mb-4">
          {user.name}
        </h2>

        <p className="text-muted-foreground">
          {user.about || "No profile details yet"}
        </p>
      </DialogContent>
    </Dialog>
  )
}
