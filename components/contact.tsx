"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { SecureForm } from "@/components/secure-form"
import { Phone, Mail, MapPin, Clock, ArrowRight, CheckCircle } from "lucide-react"

const contactInfo = [
  {
    icon: Phone,
    title: "Phone",
    details: "(307) 228-0406",
    description: "Mon-Fri 9AM-6PM EST",
  },
  {
    icon: Mail,
    title: "Email",
    details: "apply@greenlanefunding.com",
    description: "We respond within 24 hours",
  },
  {
    icon: MapPin,
    title: "Office",
    details: "Atlanta, GA",
    description: "Serving businesses nationwide",
  },
  {
    icon: Clock,
    title: "Response Time",
    details: "24 Hours",
    description: "Average response time",
  },
]

const benefits = [
  "No upfront fees or hidden costs",
  "Quick approval process",
  "Flexible repayment terms",
  "Dedicated account manager",
]

export function Contact() {
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleFormSubmit = async (formData: FormData, csrfToken: string) => {
    setIsSubmitting(true)

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        body: formData,
      })

      const result = await response.json()

      if (result.success) {
        setIsSubmitted(true)
      } else {
        throw new Error(result.message || "Failed to submit form")
      }
    } catch (error) {
      console.error("[v0] Form submission error:", error)
      throw error
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <section id="contact" className="py-32 lg:py-40 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-background via-background/80 to-muted/10" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(124,200,70,0.03)_0%,transparent_50%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_80%,rgba(74,144,226,0.02)_0%,transparent_50%)]" />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="text-center mb-20">
          <div className="inline-flex items-center gap-3 glass-card text-primary px-6 py-3 rounded-full text-sm font-medium mb-8 animate-fade-in-scale">
            <CheckCircle className="h-4 w-4" />
            Ready to Fund Your Growth
          </div>
          <h2 className="text-display text-balance mb-10 animate-fade-in-up">
            <span className="text-foreground/90">Get Your Funding Quote</span>
            <span className="block gradient-text font-light">in Minutes</span>
          </h2>
          <p className="text-body-large text-muted-foreground text-balance max-w-4xl mx-auto leading-relaxed animate-fade-in-up [animation-delay:200ms]">
            Contact us today to discuss your business funding needs. Our team of experts is ready to help you find the
            right working capital solution.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-20">
          {contactInfo.map((info, index) => (
            <Card
              key={index}
              className="group relative overflow-hidden border-0 glass-card hover-lift-card animate-fade-in-up"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="absolute inset-0 bg-gradient-to-br from-primary/3 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <CardContent className="p-8 text-center relative">
                <div className="w-16 h-16 bg-gradient-to-br from-primary/20 to-primary/10 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300">
                  <info.icon className="h-7 w-7 text-primary" />
                </div>
                <h3 className="text-lg font-semibold mb-3 group-hover:text-primary transition-colors duration-300">
                  {info.title}
                </h3>
                <p className="text-foreground font-medium mb-2">{info.details}</p>
                <p className="text-sm text-muted-foreground">{info.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          <div className="space-y-10 animate-slide-in-left">
            <div>
              <h3 className="text-headline mb-8">Why Choose Green Lane Funding?</h3>
              <div className="space-y-6">
                {benefits.map((benefit, index) => (
                  <div
                    key={index}
                    className="flex items-center gap-4 group hover-lift-subtle p-4 rounded-xl hover:bg-primary/2 transition-all duration-300"
                  >
                    <div className="w-8 h-8 bg-gradient-to-br from-primary to-primary/80 rounded-full flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-300">
                      <CheckCircle className="h-5 w-5 text-white" />
                    </div>
                    <p className="text-base text-muted-foreground group-hover:text-foreground transition-colors duration-300">
                      {benefit}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <Card className="border-0 glass-card p-8 hover-lift-subtle">
              <div className="flex items-start gap-6">
                <div className="w-14 h-14 bg-gradient-to-br from-primary/15 to-primary/5 rounded-2xl flex items-center justify-center flex-shrink-0">
                  <Clock className="h-7 w-7 text-primary" />
                </div>
                <div>
                  <h4 className="text-lg font-semibold mb-3">Fast Track Process</h4>
                  <p className="text-base text-muted-foreground leading-relaxed">
                    Get pre-approved in as little as 24 hours. Our streamlined process means you can focus on growing
                    your business while we handle the paperwork.
                  </p>
                </div>
              </div>
            </Card>
          </div>

          <Card className="border-0 glass-card shadow-2xl animate-slide-in-right">
            <CardHeader className="text-center pb-8">
              <CardTitle className="text-2xl font-semibold">
                {isSubmitted ? "Thank You!" : "Get Your Funding Quote"}
              </CardTitle>
              <CardDescription className="text-base text-muted-foreground">
                {isSubmitted
                  ? "Your funding application has been submitted successfully. We'll get back to you within 24 hours."
                  : "Fill out the form below and we'll get back to you with funding options within 24 hours."}
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6 p-8">
              {isSubmitted ? (
                <div className="text-center space-y-6">
                  <div className="w-16 h-16 bg-gradient-to-br from-primary/20 to-primary/10 rounded-full flex items-center justify-center mx-auto">
                    <CheckCircle className="h-8 w-8 text-primary" />
                  </div>
                  <div className="space-y-3">
                    <h3 className="text-lg font-semibold">Application Received</h3>
                    <p className="text-muted-foreground">
                      Our funding specialists will review your application and contact you within 24 hours with your
                      funding options.
                    </p>
                  </div>
                  <Button onClick={() => setIsSubmitted(false)} variant="outline" className="w-full">
                    Submit Another Application
                  </Button>
                </div>
              ) : (
                <SecureForm onSubmit={handleFormSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-3">
                      <Label htmlFor="contactFirstName" className="text-sm font-medium">
                        First Name
                      </Label>
                      <Input id="contactFirstName" placeholder="Enter your first name" className="h-12 form-input" />
                    </div>
                    <div className="space-y-3">
                      <Label htmlFor="contactLastName" className="text-sm font-medium">
                        Last Name
                      </Label>
                      <Input id="contactLastName" placeholder="Enter your last name" className="h-12 form-input" />
                    </div>
                  </div>

                  <div className="space-y-3">
                    <Label htmlFor="contactEmail" className="text-sm font-medium">
                      Email Address
                    </Label>
                    <Input
                      id="contactEmail"
                      type="email"
                      placeholder="Enter your email address"
                      className="h-12 form-input"
                    />
                  </div>

                  <div className="space-y-3">
                    <Label htmlFor="contactPhone" className="text-sm font-medium">
                      Phone Number
                    </Label>
                    <Input
                      id="contactPhone"
                      type="tel"
                      placeholder="Enter your phone number"
                      className="h-12 form-input"
                    />
                  </div>

                  <div className="space-y-3">
                    <Label htmlFor="businessName" className="text-sm font-medium">
                      Business Name
                    </Label>
                    <Input id="businessName" placeholder="Enter your business name" className="h-12 form-input" />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-3">
                      <Label htmlFor="fundingType" className="text-sm font-medium">
                        Funding Type
                      </Label>
                      <Select>
                        <SelectTrigger className="h-12 form-input">
                          <SelectValue placeholder="Select funding type" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="mca">Merchant Cash Advance</SelectItem>
                          <SelectItem value="sba">SBA Financing</SelectItem>
                          <SelectItem value="equipment">Equipment Financing</SelectItem>
                          <SelectItem value="other">Other</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-3">
                      <Label htmlFor="fundingAmount" className="text-sm font-medium">
                        Funding Amount Needed
                      </Label>
                      <Select>
                        <SelectTrigger className="h-12 form-input">
                          <SelectValue placeholder="Select amount range" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="10k-50k">$10K - $50K</SelectItem>
                          <SelectItem value="50k-100k">$50K - $100K</SelectItem>
                          <SelectItem value="100k-250k">$100K - $250K</SelectItem>
                          <SelectItem value="250k-500k">$250K - $500K</SelectItem>
                          <SelectItem value="500k+">$500K+</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div className="space-y-3">
                    <Label htmlFor="message" className="text-sm font-medium">
                      Additional Information
                    </Label>
                    <Textarea
                      id="message"
                      placeholder="Tell us more about your business and funding needs..."
                      className="min-h-[120px] resize-none form-input"
                    />
                  </div>

                  <Button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full h-14 bg-gradient-to-r from-primary via-primary to-primary/90 hover:from-primary/90 hover:via-primary hover:to-primary text-white font-medium group hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100"
                    size="lg"
                  >
                    <span className="relative z-10 flex items-center">
                      {isSubmitting ? "Submitting..." : "Get My Funding Options"}
                      {!isSubmitting && (
                        <ArrowRight className="ml-3 h-5 w-5 group-hover:translate-x-1 transition-transform duration-300" />
                      )}
                    </span>
                    <div className="absolute inset-0 bg-gradient-to-r from-primary/80 to-primary opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-lg"></div>
                  </Button>
                </SecureForm>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}
