"use client"

import { Zap, Shield, BarChart3, Clock, DollarSign, Users } from "lucide-react"

const features = [
  {
    icon: Zap,
    title: "Fast Decisions",
    description: "Get approved in hours, not weeks. Our streamlined process removes the typical delays of traditional lending.",
  },
  {
    icon: DollarSign,
    title: "Flexible Funding",
    description: "Access $10K to $5M in working capital with terms designed to fit your business cash flow.",
  },
  {
    icon: Shield,
    title: "Bank-Level Security",
    description: "Your data is protected with enterprise-grade encryption and secure processing at every step.",
  },
  {
    icon: BarChart3,
    title: "Smart Analytics",
    description: "Real-time dashboards give you complete visibility into your funding and business performance.",
  },
  {
    icon: Clock,
    title: "24/7 Access",
    description: "Apply anytime, anywhere. Our platform is always available so you can move at your pace.",
  },
  {
    icon: Users,
    title: "Dedicated Support",
    description: "A personal funding specialist guides you through the entire process from start to finish.",
  },
]

export function FeaturesGrid() {
  return (
    <section className="py-24 bg-slate-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold text-slate-900 mb-4">
            Why Choose Green Lane Funding
          </h2>
          <p className="text-lg text-slate-500 max-w-2xl mx-auto">
            Fast, flexible business financing built around your needs
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="bg-white rounded-xl p-8 border border-slate-200 hover:border-emerald-200 hover:shadow-lg hover:shadow-emerald-500/5 transition-all duration-300 group"
            >
              <div className="w-12 h-12 rounded-xl bg-emerald-50 flex items-center justify-center mb-5 group-hover:bg-emerald-100 transition-colors">
                <feature.icon className="w-6 h-6 text-emerald-600" />
              </div>
              <h3 className="text-lg font-semibold text-slate-900 mb-2 group-hover:text-emerald-600 transition-colors">
                {feature.title}
              </h3>
              <p className="text-slate-500 leading-relaxed text-sm">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
