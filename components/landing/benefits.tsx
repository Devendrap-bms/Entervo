import { Card, CardContent } from "@/components/ui/card"

const benefits = [
  "Exponential Referral Growth",
  "Professional Community",
  "Increased Business Visibility"
]

export default function Benefits() {
  return (
    <section className="container mx-auto py-16">
      <h2 className="text-center text-2xl font-bold mb-10">
        Unlock Exclusive Member Benefits
      </h2>

      <div className="grid md:grid-cols-3 gap-6">
        {benefits.map((b, i) => (
          <Card key={i}>
            <CardContent className="p-6">
              <h3 className="font-semibold">{b}</h3>
              <p className="text-sm text-muted-foreground mt-2">
                High quality referrals and professional growth opportunities.
              </p>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  )
}
