import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import Link from "next/link"

export default function SignupSuccessPage() {
  return (
    <div className="flex min-h-svh w-full items-center justify-center p-6 md:p-10">
      <div className="w-full max-w-sm">
        <div className="flex flex-col gap-6">
          <Card>
            <CardHeader>
              <CardTitle className="text-2xl">Welcome to Green Lane Funding!</CardTitle>
              <CardDescription>Check your email to get started</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-sm text-muted-foreground">
                We've sent you a confirmation email. Please check your inbox and click the verification link to activate
                your partner account.
              </p>
              <p className="text-sm text-muted-foreground">
                Once verified, you'll have access to your partner portal where you can submit applications, track deals,
                and manage your partnership.
              </p>
              <div className="pt-4">
                <Button asChild className="w-full">
                  <Link href="/auth/login">Return to Login</Link>
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
