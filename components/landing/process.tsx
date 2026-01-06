import { Card, CardContent } from "@/components/ui/card"

const steps = [
  {
    title: "Join a Network",
    desc: "Apply to join a local or virtual group of professionals."
  },
  {
    title: "Weekly Meeting",
    desc: "Attend structured weekly meetings to build trust."
  },
  {
    title: "Exchange Referrals",
    desc: "Pass and receive qualified business referrals."
  }
]

export default function Process() {
  return (
    <section className="bg-muted py-16">
      <div className="container mx-auto text-center">
        <h2 className="text-2xl font-bold mb-10">Your Path to Growth</h2>

        <div className="grid md:grid-cols-3 gap-6">
          {steps.map((s, i) => (
            <Card key={i}>
              <CardContent className="p-6 space-y-2">
                <h3 className="font-semibold">{s.title}</h3>
                <p className="text-sm text-muted-foreground">{s.desc}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
