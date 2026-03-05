import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ArrowLeft, Home, Search } from "lucide-react"

export default function NotFound() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-muted/20 flex items-center justify-center px-4">
      <div className="max-w-2xl mx-auto text-center">
        <div className="mb-8">
          <div className="w-32 h-32 bg-gradient-to-br from-primary/20 to-primary/10 rounded-full flex items-center justify-center mx-auto mb-8">
            <Search className="h-16 w-16 text-primary" />
          </div>
          <h1 className="text-6xl font-bold text-foreground mb-4">404</h1>
          <h2 className="text-2xl font-semibold text-foreground mb-4">Page Not Found</h2>
          <p className="text-lg text-muted-foreground mb-8 max-w-md mx-auto">
            The page you're looking for doesn't exist or has been moved. Let's get you back on track.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link href="/">
            <Button size="lg" className="px-8 py-3 rounded-full group">
              <Home className="mr-2 h-5 w-5 group-hover:scale-110 transition-transform duration-300" />
              Go Home
            </Button>
          </Link>
          <Link href="/">
            <Button variant="outline" size="lg" className="px-8 py-3 rounded-full group bg-transparent">
              <ArrowLeft className="mr-2 h-5 w-5 group-hover:-translate-x-1 transition-transform duration-300" />
              Go Back
            </Button>
          </Link>
        </div>

        <div className="mt-12 p-6 glass-card rounded-2xl">
          <h3 className="text-lg font-semibold mb-4">Popular Pages</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <Link href="/services" className="text-primary hover:text-primary/80 transition-colors">
              Our Services
            </Link>
            <Link href="/calculate-offer" className="text-primary hover:text-primary/80 transition-colors">
              Calculate Offer
            </Link>
            <Link href="/partners" className="text-primary hover:text-primary/80 transition-colors">
              Partner Program
            </Link>
            <Link href="/contact" className="text-primary hover:text-primary/80 transition-colors">
              Contact Us
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
