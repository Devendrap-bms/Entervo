"use client"

import Link from "next/link"
import { loginAction } from "@/app/actions/auth.actions"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Separator } from "@/components/ui/separator"

export default function LoginForm() {
  return (
    <div className="space-y-6">
      {/* Heading */}
      <div className="text-center space-y-1">
        <h1 className="text-2xl font-semibold">Login</h1>
        <p className="text-sm text-muted-foreground">
          What’s your email address and password?
        </p>
      </div>

      {/* Form */}
      <form action={loginAction} className="space-y-4">
        <Input name="email" placeholder="Email" required />
        <Input name="password" type="password" placeholder="Password" required />

        <Button className="w-full h-11">Login</Button>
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
        Don’t have an Account?{" "}
        <Link href="/signup" className="underline">
          Sign up
        </Link>
      </p>
    </div>
  )
}
