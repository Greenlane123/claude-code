"use client"

import { useEffect } from "react"
import { Button } from "@/components/ui/button"
import { AlertTriangle, RefreshCw, Home } from "lucide-react"
import Link from "next/link"

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  useEffect(() => {
    // Log the error to monitoring service
    console.error("[Application Error]:", error)
  }, [error])

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-muted/20 flex items-center justify-center px-4">
      <div className="max-w-2xl mx-auto text-center">
        <div className="mb-8">
          <div className="w-32 h-32 bg-gradient-to-br from-destructive/20 to-destructive/10 rounded-full flex items-center justify-center mx-auto mb-8">
            <AlertTriangle className="h-16 w-16 text-destructive" />
          </div>
          <h1 className="text-4xl font-bold text-foreground mb-4">Something went wrong</h1>
          <p className="text-lg text-muted-foreground mb-8 max-w-md mx-auto">
            We encountered an unexpected error. Our team has been notified and is working to fix this issue.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
          <Button size="lg" className="px-8 py-3 rounded-full group" onClick={reset}>
            <RefreshCw className="mr-2 h-5 w-5 group-hover:rotate-180 transition-transform duration-500" />
            Try Again
          </Button>
          <Link href="/">
            <Button variant="outline" size="lg" className="px-8 py-3 rounded-full group bg-transparent">
              <Home className="mr-2 h-5 w-5 group-hover:scale-110 transition-transform duration-300" />
              Go Home
            </Button>
          </Link>
        </div>
      </div>
    </div>
  )
}
