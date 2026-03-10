import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Terms of Service - Green Lane Funding",
  description: "Terms of service and conditions for Green Lane Funding services.",
}

export default function TermsPage() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-background via-muted/20 to-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-24">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6">Terms of Service</h1>
            <p className="text-xl text-muted-foreground">Last updated: January 2025</p>
          </div>

          <div className="prose prose-lg max-w-none space-y-8">
            <section>
              <h2 className="text-2xl font-semibold text-foreground mb-4">1. Agreement to Terms</h2>
              <p className="text-muted-foreground leading-relaxed">
                By accessing and using Green Lane Funding services, you accept and agree to be bound by the terms and
                provision of this agreement.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-foreground mb-4">2. Services</h2>
              <p className="text-muted-foreground leading-relaxed">
                Green Lane Funding provides business financing consultation and connects businesses with funding
                partners. We do not directly provide loans or advances.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-foreground mb-4">3. Eligibility</h2>
              <p className="text-muted-foreground leading-relaxed">
                Services are available to qualified businesses. Funding approval is subject to partner lender criteria
                and is not guaranteed.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-foreground mb-4">4. Privacy</h2>
              <p className="text-muted-foreground leading-relaxed">
                Your privacy is important to us. Please review our Privacy Policy to understand how we collect and use
                your information.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-foreground mb-4">5. Contact</h2>
              <p className="text-muted-foreground leading-relaxed">
                For questions about these terms, please contact us at legal@greenlanefunding.com
              </p>
            </section>
          </div>
        </div>
      </div>
    </main>
  )
}
