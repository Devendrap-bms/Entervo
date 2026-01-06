import { Button } from "@/components/ui/button"
import Image from "next/image"

export default function Hero() {
  return (
    <section className="container mx-auto grid md:grid-cols-2 gap-10 py-20 items-center">
      <div className="space-y-6">
        <h1 className="text-4xl font-bold leading-tight">
          Grow your business through meaningful connections and smart collaboration.
        </h1>
        <p className="text-muted-foreground">
          Join an exclusive network of ambitious professionals committed to mutual growth.
        </p>

        <div className="flex gap-4">
          <Button>Join Now</Button>
          <Button variant="outline">Book a Meeting</Button>
        </div>
      </div>

      <div className="relative h-[320px] w-full rounded-lg overflow-hidden">
        <Image
          src="/hero.jpg"   // place image in public/
          alt="Team meeting"
          fill
          className="object-cover"
        />
      </div>
    </section>
  )
}
