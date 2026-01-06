"use client"

import { useState } from "react"
import { createEventAction } from "@/app/actions/event.actions"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"

export function AddEventDialog({
  networkId,
  userId,
}: {
  networkId: string
  userId: string
}) {
  const [open, setOpen] = useState(false)

  async function action(formData: FormData) {
    await createEventAction({
      networkId,
      userId,
      title: formData.get("title") as string,
      description: formData.get("description") as string,
      eventDate: formData.get("date") as string,
    })

    setOpen(false)
    window.location.reload()
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button>+ Add Event</Button>
      </DialogTrigger>

      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle>Create Event</DialogTitle>
        </DialogHeader>

        <form action={action} className="space-y-4">
          <Input name="title" placeholder="Event title" required />
          <Input type="date" name="date" required />
          <Textarea
            name="description"
            placeholder="Event description"
          />
          <Button className="w-full">Create</Button>
        </form>
      </DialogContent>
    </Dialog>
  )
}
