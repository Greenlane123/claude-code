import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import {
  CreditCard,
  Building2,
  Truck,
  LineChart,
  Factory,
  Store,
  DollarSign,
  Stethoscope,
  GraduationCap,
  Home,
  Car,
  Plane,
  ShoppingBag,
  Coffee,
  Hammer,
} from "lucide-react"

const services = [
  {
    icon: CreditCard,
    title: "Merchant Cash Advances",
    description:
      "Get up to $500K in working capital based on your daily sales. Flexible repayment terms that adapt to your revenue flow.",
    features: ["Fast approval process", "Flexible repayment", "No collateral required"],
    amount: "$5K - $500K",
  },
  {
    icon: LineChart,
    title: "Business Lines of Credit",
    description:
      "Revolving credit lines up to $1M. Access capital whenever you need it with competitive rates and flexible terms.",
    features: ["Revolving credit access", "Competitive rates", "Flexible draw periods"],
    amount: "$10K - $1M",
  },
  {
    icon: Building2,
    title: "SBA Financing",
    description:
      "Government-backed SBA loans with competitive rates and longer terms. Perfect for major investments and expansion.",
    features: ["Low interest rates", "Long repayment terms", "Government-backed"],
    amount: "$50K - $5M",
  },
  {
    icon: Truck,
    title: "Equipment Financing",
    description:
      "Finance new or used equipment with terms up to 7 years. Keep your cash flow healthy while upgrading your business.",
    features: ["Up to 100% financing", "Tax benefits", "Flexible terms"],
    amount: "$25K - $2M",
  },
  {
    icon: Factory,
    title: "Invoice Factoring",
    description:
      "Convert outstanding invoices into immediate cash. Get paid faster and improve your working capital position.",
    features: ["Same-day funding", "No debt on balance sheet", "Flexible terms"],
    amount: "$10K - $1M",
  },
  {
    icon: DollarSign,
    title: "Revenue-Based Financing",
    description:
      "Flexible funding with repayment terms that grow with your business. Perfect for companies with recurring revenue.",
    features: ["No fixed payments", "Scales with revenue", "Fast approval"],
    amount: "$25K - $5M",
  },
]

const industries = [
  { name: "Restaurants & Food Service", icon: Coffee },
  { name: "Retail & E-commerce", icon: ShoppingBag },
  { name: "Construction & Contractors", icon: Hammer },
  { name: "Healthcare & Medical", icon: Stethoscope },
  { name: "Manufacturing", icon: Factory },
  { name: "Transportation & Logistics", icon: Truck },
  { name: "Professional Services", icon: Building2 },
  { name: "Education & Training", icon: GraduationCap },
  { name: "Real Estate", icon: Home },
  { name: "Automotive", icon: Car },
  { name: "Travel & Hospitality", icon: Plane },
  { name: "Technology & Software", icon: Store },
]

export function Services() {
  return (
    <section
      id="services"
      className="py-32 lg:py-40 bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 relative overflow-hidden"
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_30%,rgba(16,185,129,0.05)_0%,transparent_50%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_70%,rgba(59,130,246,0.05)_0%,transparent_50%)]" />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="text-center mb-24">
          <h2 className="text-5xl lg:text-6xl font-bold mb-6 animate-fade-in-up">
            <span className="text-white">Funding Solutions</span>
            <br />
            <span className="bg-gradient-to-r from-emerald-400 to-blue-500 bg-clip-text text-transparent">
              Built for Your Business
            </span>
          </h2>
          <p className="text-xl text-slate-300 max-w-3xl mx-auto animate-fade-in-up leading-relaxed">
            Fast, flexible financing options designed to help your business grow. Get approved in 24 hours with
            competitive rates and personalized service.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-32">
          {services.map((service, index) => (
            <Card
              key={index}
              className="h-full bg-slate-900/50 border-slate-800 hover:border-slate-700 transition-all duration-500 group hover:shadow-xl hover:shadow-emerald-500/5 hover:-translate-y-1"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <CardHeader className="pb-6">
                <div className="flex items-center justify-between mb-8">
                  <div className="w-16 h-16 bg-gradient-to-br from-emerald-500/10 to-emerald-500/5 rounded-2xl flex items-center justify-center shadow-sm group-hover:shadow-md transition-all duration-300 group-hover:scale-110">
                    <service.icon className="h-8 w-8 text-emerald-400" />
                  </div>
                  <span className="text-sm font-bold text-emerald-400 bg-emerald-500/10 px-4 py-2 rounded-full border border-emerald-500/20">
                    {service.amount}
                  </span>
                </div>
                <CardTitle className="text-xl font-semibold mb-4 text-white group-hover:text-emerald-400 transition-colors duration-300">
                  {service.title}
                </CardTitle>
                <CardDescription className="text-base leading-relaxed text-slate-400">
                  {service.description}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-4">
                  {service.features.map((feature, featureIndex) => (
                    <li
                      key={featureIndex}
                      className="flex items-center text-sm text-slate-400 group-hover:text-slate-300 transition-colors duration-300"
                    >
                      <div className="w-2 h-2 bg-emerald-400 rounded-full mr-4 flex-shrink-0 group-hover:scale-125 transition-transform duration-300" />
                      <span className="font-medium">{feature}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center mb-20">
          <h3 className="text-4xl font-bold text-white mb-8 animate-fade-in-up">Serving Every Industry</h3>
          <p className="text-xl text-slate-300 mb-16 max-w-3xl mx-auto animate-fade-in-up leading-relaxed">
            We understand the unique challenges across diverse industries and provide tailored funding solutions
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-6">
          {industries.map((industry, index) => (
            <Card
              key={index}
              className="text-center p-8 bg-slate-900/50 border-slate-800 hover:border-slate-700 transition-all duration-300 group hover:-translate-y-1"
              style={{ animationDelay: `${index * 50}ms` }}
            >
              <div className="w-12 h-12 bg-gradient-to-br from-emerald-500/10 to-emerald-500/5 rounded-xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-all duration-300">
                <industry.icon className="h-6 w-6 text-emerald-400" />
              </div>
              <p className="text-sm font-semibold text-white text-balance leading-tight group-hover:text-emerald-400 transition-colors duration-300">
                {industry.name}
              </p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
