import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ThemeToggle } from "@/components/theme-toggle"

export default function Navbar() {
  return (
    <header className="border-b">
      <div className="container mx-auto flex h-16 items-center justify-between">
        
        <div className="text-xl font-bold">Entervo</div>

        <nav className="hidden md:flex items-center gap-6 text-sm">
          <Link href="#">How it Works</Link>
          <Link href="#">Benefits</Link>
          <Link href="#">Meeting</Link>
          <Link href="#">Success Stories</Link>
        </nav>

        <div className="flex items-center gap-3">
          <ThemeToggle />

          <Link href="/login">
            <Button variant="outline">Log in</Button>
          </Link>

          <Link href="/signup">
            <Button>Join Now</Button>
          </Link>
        </div>

      </div>
    </header>
  )
}
