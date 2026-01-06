"use client"

import { useState, useTransition } from "react"
import { createTestimony } from "@/app/actions/testimony.actions"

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

export default function AddTestimonyDialog({
  networkId,
  userId,
}: {
  networkId: string
  userId: string
}) {
  const [open, setOpen] = useState(false)
  const [pending, startTransition] = useTransition()

  const [name, setName] = useState("")
  const [message, setMessage] = useState("")

  function submit() {
    if (!name || !message) return

    startTransition(async () => {
      await createTestimony({
        networkId,
        userId,
        name,
        message,
      })

      setName("")
      setMessage("")
      setOpen(false)
      location.reload() // simplest + safe
    })
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button>Add Testimony</Button>
      </DialogTrigger>

      <DialogContent className="max-w-lg">
        <DialogHeader>
          <DialogTitle>Add Testimony</DialogTitle>
        </DialogHeader>

        <div className="space-y-4">
          <Input
            placeholder="Person Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />

          <Textarea
            placeholder="Write testimony"
            rows={5}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
          />

          <div className="flex justify-end">
            <Button onClick={submit} disabled={pending}>
              Submit
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}
