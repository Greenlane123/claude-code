import { Contact } from "@/components/contact"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Contact Us - Green Lane Funding",
  description:
    "Get in touch with Green Lane Funding for your business financing needs. Quick response, personalized service.",
}

export default function ContactPage() {
  return (
    <main className="min-h-screen">
      <Contact />
    </main>
  )
}
