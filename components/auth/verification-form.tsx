"use client"

import { verifyOtpAction } from "@/app/actions/auth.actions"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

export default function VerificationForm({ email }: { email: string }) {
  return (
    <form
      action={async (formData) => {
        await verifyOtpAction(email, formData.get("otp") as string)
      }}
      className="space-y-6"
    >
      {/* Heading */}
      <div className="text-center space-y-1">
        <h1 className="text-2xl font-semibold">Verification</h1>
        <p className="text-sm text-muted-foreground">
          Verify your email by 6 digit code sent to your email
        </p>
      </div>

      {/* OTP Input */}
      <Input
        name="otp"
        placeholder="Enter 6 digit code"
        className="text-center tracking-widest"
        required
      />

      <Button className="w-full h-11">Submit</Button>

      <p className="text-xs text-center text-muted-foreground">
        You missed the code? Resend (in 15s)
      </p>
    </form>
  )
}
