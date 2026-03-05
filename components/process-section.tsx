import { Card, CardContent } from "@/components/ui/card"
import { FileText, UserCheck, CheckCircle, Brain, Sparkles } from "lucide-react"

const steps = [
  {
    icon: FileText,
    title: "Quick AI Application",
    description: "Complete our intelligent form in 5 minutes. Our AI pre-qualifies you instantly based on your inputs.",
    time: "5 minutes",
  },
  {
    icon: Brain,
    title: "AI Analysis",
    description:
      "Our machine learning engine analyzes your business data, cash flow patterns, and market position in real-time.",
    time: "2-4 hours",
  },
  {
    icon: UserCheck,
    title: "Smart Review",
    description:
      "AI-assisted underwriting reviews your profile with intelligent risk assessment and personalized term optimization.",
    time: "12-24 hours",
  },
  {
    icon: CheckCircle,
    title: "Instant Funding",
    description:
      "Receive AI-optimized terms and funds deposited directly into your account with intelligent repayment scheduling.",
    time: "Same day",
  },
]

export function ProcessSection() {
  return (
    <section className="py-32 lg:py-40 bg-gradient-to-b from-muted/20 via-background to-background relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(74,144,226,0.03)_0%,transparent_50%)]" />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="text-center mb-24">
          <div className="inline-flex items-center gap-2 mb-8">
            <Brain className="w-6 h-6 text-primary animate-pulse" />
            <Sparkles className="w-6 h-6 text-primary animate-pulse [animation-delay:500ms]" />
          </div>
          <h2 className="text-display text-balance mb-10 animate-fade-in-up">
            <span className="text-foreground/90">AI-Powered Process,</span>
            <span className="block gradient-text font-light">Funding in 24 Hours</span>
          </h2>
          <p className="text-body-large text-muted-foreground text-balance max-w-4xl mx-auto animate-fade-in-up [animation-delay:200ms] leading-relaxed">
            Our intelligent platform streamlines every step with advanced AI, delivering capital faster than traditional
            lenders while maintaining the highest accuracy standards.
          </p>
        </div>

        <div className="relative">
          {/* Connection line for desktop */}
          <div className="hidden lg:block absolute top-16 left-1/2 transform -translate-x-1/2 w-full max-w-5xl h-0.5 bg-gradient-to-r from-transparent via-primary/30 to-transparent" />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {steps.map((step, index) => (
              <Card
                key={index}
                className="relative text-center p-8 hover-lift-card border-0 glass-card group animate-fade-in-up"
                style={{ animationDelay: `${index * 150}ms` }}
              >
                <div className="absolute -top-6 left-1/2 transform -translate-x-1/2 w-12 h-12 bg-gradient-to-br from-primary to-primary/80 text-primary-foreground rounded-full flex items-center justify-center text-lg font-bold shadow-lg group-hover:scale-110 transition-transform duration-300">
                  {index + 1}
                </div>
                <div className="absolute top-4 right-4 flex items-center gap-1 px-3 py-1 rounded-full bg-primary/10 border border-primary/20">
                  <Brain className="w-3 h-3 text-primary" />
                  <span className="text-xs font-medium text-primary">AI</span>
                </div>
                <CardContent className="pt-8">
                  <div className="w-16 h-16 bg-gradient-to-br from-primary/15 to-primary/5 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-sm group-hover:scale-110 transition-transform duration-300">
                    <step.icon className="h-8 w-8 text-primary" />
                  </div>
                  <h3 className="text-xl font-bold mb-4 group-hover:text-primary transition-colors duration-300">
                    {step.title}
                  </h3>
                  <p className="text-muted-foreground mb-6 leading-relaxed">{step.description}</p>
                  <div className="text-sm font-bold text-primary glass-card px-4 py-2 rounded-full inline-block border border-primary/20">
                    {step.time}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
