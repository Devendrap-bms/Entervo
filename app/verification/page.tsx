import AuthWrapper from "@/components/auth/auth-wrapper"
import VerificationForm from "@/components/auth/verification-form"

export default async function VerificationPage({
  searchParams,
}: {
  searchParams: Promise<{ email?: string }>
}) {
  const { email } = await searchParams

  if (!email) {
    throw new Error("Email missing in verification page")
  }

  return (
    <AuthWrapper>
      <VerificationForm email={email} />
    </AuthWrapper>
  )
}
