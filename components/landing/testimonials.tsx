import { Card, CardContent } from "@/components/ui/card"

const testimonials = [
  { name: "Akshay", text: "This network helped me grow consistently." },
  { name: "Alok", text: "Strong referrals and amazing people." },
  { name: "Deepshekar", text: "Best professional community I've joined." }
]

export default function Testimonials() {
  return (
    <section className="container mx-auto py-16">
      <div className="grid md:grid-cols-3 gap-6">
        {testimonials.map((t, i) => (
          <Card key={i}>
            <CardContent className="p-6">
              <p className="text-sm">{t.text}</p>
              <p className="mt-3 font-semibold text-sm">{t.name}</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  )
}
