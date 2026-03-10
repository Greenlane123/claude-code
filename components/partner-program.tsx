"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Handshake, DollarSign, Zap, Award, HeadphonesIcon, CheckCircle } from "lucide-react"

const benefits = [
  {
    icon: DollarSign,
    title: "High-Yield Commissions",
    description:
      "Earn industry-leading commissions up to 6% on every successful funding. Higher volume = higher rates.",
  },
  {
    icon: Zap,
    title: "Lightning-Fast Approvals",
    description: "Get your clients funded in 24 hours with our streamlined underwriting process. Speed = more deals.",
  },
  {
    icon: Award,
    title: "Premium Support & Training",
    description: "Access exclusive training materials, marketing assets, and dedicated account management.",
  },
  {
    icon: HeadphonesIcon,
    title: "24/7 Partner Support",
    description: "Direct access to our underwriting team and real-time deal tracking through our partner portal.",
  },
]

export function PartnerProgram() {
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleFormSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setIsSubmitting(true)

    try {
      const formData = new FormData(e.currentTarget)

      const response = await fetch("/api/partner-application", {
        method: "POST",
        body: formData,
      })

      const result = await response.json()

      if (result.success) {
        setIsSubmitted(true)
      } else {
        throw new Error(result.message || "Failed to submit application")
      }
    } catch (error) {
      console.error("[v0] Partner application error:", error)
      alert("There was an error submitting your application. Please try again.")
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <section id="partners" className="py-24 lg:py-32 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-muted/50 via-background to-muted/30" />
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808008_1px,transparent_1px),linear-gradient(to_bottom,#80808008_1px,transparent_1px)] bg-[size:32px_32px]" />
      <div className="absolute top-0 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="text-center mb-20 animate-fade-in-up">
          <div className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-primary/20 to-primary/10 text-primary text-sm font-medium mb-8 backdrop-blur-sm border border-primary/20">
            <Handshake className="h-4 w-4" />
            Elite Partner Program
          </div>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-balance mb-8 leading-tight">
            Unlock Your
            <span className="text-primary block bg-gradient-to-r from-primary to-primary/70 bg-clip-text text-transparent">
              Earning Potential
            </span>
          </h2>
          <p className="text-xl text-muted-foreground text-balance max-w-4xl mx-auto leading-relaxed">
            Join the top 1% of brokers and ISOs earning premium commissions with Green Lane Funding. Fast approvals,
            high conversion rates, and unmatched support - everything you need to scale your business.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-start">
          <div className="animate-fade-in-up" style={{ animationDelay: "200ms" }}>
            <h3 className="text-3xl font-bold mb-4">Why Top Brokers Choose Us</h3>
            <p className="text-muted-foreground mb-12 text-lg">
              Join hundreds of successful partners already earning with Green Lane Funding
            </p>
            <div className="space-y-6">
              {benefits.map((benefit, index) => (
                <div
                  key={index}
                  className="group animate-fade-in-up"
                  style={{ animationDelay: `${400 + index * 100}ms` }}
                >
                  <div className="relative">
                    <div className="absolute inset-0 bg-gradient-to-r from-primary/5 to-transparent rounded-2xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                    <Card className="relative hover:shadow-xl transition-all duration-300 bg-background/80 backdrop-blur-sm border-0 shadow-lg group-hover:-translate-y-1">
                      <CardContent className="p-8">
                        <div className="flex items-start gap-6">
                          <div className="w-14 h-14 bg-gradient-to-br from-primary/20 to-primary/10 rounded-2xl flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-300">
                            <benefit.icon className="h-6 w-6 text-primary" />
                          </div>
                          <div>
                            <h4 className="text-xl font-semibold mb-3 group-hover:text-primary transition-colors duration-300">
                              {benefit.title}
                            </h4>
                            <p className="text-muted-foreground leading-relaxed text-lg">{benefit.description}</p>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="animate-fade-in-up" style={{ animationDelay: "300ms" }}>
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-primary/5 rounded-3xl blur-2xl" />
              <Card className="relative sticky top-8 bg-background/90 backdrop-blur-xl border-0 shadow-2xl">
                <CardHeader className="pb-8">
                  <CardTitle className="text-3xl font-bold">
                    {isSubmitted ? "Thank You!" : "Start Earning Today"}
                  </CardTitle>
                  <CardDescription className="text-lg text-muted-foreground">
                    {isSubmitted
                      ? "Your partner application has been submitted successfully. We'll review it within 24 hours."
                      : "Complete your application in 2 minutes. Our team reviews all applications within 24 hours."}
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  {isSubmitted ? (
                    <div className="text-center space-y-6">
                      <div className="w-16 h-16 bg-gradient-to-br from-primary/20 to-primary/10 rounded-full flex items-center justify-center mx-auto">
                        <CheckCircle className="h-8 w-8 text-primary" />
                      </div>
                      <div className="space-y-3">
                        <h3 className="text-lg font-semibold">Application Received</h3>
                        <p className="text-muted-foreground">
                          Our partner team will review your application and contact you within 24 hours with next steps.
                        </p>
                      </div>
                      <Button onClick={() => setIsSubmitted(false)} variant="outline" className="w-full">
                        Submit Another Application
                      </Button>
                    </div>
                  ) : (
                    <form onSubmit={handleFormSubmit} className="space-y-6">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <Label htmlFor="firstName" className="text-sm font-medium">
                            First Name
                          </Label>
                          <Input
                            id="firstName"
                            name="firstName"
                            placeholder="Enter your first name"
                            className="h-12"
                            required
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="lastName" className="text-sm font-medium">
                            Last Name
                          </Label>
                          <Input
                            id="lastName"
                            name="lastName"
                            placeholder="Enter your last name"
                            className="h-12"
                            required
                          />
                        </div>
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="email" className="text-sm font-medium">
                          Email Address
                        </Label>
                        <Input
                          id="email"
                          name="email"
                          type="email"
                          placeholder="Enter your email address"
                          className="h-12"
                          required
                        />
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="company" className="text-sm font-medium">
                          Company Name
                        </Label>
                        <Input
                          id="company"
                          name="company"
                          placeholder="Enter your company name"
                          className="h-12"
                          required
                        />
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="phone" className="text-sm font-medium">
                          Phone Number
                        </Label>
                        <Input
                          id="phone"
                          name="phone"
                          type="tel"
                          placeholder="Enter your phone number"
                          className="h-12"
                          required
                        />
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="experience" className="text-sm font-medium">
                          Experience & Background
                        </Label>
                        <Textarea
                          id="experience"
                          name="experience"
                          placeholder="Tell us about your experience in the funding industry..."
                          className="min-h-[120px] resize-none"
                          required
                        />
                      </div>

                      <Button
                        type="submit"
                        disabled={isSubmitting}
                        className="w-full h-14 text-lg font-semibold bg-gradient-to-r from-primary to-primary/80 hover:from-primary/90 hover:to-primary/70 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
                      >
                        {isSubmitting ? "Submitting..." : "Join Elite Partners Program"}
                      </Button>

                      <p className="text-xs text-muted-foreground text-center leading-relaxed">
                        By submitting, you agree to our partner terms and conditions
                      </p>
                    </form>
                  )}
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
