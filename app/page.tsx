import Navbar from "@/components/landing/navbar"
import Hero from "@/components/landing/hero"
import Process from "@/components/landing/process"
import Benefits from "@/components/landing/benefits"
import Structure from "@/components/landing/structure"
import Testimonials from "@/components/landing/testimonials"
import Footer from "@/components/landing/footer"

export default function HomePage() {
  return (
    <>
      <Navbar />
      <Hero />
      <Process />
      <Benefits />
      <Structure />
      <Testimonials />
      <Footer />
    </>
  )
}
