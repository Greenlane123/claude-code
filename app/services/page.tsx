import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ArrowRight, CheckCircle, DollarSign, TrendingUp, Clock, Shield, Users, Zap } from "lucide-react"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"

export default function ServicesPage() {
  const services = [
    {
      title: "Revenue-Based Funding",
      description: "Flexible capital based on your business performance",
      maxAmount: "$50 million",
      features: [
        "No personal guarantees required",
        "Flexible repayment terms",
        "Quick approval process",
        "Retain full ownership",
      ],
      icon: TrendingUp,
      color: "from-emerald-500 to-teal-600",
    },
    {
      title: "Lines of Credit",
      description: "Access working capital when you need it most",
      maxAmount: "$1 million",
      features: [
        "Draw funds as needed",
        "Pay interest only on used amount",
        "Revolving credit facility",
        "Fast access to capital",
      ],
      icon: DollarSign,
      color: "from-blue-500 to-indigo-600",
    },
    {
      title: "Equipment Financing",
      description: "Fund essential business equipment and technology",
      maxAmount: "$5 million",
      features: ["100% financing available", "Competitive rates", "Equipment as collateral", "Tax advantages"],
      icon: Zap,
      color: "from-purple-500 to-violet-600",
    },
  ]

  const industries = [
    "Technology & Software",
    "Healthcare & Medical",
    "Manufacturing",
    "Retail & E-commerce",
    "Professional Services",
    "Construction",
    "Transportation",
    "Food & Beverage",
    "Education",
    "Real Estate",
    "Energy",
    "Agriculture",
    "Hospitality",
    "Financial Services",
    "Media & Entertainment",
    "Non-Profit",
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-slate-100">
      {/* Header */}
      <Header />

      {/* Hero Section */}
      <section className="py-20 px-4">
        <div className="container mx-auto text-center">
          <Badge className="mb-6 bg-emerald-100 text-emerald-800 hover:bg-emerald-200">Funding Solutions</Badge>
          <h1 className="text-5xl md:text-6xl font-bold text-slate-900 mb-6 text-balance">
            Comprehensive{" "}
            <span className="bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent">
              Funding Solutions
            </span>
          </h1>
          <p className="text-xl text-slate-600 mb-8 max-w-3xl mx-auto text-pretty">
            Tailored financing options designed to fuel your business growth across multiple industries and business
            stages.
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-16 px-4">
        <div className="container mx-auto">
          <div className="grid md:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <Card
                key={index}
                className="group hover:shadow-2xl transition-all duration-500 border-0 bg-white/60 backdrop-blur-sm hover:bg-white/80"
              >
                <CardHeader className="pb-4">
                  <div
                    className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${service.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}
                  >
                    <service.icon className="w-8 h-8 text-white" />
                  </div>
                  <CardTitle className="text-2xl text-slate-900">{service.title}</CardTitle>
                  <CardDescription className="text-slate-600 text-lg">{service.description}</CardDescription>
                  <div className="text-3xl font-bold text-emerald-600 mt-2">Up to {service.maxAmount}</div>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-3 mb-6">
                    {service.features.map((feature, idx) => (
                      <li key={idx} className="flex items-center text-slate-700">
                        <CheckCircle className="w-5 h-5 text-emerald-500 mr-3 flex-shrink-0" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                  <Button className="w-full bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 group">
                    Learn More
                    <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Industries Section */}
      <section className="py-16 px-4 bg-white/40 backdrop-blur-sm">
        <div className="container mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-slate-900 mb-4">Industries We Serve</h2>
            <p className="text-xl text-slate-600 max-w-2xl mx-auto">
              We provide funding solutions across diverse industries, understanding the unique needs of each sector.
            </p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {industries.map((industry, index) => (
              <div
                key={index}
                className="bg-white/60 backdrop-blur-sm rounded-xl p-4 text-center hover:bg-white/80 transition-all duration-300 hover:shadow-lg"
              >
                <span className="text-slate-700 font-medium">{industry}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Overview */}
      <section className="py-16 px-4">
        <div className="container mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-slate-900 mb-4">Our Process</h2>
            <p className="text-xl text-slate-600 max-w-2xl mx-auto">Simple, transparent, and designed for speed</p>
          </div>
          <div className="grid md:grid-cols-4 gap-8">
            {[
              { icon: Users, title: "Application", desc: "Submit your funding request" },
              { icon: Shield, title: "UW Review", desc: "Comprehensive underwriting analysis" },
              { icon: CheckCircle, title: "Approval", desc: "Quick decision process" },
              { icon: Clock, title: "Funding", desc: "Fast capital deployment" },
            ].map((step, index) => (
              <div key={index} className="text-center group">
                <div className="w-20 h-20 bg-gradient-to-br from-emerald-500 to-teal-600 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300">
                  <step.icon className="w-10 h-10 text-white" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-2">{step.title}</h3>
                <p className="text-slate-600">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 bg-gradient-to-r from-emerald-600 to-teal-600">
        <div className="container mx-auto text-center">
          <h2 className="text-4xl font-bold text-white mb-6">Ready to Get Started?</h2>
          <p className="text-xl text-emerald-100 mb-8 max-w-2xl mx-auto">
            Join thousands of businesses that have accelerated their growth with our funding solutions.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-white text-emerald-600 hover:bg-slate-100" asChild>
              <a href="https://form.jotform.com/251754897259172" target="_blank" rel="noopener noreferrer">
                Apply Now
              </a>
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-white text-white hover:bg-white hover:text-emerald-600 bg-transparent"
            >
              Schedule Consultation
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <Footer />
    </div>
  )
}
