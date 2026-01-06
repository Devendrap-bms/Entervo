"use client"

import { useState } from "react"
import { Dialog, DialogContent, DialogTrigger } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"

export default function GiveReferDialog() {
  const [msg, setMsg] = useState("")

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button>Give Refer</Button>
      </DialogTrigger>

      <DialogContent>
        <Textarea
          placeholder="Referral message"
          value={msg}
          onChange={(e) => setMsg(e.target.value)}
        />
        <Button className="mt-4">Submit</Button>
      </DialogContent>
    </Dialog>
  )
}
