import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Building2, TrendingUp, Shield, Users, Globe, Zap, ArrowRight, CheckCircle } from "lucide-react"
import Link from "next/link"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"

const benefits = [
  {
    icon: Building2,
    title: "Premium Deal Access",
    description:
      "Gain access to exclusive business funding opportunities through our established network of partners and collaborators.",
    highlight: "Exclusive Access",
  },
  {
    icon: TrendingUp,
    title: "Portfolio Diversification",
    description:
      "Participate in funding opportunities across various industries and business sizes to spread exposure and risk.",
    highlight: "Risk Spreading",
  },
  {
    icon: Shield,
    title: "Comprehensive Due Diligence",
    description:
      "Every opportunity undergoes thorough analysis including credit assessment, cash flow verification, and market evaluation.",
    highlight: "Thorough Analysis",
  },
  {
    icon: Users,
    title: "Network Collaboration",
    description:
      "Connect with other funding partners, share market insights, and collaborate on larger syndication opportunities.",
    highlight: "Partner Network",
  },
  {
    icon: Globe,
    title: "Geographic Reach",
    description:
      "Participate in funding opportunities across the United States and Canada, accessing diverse markets and sectors.",
    highlight: "Market Access",
  },
  {
    icon: Zap,
    title: "Streamlined Process",
    description:
      "Efficient deal flow and streamlined processes allow for quick evaluation and participation in time-sensitive opportunities.",
    highlight: "Efficient Process",
  },
]

const stats = [
  { value: "$250M+", label: "Total Facilitated" },
  { value: "150+", label: "Network Partners" },
  { value: "500+", label: "Deals Completed" },
  { value: "95%", label: "Partner Satisfaction" },
]

const tiers = [
  {
    name: "Associate",
    participation: "$100K - $500K",
    features: [
      "Quarterly deal flow notifications",
      "Standard opportunity summaries",
      "Network directory access",
      "Quarterly market updates",
    ],
    highlight: false,
  },
  {
    name: "Partner",
    participation: "$500K - $2M",
    features: [
      "Priority deal notifications",
      "Enhanced opportunity details",
      "Monthly partner calls",
      "Co-syndication opportunities",
      "Direct team access",
    ],
    highlight: true,
  },
  {
    name: "Principal",
    participation: "$2M+",
    features: [
      "First-look deal access",
      "Custom opportunity matching",
      "Weekly market insights",
      "Deal sourcing input",
      "Advisory participation",
      "Exclusive networking events",
    ],
    highlight: false,
  },
]

const faqs = [
  {
    question: "What is the minimum participation to join the Syndicate Network?",
    answer:
      "The minimum participation level is $100,000 to join as an Associate partner. This ensures we maintain a professional network while providing meaningful collaboration opportunities.",
  },
  {
    question: "How are syndication opportunities presented to the network?",
    answer:
      "Opportunities are presented through detailed summaries including business analysis, market positioning, and terms. Partners receive adequate time to review before participation deadlines.",
  },
  {
    question: "What types of businesses does the syndicate typically work with?",
    answer:
      "We focus on established businesses with strong revenue streams, positive cash flow, and growth potential across various industries including healthcare, technology, and professional services.",
  },
  {
    question: "How is the syndicate structured?",
    answer:
      "Each opportunity may be structured differently based on the specific deal requirements. All structures are reviewed by legal counsel and clearly outlined in opportunity materials.",
  },
  {
    question: "What is the typical term for syndication opportunities?",
    answer:
      "Terms vary by opportunity but typically range from 12-36 months. Some growth-focused arrangements may extend longer. All terms are clearly defined in each opportunity presentation.",
  },
  {
    question: "How do I track my participation?",
    answer:
      "Partners receive regular updates through our secure portal with deal progress, market analysis, and network communications.",
  },
]

export default function SyndicatePage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />

      {/* Hero Section */}
      <section className="relative py-24 lg:py-32 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-background to-secondary/5" />
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808008_1px,transparent_1px),linear-gradient(to_bottom,#80808008_1px,transparent_1px)] bg-[size:32px_32px]" />
        <div className="absolute top-0 right-0 w-96 h-96 bg-primary/10 rounded-full blur-3xl animate-float" />
        <div
          className="absolute bottom-0 left-0 w-96 h-96 bg-secondary/10 rounded-full blur-3xl animate-float"
          style={{ animationDelay: "2s" }}
        />

        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="text-center mb-16 animate-fade-in-up">
            <div className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-primary/20 to-secondary/20 text-primary text-sm font-medium mb-8 backdrop-blur-sm border border-primary/20">
              <Building2 className="h-4 w-4" />
              Exclusive Syndicate Network
            </div>
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-balance mb-8 leading-tight">
              Business Funding
              <span className="text-primary block bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                Syndication Network
              </span>
            </h1>
            <p className="text-xl text-muted-foreground text-balance max-w-4xl mx-auto leading-relaxed mb-12">
              Join an exclusive network of funding partners collaborating on premium business financing opportunities
              with comprehensive due diligence and diversified deal flow.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                size="lg"
                className="h-14 px-8 text-lg font-semibold bg-gradient-to-r from-primary to-secondary hover:from-primary/90 hover:to-secondary/90 transition-all duration-300"
                asChild
              >
                <Link href="/calculate-offer">
                  Calculate Your Offer <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
              <Button variant="outline" size="lg" className="h-14 px-8 text-lg font-semibold bg-transparent">
                <a href="mailto:syndicate@greenlanefunding.com?subject=Syndicate Network Information Request">
                  Request Information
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
            <h2 className="text-4xl md:text-5xl font-bold mb-6">Why Join Our Syndicate Network</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Access exclusive funding opportunities through our established partner network and proven processes
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {benefits.map((benefit, index) => (
              <div key={index} className="group animate-fade-in-up" style={{ animationDelay: `${index * 100}ms` }}>
                <Card className="h-full hover:shadow-xl transition-all duration-300 bg-background/80 backdrop-blur-sm border-0 shadow-lg group-hover:-translate-y-2">
                  <CardContent className="p-8">
                    <div className="w-16 h-16 bg-gradient-to-br from-primary/20 to-secondary/20 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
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

      {/* Membership Tiers */}
      <section className="py-24 bg-muted/30 relative">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent" />
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="text-center mb-20">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">Partnership Levels</h2>
            <p className="text-xl text-muted-foreground">
              Choose the participation level that aligns with your funding capacity and goals
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {tiers.map((tier, index) => (
              <Card
                key={index}
                className={`relative overflow-hidden transition-all duration-300 hover:shadow-2xl ${
                  tier.highlight
                    ? "border-primary shadow-xl scale-105 bg-gradient-to-br from-primary/5 to-secondary/5"
                    : "hover:scale-105"
                }`}
              >
                {tier.highlight && (
                  <div className="absolute top-0 left-0 right-0 bg-gradient-to-r from-primary to-secondary text-white text-center py-2 text-sm font-medium">
                    Most Popular
                  </div>
                )}
                <CardHeader className={tier.highlight ? "pt-12" : ""}>
                  <CardTitle className="text-2xl font-bold text-center">{tier.name}</CardTitle>
                  <CardDescription className="text-center text-lg font-semibold text-primary">
                    {tier.participation}
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  {tier.features.map((feature, featureIndex) => (
                    <div key={featureIndex} className="flex items-start gap-3">
                      <CheckCircle className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                      <span className="text-sm leading-relaxed">{feature}</span>
                    </div>
                  ))}
                  <Button
                    className={`w-full mt-6 ${
                      tier.highlight
                        ? "bg-gradient-to-r from-primary to-secondary hover:from-primary/90 hover:to-secondary/90"
                        : ""
                    }`}
                    variant={tier.highlight ? "default" : "outline"}
                    asChild
                  >
                    <Link href="/calculate-offer">
                      Get Started <ArrowRight className="ml-2 h-4 w-4" />
                    </Link>
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-24">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold mb-6">Frequently Asked Questions</h2>
              <p className="text-xl text-muted-foreground">Everything you need to know about our syndicate network</p>
            </div>

            <div className="space-y-6">
              {faqs.map((faq, index) => (
                <Card key={index} className="hover:shadow-lg transition-all duration-300">
                  <CardContent className="p-8">
                    <h3 className="text-xl font-semibold mb-4 text-balance">{faq.question}</h3>
                    <p className="text-muted-foreground leading-relaxed">{faq.answer}</p>
                  </CardContent>
                </Card>
              ))}
            </div>

            <div className="text-center mt-12">
              <p className="text-muted-foreground mb-6">Ready to learn more about syndication opportunities?</p>
              <Button variant="outline" size="lg" className="h-12 px-8 bg-transparent" asChild>
                <a
                  href="https://calendly.com/greenlanefunding/syndicate-consultation"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Schedule a Consultation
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
            <h2 className="text-4xl md:text-5xl font-bold mb-6">Ready to Join the Network?</h2>
            <p className="text-xl text-muted-foreground mb-12">
              Access exclusive syndication opportunities and connect with funding partners today
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                size="lg"
                className="h-14 px-8 text-lg font-semibold bg-gradient-to-r from-primary to-secondary hover:from-primary/90 hover:to-secondary/90 transition-all duration-300"
                asChild
              >
                <Link href="/calculate-offer">
                  Calculate Your Offer <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
              <Button variant="outline" size="lg" className="h-14 px-8 text-lg font-semibold bg-transparent" asChild>
                <a href="/downloads/partnership-guide.pdf" download="Green-Lane-Funding-Partnership-Guide.pdf">
                  Download Partnership Guide
                </a>
              </Button>
            </div>

            <div className="mt-12 p-6 bg-muted/50 rounded-lg border">
              <p className="text-sm text-muted-foreground leading-relaxed">
                <strong>Important:</strong> This information is for qualified participants only and does not constitute
                investment advice or a solicitation. All syndication opportunities are subject to individual evaluation,
                qualification requirements, and available capacity. Past performance does not guarantee future results.
                Please consult with your financial and legal advisors before participating in any funding arrangements.
              </p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
