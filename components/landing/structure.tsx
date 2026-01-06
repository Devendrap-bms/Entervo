import { Card, CardContent } from "@/components/ui/card"
import Image from "next/image"

export default function Structure() {
  return (
    <section className="bg-muted py-16">
      <div className="container mx-auto grid md:grid-cols-2 gap-10 items-center">
        <Image
          src="/meeting.jpg"
          alt="Meeting"
          width={500}
          height={300}
          className="rounded-lg"
        />

        <Card>
          <CardContent className="p-6 space-y-2">
            <h3 className="font-semibold">Weekly Meetings</h3>
            <p className="text-sm text-muted-foreground">
              Structured weekly professional meetings focused on accountability and referrals.
            </p>
          </CardContent>
        </Card>
      </div>
    </section>
  )
}
