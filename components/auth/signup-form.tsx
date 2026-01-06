import Link from "next/link"
import { signupAction } from "@/app/actions/auth.actions"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Separator } from "@/components/ui/separator"

export default function SignupForm() {
  return (
    <div className="space-y-6">
      {/* Heading */}
      <div className="text-center space-y-1">
        <h1 className="text-2xl font-semibold">Sign Up</h1>
        <p className="text-sm text-muted-foreground">
          Create your account to get started.
        </p>
      </div>

      {/* Form */}
      <form action={signupAction} className="space-y-3">
        <Input name="name" placeholder="Name" required />
        <Input name="companyName" placeholder="Company Name" />
        <Input name="companyType" placeholder="Company Type" />
        <Input name="locality" placeholder="Locality" />
        <Input name="email" placeholder="Email" required />
        <Input name="contact" placeholder="Contact" />
        <Input name="password" type="password" placeholder="Password" required />

        <Button className="w-full h-11 mt-2">Save</Button>
      </form>

      {/* OR */}
      <div className="flex items-center gap-2">
        <Separator className="flex-1" />
        <span className="text-xs text-muted-foreground">OR</span>
        <Separator className="flex-1" />
      </div>

      {/* Google Button (UI only) */}
      <Button variant="outline" className="w-full h-11">
        <span className="mr-2">G</span> Google
      </Button>

      {/* Footer */}
      <p className="text-sm text-center text-muted-foreground">
        Already have an Account?{" "}
        <Link href="/login" className="underline">
          Log in
        </Link>
      </p>
    </div>
  )
}
