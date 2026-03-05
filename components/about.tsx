import { Card, CardContent } from "@/components/ui/card"
import { Shield, Brain, Sparkles, Zap } from "lucide-react"

const values = [
  {
    icon: Brain,
    title: "AI-Powered Decisions",
    description:
      "Our advanced AI engine analyzes thousands of data points in real-time to deliver instant, intelligent funding decisions tailored to your business.",
  },
  {
    icon: Zap,
    title: "Lightning-Fast Processing",
    description:
      "Machine learning algorithms streamline the entire funding process, delivering approvals in as little as 24 hours with unprecedented accuracy.",
  },
  {
    icon: Shield,
    title: "Intelligent Risk Assessment",
    description:
      "AI-driven risk models ensure fair, transparent terms while our secure platform protects your data with enterprise-grade encryption.",
  },
]

const stats = [
  { number: "$50M+", label: "AI-Matched Funding" },
  { number: "1,000+", label: "Businesses Powered" },
  { number: "24 Hours", label: "AI Decision Time" },
  { number: "98%", label: "Accuracy Rate" },
]

export function About() {
  return (
    <section id="about" className="py-32 lg:py-40 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-background via-background to-muted/20" />
      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(74,144,226,0.03)_1px,transparent_1px),linear-gradient(to_bottom,rgba(74,144,226,0.03)_1px,transparent_1px)] bg-[size:3rem_3rem]" />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-32">
          {stats.map((stat, index) => (
            <div
              key={index}
              className="text-center group animate-fade-in-up"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="text-4xl md:text-5xl lg:text-6xl font-bold gradient-text mb-3 group-hover:scale-105 transition-transform duration-300">
                {stat.number}
              </div>
              <div className="text-muted-foreground text-sm font-medium tracking-wide">{stat.label}</div>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <div className="animate-fade-in-up" style={{ animationDelay: "200ms" }}>
            <div className="inline-flex items-center gap-2 px-6 py-3 rounded-full glass-card border border-primary/20 text-sm font-medium mb-8">
              <Brain className="h-4 w-4 text-primary animate-pulse" />
              <Sparkles className="h-4 w-4 text-primary animate-pulse [animation-delay:500ms]" />
              <span className="text-foreground/80">AI-Powered Platform</span>
            </div>
            <h2 className="text-headline mb-8 leading-tight">
              <span className="text-foreground/90">Intelligent Funding,</span>
              <span className="block gradient-text font-light">Powered by AI</span>
            </h2>
            <div className="space-y-6 text-body-large text-muted-foreground leading-relaxed">
              <p>
                Green Lane Funding leverages cutting-edge artificial intelligence to revolutionize business financing.
                Our AI engine processes real-time data, market trends, and business metrics to deliver personalized
                funding solutions with unprecedented speed and accuracy.
              </p>
              <p>
                Whether you need working capital, equipment financing, or a business line of credit, our intelligent
                platform analyzes your unique situation and matches you with optimal funding options in minutes, not
                days.
              </p>
            </div>

            <div className="mt-10 relative">
              <div className="absolute inset-0 bg-gradient-to-r from-primary/10 to-primary/5 rounded-2xl blur-xl" />
              <div className="relative glass-card border border-primary/20 rounded-2xl p-8">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 bg-gradient-to-br from-primary/20 to-primary/10 rounded-xl flex items-center justify-center">
                    <Brain className="h-5 w-5 text-primary" />
                  </div>
                  <h3 className="text-xl font-semibold text-primary">Why AI-Powered Funding?</h3>
                </div>
                <p className="text-muted-foreground leading-relaxed">
                  Our AI combines the speed of modern technology with the reliability of proven financial models, giving
                  you intelligent capital solutions that adapt to your business growth.
                </p>
              </div>
            </div>
          </div>

          <div className="space-y-6 animate-fade-in-up" style={{ animationDelay: "400ms" }}>
            {values.map((value, index) => (
              <div
                key={index}
                className="group animate-fade-in-up"
                style={{ animationDelay: `${600 + index * 100}ms` }}
              >
                <div className="relative">
                  <div className="absolute inset-0 bg-gradient-to-r from-primary/5 to-transparent rounded-2xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  <Card className="relative hover-lift-card border-0 glass-card">
                    <CardContent className="p-8">
                      <div className="flex items-start gap-6">
                        <div className="w-14 h-14 bg-gradient-to-br from-primary/20 to-primary/10 rounded-2xl flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-300">
                          <value.icon className="h-6 w-6 text-primary" />
                        </div>
                        <div>
                          <h3 className="text-xl font-semibold mb-3 group-hover:text-primary transition-colors duration-300">
                            {value.title}
                          </h3>
                          <p className="text-muted-foreground leading-relaxed">{value.description}</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
