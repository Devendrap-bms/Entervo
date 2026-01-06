"use client"

import { useState } from "react"
import { saveCompanyProfile } from "@/app/actions/company-profile.actions"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Card } from "@/components/ui/card"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"

export default function EditCompanyProfile({
  profile,
  userId,
  networkId,
}: {
  profile: any
  userId: string
  networkId: string
}) {
  const [isEditing, setIsEditing] = useState(!profile)

  const [form, setForm] = useState({
    name: profile?.name || "",
    about: profile?.about || "",
    services: profile?.services || [],
    industries: profile?.industries || [],
    location: profile?.location || "",
    budget: profile?.budget || "",
    experience: profile?.experience || "",
    timeRequired: profile?.timeRequired || "",
  })

  async function save() {
    await saveCompanyProfile({
      ...form,
      userId,
      networkId,
    })
    setIsEditing(false)
  }

  /* ================= VIEW MODE ================= */
  if (!isEditing) {
    return (
      <div className="p-10 space-y-8">
        {/* HEADER */}
        <div className="flex justify-between items-center">
          <h1 className="text-2xl font-semibold">
            Company Profile
          </h1>
          <Button onClick={() => setIsEditing(true)}>
            Edit Profile
          </Button>
        </div>

        {/* PROFILE CARD */}
        <Card className="p-6 flex gap-4 items-start">
          <Avatar className="h-14 w-14">
            <AvatarFallback>
              {form.name?.[0] || "U"}
            </AvatarFallback>
          </Avatar>

          <div className="space-y-2">
            <h2 className="text-lg font-semibold">
              {form.name || "Your Name"}
            </h2>
            <p className="text-muted-foreground">
              {form.about || "No description provided"}
            </p>

            <div className="text-sm text-muted-foreground flex gap-4">
              <span>{form.location || "Location"}</span>
              <span>•</span>
              <span>Type of Business</span>
            </div>
          </div>
        </Card>

        {/* STATS */}
        <div className="grid grid-cols-4 gap-4">
          <Card className="p-4">
            <p className="text-sm text-muted-foreground">
              Turnover
            </p>
            <p className="text-xl font-semibold">$0</p>
          </Card>

          <Card className="p-4">
            <p className="text-sm text-muted-foreground">
              Total Testimonies
            </p>
            <p className="text-xl font-semibold">0</p>
          </Card>

          <Card className="p-4">
            <p className="text-sm text-muted-foreground">
              Total Referral
            </p>
            <p className="text-xl font-semibold">0</p>
          </Card>

          <Card className="p-4">
            <p className="text-sm text-muted-foreground">
              Field of experience
            </p>
            <p className="text-xl font-semibold">
              {form.experience || "-"}
            </p>
          </Card>
        </div>

        {/* SERVICES & IDEAL REFERRAL */}
        <div className="grid grid-cols-2 gap-6">
          <Card className="p-6 space-y-4">
            <h2 className="font-semibold">
              Service and Offering
            </h2>

            {form.services.length === 0 ? (
              <p className="text-muted-foreground">
                No services added
              </p>
            ) : (
              form.services.map((s: string, i: number) => (
                <div
                  key={i}
                  className="border rounded-lg p-4"
                >
                  {s}
                </div>
              ))
            )}
          </Card>

          <Card className="p-6 space-y-4">
            <h2 className="font-semibold">
              Ideal Referral Type
            </h2>

            {form.industries.length === 0 ? (
              <p className="text-muted-foreground">
                No industries added
              </p>
            ) : (
              form.industries.map((i: string, idx: number) => (
                <div
                  key={idx}
                  className="border rounded-lg p-4"
                >
                  {i}
                </div>
              ))
            )}
          </Card>
        </div>
      </div>
    )
  }

  /* ================= EDIT MODE ================= */
  return (
    <div className="p-10 space-y-6 max-w-4xl">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-semibold">
          Edit Company Profile
        </h1>

        <div className="flex gap-3">
          <Button
            variant="outline"
            onClick={() => setIsEditing(false)}
          >
            Cancel
          </Button>
          <Button onClick={save}>Save</Button>
        </div>
      </div>

      <Input
        placeholder="Your Name"
        value={form.name}
        onChange={(e) =>
          setForm({ ...form, name: e.target.value })
        }
      />

      <Textarea
        placeholder="About your business"
        value={form.about}
        onChange={(e) =>
          setForm({ ...form, about: e.target.value })
        }
      />

      <Input
        placeholder="Experience (e.g. 9 years)"
        value={form.experience}
        onChange={(e) =>
          setForm({ ...form, experience: e.target.value })
        }
      />

      <Input
        placeholder="Budget"
        value={form.budget}
        onChange={(e) =>
          setForm({ ...form, budget: e.target.value })
        }
      />

      <Input
        placeholder="Location"
        value={form.location}
        onChange={(e) =>
          setForm({ ...form, location: e.target.value })
        }
      />

      <Input
        placeholder="Time Required"
        value={form.timeRequired}
        onChange={(e) =>
          setForm({
            ...form,
            timeRequired: e.target.value,
          })
        }
      />

      <Textarea
        placeholder="Services (one per line)"
        value={form.services.join("\n")}
        onChange={(e) =>
          setForm({
            ...form,
            services: e.target.value
              .split("\n")
              .filter(Boolean),
          })
        }
      />

      <Textarea
        placeholder="Industries (one per line)"
        value={form.industries.join("\n")}
        onChange={(e) =>
          setForm({
            ...form,
            industries: e.target.value
              .split("\n")
              .filter(Boolean),
          })
        }
      />
    </div>
  )
}
