import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ArrowRight, Target, TrendingUp, Shield, Clock } from "lucide-react"

export default function AboutPage() {
  const stats = [
    { value: "$15M+", label: "Total Gross Funded Through Our Platform" },
    { value: "500+", label: "Businesses Funded" },
    { value: "16", label: "Industries Served" },
    { value: "24hrs", label: "Average Decision Time" },
  ]

  const values = [
    {
      icon: Shield,
      title: "Trust & Transparency",
      description:
        "We believe in clear terms, honest communication, and building lasting partnerships with our clients.",
    },
    {
      icon: Clock,
      title: "Speed & Efficiency",
      description: "Time is critical in business. Our streamlined processes ensure quick decisions and fast funding.",
    },
    {
      icon: Target,
      title: "Tailored Solutions",
      description:
        "Every business is unique. We customize our funding solutions to match your specific needs and goals.",
    },
    {
      icon: TrendingUp,
      title: "Growth Partnership",
      description: "We're not just a funding source - we're your partner in achieving sustainable business growth.",
    },
  ]

  const team = [
    {
      name: "Sarah Johnson",
      role: "Chief Executive Officer",
      bio: "15+ years in alternative financing with expertise in scaling fintech platforms.",
      image: "/professional-woman-ceo.png",
    },
    {
      name: "Michael Chen",
      role: "Chief Technology Officer",
      bio: "Former fintech engineer with deep expertise in building secure, scalable funding platforms.",
      image: "/professional-man-cto.png",
    },
    {
      name: "Emily Rodriguez",
      role: "Head of Underwriting",
      bio: "20+ years in risk assessment and credit analysis across multiple industries.",
      image: "/professional-woman-underwriting.jpg",
    },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-slate-100">
      {/* Hero Section */}
      <section className="py-20 px-4">
        <div className="container mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <Badge className="mb-6 bg-emerald-100 text-emerald-800 hover:bg-emerald-200">
                About Green Lane Funding
              </Badge>
              <h1 className="text-5xl md:text-6xl font-bold text-slate-900 mb-6 text-balance">
                Empowering Business{" "}
                <span className="bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent">
                  Growth
                </span>
              </h1>
              <p className="text-xl text-slate-600 mb-8 text-pretty">
                We're revolutionizing business financing by providing fast, flexible, and transparent funding solutions
                that help businesses thrive in today's competitive landscape.
              </p>
              <Button
                size="lg"
                className="bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700"
              >
                Get Started Today
                <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
            </div>
            <div className="relative">
              <img
                src="/modern-office-collaboration.png"
                alt="Green Lane Funding Team"
                className="rounded-2xl shadow-2xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 px-4 bg-white/40 backdrop-blur-sm">
        <div className="container mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-4xl md:text-5xl font-bold text-emerald-600 mb-2">{stat.value}</div>
                <div className="text-slate-600 font-medium">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-16 px-4">
        <div className="container mx-auto">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-4xl font-bold text-slate-900 mb-6">Our Mission</h2>
            <p className="text-xl text-slate-600 mb-8 text-pretty">
              To democratize access to business capital by leveraging technology and data-driven insights, enabling
              businesses of all sizes to access the funding they need to grow, innovate, and succeed.
            </p>
            <div className="bg-gradient-to-r from-emerald-50 to-teal-50 rounded-2xl p-8 border border-emerald-100">
              <p className="text-lg text-slate-700 italic">
                "We believe that every business with a solid foundation and growth potential deserves access to capital.
                Our platform removes traditional barriers and creates opportunities for businesses to thrive."
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-16 px-4 bg-white/40 backdrop-blur-sm">
        <div className="container mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-slate-900 mb-4">Our Values</h2>
            <p className="text-xl text-slate-600 max-w-2xl mx-auto">The principles that guide everything we do</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <Card
                key={index}
                className="text-center hover:shadow-xl transition-all duration-300 border-0 bg-white/60 backdrop-blur-sm"
              >
                <CardHeader>
                  <div className="w-16 h-16 bg-gradient-to-br from-emerald-500 to-teal-600 rounded-2xl flex items-center justify-center mx-auto mb-4">
                    <value.icon className="w-8 h-8 text-white" />
                  </div>
                  <CardTitle className="text-xl text-slate-900">{value.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-slate-600">{value.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-16 px-4">
        <div className="container mx-auto">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-4xl font-bold text-slate-900 mb-6">Our Team</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {team.map((member, index) => (
                <div key={index} className="bg-white/60 backdrop-blur-sm rounded-2xl p-8 border border-emerald-100">
                  <img
                    src={member.image || "/placeholder.svg"}
                    alt={member.name}
                    className="w-32 h-32 rounded-full mx-auto mb-4"
                  />
                  <h3 className="text-2xl font-bold text-slate-900 mb-2">{member.name}</h3>
                  <p className="text-lg text-slate-600 mb-4">{member.role}</p>
                  <p className="text-slate-700">{member.bio}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 bg-gradient-to-r from-emerald-600 to-teal-600">
        <div className="container mx-auto text-center">
          <h2 className="text-4xl font-bold text-white mb-6">Ready to Partner With Us?</h2>
          <p className="text-xl text-emerald-100 mb-8 max-w-2xl mx-auto">
            Join the hundreds of businesses that trust Green Lane Funding for their growth capital needs.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-white text-emerald-600 hover:bg-slate-100">
              Apply for Funding
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-white text-white hover:bg-white hover:text-emerald-600 bg-transparent"
            >
              Contact Our Team
            </Button>
          </div>
        </div>
      </section>
    </div>
  )
}
