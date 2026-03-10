import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Checkbox } from "@/components/ui/checkbox"
import {
  Handshake,
  DollarSign,
  Zap,
  Award,
  Headphones,
  Users,
  TrendingUp,
  ChevronDown,
  CheckCircle,
  ArrowRight,
} from "lucide-react"
import Link from "next/link"

const benefits = [
  {
    icon: DollarSign,
    title: "High-Yield Commissions",
    description:
      "Earn industry-leading commissions up to 12% on every successful funding. Higher volume = higher rates.",
    highlight: "Up to 12% Commission",
  },
  {
    icon: Zap,
    title: "Lightning-Fast Approvals",
    description: "Get your clients funded in 24 hours with our streamlined underwriting process. Speed = more deals.",
    highlight: "24-Hour Funding",
  },
  {
    icon: Award,
    title: "Premium Support & Training",
    description: "Access exclusive training materials, marketing assets, and dedicated account management.",
    highlight: "Exclusive Resources",
  },
  {
    icon: Headphones,
    title: "24/7 Partner Support",
    description: "Direct access to our underwriting team and real-time deal tracking through our partner portal.",
    highlight: "Dedicated Support",
  },
  {
    icon: Users,
    title: "Partner Network Access",
    description: "Connect with other top-performing partners and share best practices in our exclusive community.",
    highlight: "Elite Network",
  },
  {
    icon: TrendingUp,
    title: "Performance Analytics",
    description: "Track your performance with detailed analytics and insights to optimize your conversion rates.",
    highlight: "Real-Time Analytics",
  },
]

const faqs = [
  {
    question: "What are the requirements to join the partner program?",
    answer:
      "We welcome experienced brokers, ISOs, and business development professionals with a proven track record in business financing. You should have existing client relationships and the ability to generate quality leads.",
  },
  {
    question: "How quickly can I start earning commissions?",
    answer:
      "Once approved, you can start submitting deals immediately. Commissions are paid within 30 days of successful funding completion. There's no waiting period or minimum volume requirement to start earning.",
  },
  {
    question: "What types of businesses can I refer?",
    answer:
      "We fund businesses across 50+ industries including retail, manufacturing, healthcare, technology, restaurants, and professional services. Minimum revenue requirement is $100K annually with 6+ months in business.",
  },
  {
    question: "Do you provide marketing materials and support?",
    answer:
      "Yes! Partners receive access to our marketing portal with professionally designed materials, email templates, presentation decks, and co-branded materials. Our marketing team also provides ongoing campaign support.",
  },
  {
    question: "What is the typical approval rate?",
    answer:
      "Our approval rate is 78% for qualified applications, significantly higher than industry average. Our streamlined underwriting process and flexible criteria help more businesses get approved.",
  },
  {
    question: "Is there any cost to join the program?",
    answer:
      "No, joining our partner program is completely free. There are no setup fees, monthly fees, or hidden costs. You only earn when your clients get funded.",
  },
]

const stats = [
  { value: "$15M+", label: "Total Gross Funded" },
  { value: "500+", label: "Active Partners" },
  { value: "78%", label: "Approval Rate" },
  { value: "24hrs", label: "Average Funding Time" },
]

export default function PartnersPage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative py-24 lg:py-32 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-background to-primary/10" />
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808008_1px,transparent_1px),linear-gradient(to_bottom,#80808008_1px,transparent_1px)] bg-[size:32px_32px]" />
        <div className="absolute top-0 right-0 w-96 h-96 bg-primary/10 rounded-full blur-3xl animate-float" />
        <div
          className="absolute bottom-0 left-0 w-96 h-96 bg-primary/10 rounded-full blur-3xl animate-float"
          style={{ animationDelay: "2s" }}
        />

        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="text-center mb-16 animate-fade-in-up">
            <div className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-primary/20 to-primary/10 text-primary text-sm font-medium mb-8 backdrop-blur-sm border border-primary/20">
              <Handshake className="h-4 w-4" />
              Elite Partner Program
            </div>
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-balance mb-8 leading-tight">
              Join the Top 1% of
              <span className="text-primary block bg-gradient-to-r from-primary to-primary/70 bg-clip-text text-transparent">
                Funding Partners
              </span>
            </h1>
            <p className="text-xl text-muted-foreground text-balance max-w-4xl mx-auto leading-relaxed mb-12">
              Unlock premium commissions, lightning-fast approvals, and exclusive resources. Join hundreds of successful
              partners already earning with Green Lane Funding.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                size="lg"
                className="h-14 px-8 text-lg font-semibold bg-gradient-to-r from-primary to-primary/80 hover:from-primary/90 hover:to-primary/70 transition-all duration-300"
                asChild
              >
                <a href="/auth/signup">
                  Apply Now <ArrowRight className="ml-2 h-5 w-5" />
                </a>
              </Button>
              <Button variant="outline" size="lg" className="h-14 px-8 text-lg font-semibold bg-transparent" asChild>
                <a href="/downloads/partner-kit.pdf" download="Green-Lane-Funding-Partner-Kit.pdf">
                  Download Partner Kit
                </a>
              </Button>
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-20">
            {stats.map((stat, index) => (
              <div
                key={index}
                className="text-center animate-fade-in-up"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="text-4xl md:text-5xl font-bold text-primary mb-2">{stat.value}</div>
                <div className="text-muted-foreground font-medium">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-24 relative">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-20">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">Why Top Brokers Choose Us</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Everything you need to scale your business and maximize your earning potential
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {benefits.map((benefit, index) => (
              <div key={index} className="group animate-fade-in-up" style={{ animationDelay: `${index * 100}ms` }}>
                <Card className="h-full hover:shadow-xl transition-all duration-300 bg-background/80 backdrop-blur-sm border-0 shadow-lg group-hover:-translate-y-2">
                  <CardContent className="p-8">
                    <div className="w-16 h-16 bg-gradient-to-br from-primary/20 to-primary/10 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                      <benefit.icon className="h-8 w-8 text-primary" />
                    </div>
                    <div className="inline-flex items-center px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
                      {benefit.highlight}
                    </div>
                    <h3 className="text-xl font-semibold mb-4 group-hover:text-primary transition-colors duration-300">
                      {benefit.title}
                    </h3>
                    <p className="text-muted-foreground leading-relaxed">{benefit.description}</p>
                  </CardContent>
                </Card>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Application Form Section */}
      <section className="py-24 bg-muted/30 relative">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent" />
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold mb-6">Ready to Get Started?</h2>
              <p className="text-xl text-muted-foreground">
                Complete your application in under 5 minutes. Our team reviews all applications within 24 hours.
              </p>
            </div>

            <Card className="bg-background/90 backdrop-blur-xl border-0 shadow-2xl">
              <CardHeader className="pb-8">
                <CardTitle className="text-3xl font-bold">Partner Application</CardTitle>
                <CardDescription className="text-lg">
                  Tell us about yourself and your business to get started
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-8">
                {/* Personal Information */}
                <div>
                  <h3 className="text-xl font-semibold mb-6 flex items-center gap-2">
                    <CheckCircle className="h-5 w-5 text-primary" />
                    Personal Information
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label htmlFor="firstName">First Name *</Label>
                      <Input id="firstName" placeholder="Enter your first name" className="h-12" />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="lastName">Last Name *</Label>
                      <Input id="lastName" placeholder="Enter your last name" className="h-12" />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="email">Email Address *</Label>
                      <Input id="email" type="email" placeholder="Enter your email address" className="h-12" />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="phone">Phone Number *</Label>
                      <Input id="phone" type="tel" placeholder="Enter your phone number" className="h-12" />
                    </div>
                  </div>
                </div>

                {/* Business Information */}
                <div>
                  <h3 className="text-xl font-semibold mb-6 flex items-center gap-2">
                    <CheckCircle className="h-5 w-5 text-primary" />
                    Business Information
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label htmlFor="company">Company Name *</Label>
                      <Input id="company" placeholder="Enter your company name" className="h-12" />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="website">Website</Label>
                      <Input id="website" placeholder="https://yourwebsite.com" className="h-12" />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="businessType">Business Type *</Label>
                      <Select>
                        <SelectTrigger className="h-12">
                          <SelectValue placeholder="Select business type" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="broker">Broker</SelectItem>
                          <SelectItem value="iso">ISO</SelectItem>
                          <SelectItem value="consultant">Business Consultant</SelectItem>
                          <SelectItem value="accountant">Accountant/CPA</SelectItem>
                          <SelectItem value="attorney">Attorney</SelectItem>
                          <SelectItem value="other">Other</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="experience">Years of Experience *</Label>
                      <Select>
                        <SelectTrigger className="h-12">
                          <SelectValue placeholder="Select experience level" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="1-2">1-2 years</SelectItem>
                          <SelectItem value="3-5">3-5 years</SelectItem>
                          <SelectItem value="6-10">6-10 years</SelectItem>
                          <SelectItem value="10+">10+ years</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                </div>

                {/* Experience & Background */}
                <div>
                  <h3 className="text-xl font-semibold mb-6 flex items-center gap-2">
                    <CheckCircle className="h-5 w-5 text-primary" />
                    Experience & Background
                  </h3>
                  <div className="space-y-6">
                    <div className="space-y-2">
                      <Label htmlFor="background">Tell us about your experience in business financing *</Label>
                      <Textarea
                        id="background"
                        placeholder="Describe your experience, client base, and what makes you successful..."
                        className="min-h-[120px] resize-none"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="volume">What is your typical monthly funding volume?</Label>
                      <Select>
                        <SelectTrigger className="h-12">
                          <SelectValue placeholder="Select monthly volume" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="0-100k">$0 - $100K</SelectItem>
                          <SelectItem value="100k-500k">$100K - $500K</SelectItem>
                          <SelectItem value="500k-1m">$500K - $1M</SelectItem>
                          <SelectItem value="1m+">$1M+</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                </div>

                {/* Terms and Conditions */}
                <div className="space-y-4">
                  <div className="flex items-start space-x-3">
                    <Checkbox id="terms" className="mt-1" />
                    <Label htmlFor="terms" className="text-sm leading-relaxed">
                      I agree to the{" "}
                      <Link href="/terms" className="text-primary hover:underline">
                        Partner Terms and Conditions
                      </Link>{" "}
                      and{" "}
                      <Link href="/privacy" className="text-primary hover:underline">
                        Privacy Policy
                      </Link>
                    </Label>
                  </div>
                  <div className="flex items-start space-x-3">
                    <Checkbox id="marketing" className="mt-1" />
                    <Label htmlFor="marketing" className="text-sm leading-relaxed">
                      I would like to receive marketing communications and updates about the partner program
                    </Label>
                  </div>
                </div>

                <Button className="w-full h-16 text-lg font-semibold bg-gradient-to-r from-primary to-primary/80 hover:from-primary/90 hover:to-primary/70 transition-all duration-300">
                  Submit Application
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>

                <p className="text-sm text-muted-foreground text-center leading-relaxed">
                  Your application will be reviewed within 24 hours. We'll contact you with next steps.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-24">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold mb-6">Frequently Asked Questions</h2>
              <p className="text-xl text-muted-foreground">Everything you need to know about our partner program</p>
            </div>

            <div className="space-y-6">
              {faqs.map((faq, index) => (
                <Card key={index} className="hover:shadow-lg transition-all duration-300">
                  <CardContent className="p-8">
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex-1">
                        <h3 className="text-xl font-semibold mb-4 text-balance">{faq.question}</h3>
                        <p className="text-muted-foreground leading-relaxed">{faq.answer}</p>
                      </div>
                      <ChevronDown className="h-5 w-5 text-muted-foreground flex-shrink-0 mt-1" />
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            <div className="text-center mt-12">
              <p className="text-muted-foreground mb-6">Still have questions?</p>
              <Button variant="outline" size="lg" className="h-12 px-8 bg-transparent" asChild>
                <a href="mailto:partners@greenlanefunding.com?subject=Partner Program Inquiry">
                  Contact Our Partner Team
                </a>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-gradient-to-br from-primary/10 via-primary/5 to-background relative overflow-hidden">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808008_1px,transparent_1px),linear-gradient(to_bottom,#80808008_1px,transparent_1px)] bg-[size:32px_32px]" />
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="text-center max-w-4xl mx-auto">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">Ready to Start Earning?</h2>
            <p className="text-xl text-muted-foreground mb-12">
              Join hundreds of successful partners and start earning premium commissions today
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                size="lg"
                className="h-14 px-8 text-lg font-semibold bg-gradient-to-r from-primary to-primary/80 hover:from-primary/90 hover:to-primary/70 transition-all duration-300"
                asChild
              >
                <a href="/auth/signup">
                  Apply Now <ArrowRight className="ml-2 h-5 w-5" />
                </a>
              </Button>
              <Button variant="outline" size="lg" className="h-14 px-8 text-lg font-semibold bg-transparent" asChild>
                <a href="https://calendly.com/greenlanefunding/partner-call" target="_blank" rel="noopener noreferrer">
                  Schedule a Call
                </a>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Footer Section */}
      <footer className="bg-muted/50 border-t">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
            {/* Company Info */}
            <div>
              <h3 className="text-xl font-semibold mb-6">Green Lane Funding</h3>
              <p className="text-muted-foreground mb-4 leading-relaxed">
                Empowering businesses with fast, flexible funding solutions and building successful partnerships
                nationwide.
              </p>
              <div className="space-y-2 text-sm text-muted-foreground">
                <p>Email: apply@greenlanefunding.com</p>
                <p>Phone: (307) 228-0406</p>
                <p>Location: Atlanta, GA</p>
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h3 className="text-xl font-semibold mb-6">Quick Links</h3>
              <div className="space-y-3">
                <Link
                  href="/calculate-offer"
                  className="block text-muted-foreground hover:text-primary transition-colors"
                >
                  Calculate Your Offer
                </Link>
                <Link href="/partners" className="block text-muted-foreground hover:text-primary transition-colors">
                  Partner Program
                </Link>
                <Link href="/terms" className="block text-muted-foreground hover:text-primary transition-colors">
                  Terms & Conditions
                </Link>
                <Link href="/privacy" className="block text-muted-foreground hover:text-primary transition-colors">
                  Privacy Policy
                </Link>
              </div>
            </div>

            {/* Partner Resources */}
            <div>
              <h3 className="text-xl font-semibold mb-6">Partner Resources</h3>
              <div className="space-y-3">
                <a href="#" className="block text-muted-foreground hover:text-primary transition-colors">
                  Partner Portal Login
                </a>
                <a href="#" className="block text-muted-foreground hover:text-primary transition-colors">
                  Marketing Materials
                </a>
                <a href="#" className="block text-muted-foreground hover:text-primary transition-colors">
                  Training Resources
                </a>
                <a href="#" className="block text-muted-foreground hover:text-primary transition-colors">
                  Commission Tracker
                </a>
              </div>
            </div>
          </div>

          {/* Disclaimer */}
          <div className="border-t pt-8">
            <div className="bg-muted/50 rounded-lg p-6 mb-8">
              <h4 className="font-semibold mb-4 text-sm uppercase tracking-wide">Important Disclaimer</h4>
              <div className="text-sm text-muted-foreground space-y-3 leading-relaxed">
                <p>
                  <strong>Partner Program Disclosure:</strong> Commission rates and terms are subject to partner
                  agreement and may vary based on volume, performance, and other factors. All commission payments are
                  contingent upon successful funding completion and client payment performance.
                </p>
                <p>
                  <strong>No Guarantee of Earnings:</strong> Past performance and testimonials do not guarantee future
                  results. Individual partner earnings may vary significantly based on effort, market conditions, and
                  business development activities.
                </p>
                <p>
                  <strong>Regulatory Compliance:</strong> Partners are responsible for compliance with all applicable
                  federal, state, and local laws and regulations in their jurisdiction. Green Lane Funding does not
                  provide legal or regulatory advice.
                </p>
                <p>
                  <strong>Application Review:</strong> All partner applications are subject to review and approval.
                  Green Lane Funding reserves the right to accept or decline applications at its sole discretion.
                </p>
              </div>
            </div>

            <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-muted-foreground">
              <p>&copy; 2025 Green Lane Funding. All rights reserved.</p>
              <p>Licensed and regulated financial services provider.</p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
