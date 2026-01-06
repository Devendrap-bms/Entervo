// components/auth/auth-wrapper.tsx
import { Card } from "@/components/ui/card"

export default function AuthWrapper({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="min-h-screen flex items-center justify-center bg-background">
      <Card className="w-full max-w-md p-8 shadow-sm">
        {children}
      </Card>
    </div>
  )
}
