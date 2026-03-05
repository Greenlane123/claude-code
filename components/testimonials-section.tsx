import { Card, CardContent } from "@/components/ui/card"
import { Star, Quote } from "lucide-react"

const testimonials = [
  {
    name: "Sarah Chen",
    company: "Metro Restaurant Group",
    industry: "Food Service",
    content:
      "Green Lane Funding helped us expand to three new locations with their merchant cash advance. The process was incredibly fast and the terms worked perfectly with our cash flow.",
    rating: 5,
    amount: "$150K",
  },
  {
    name: "Mike Rodriguez",
    company: "Rodriguez Construction",
    industry: "Construction",
    content:
      "When we needed equipment financing for new machinery, Green Lane delivered. Same-day approval and competitive rates helped us win a major contract.",
    rating: 5,
    amount: "$75K",
  },
  {
    name: "Jennifer Walsh",
    company: "Walsh Medical Supply",
    industry: "Healthcare",
    content:
      "The business line of credit from Green Lane has been a game-changer. We can manage inventory fluctuations and seize opportunities without cash flow stress.",
    rating: 5,
    amount: "$200K",
  },
]

export function TestimonialsSection() {
  return (
    <section className="py-24 lg:py-32 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-muted/30 via-background to-background" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(120,119,198,0.1),transparent_50%)]" />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="text-center mb-20 animate-fade-in-up">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-8">
            <Star className="h-4 w-4" />
            Client Success Stories
          </div>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-balance mb-8 leading-tight">
            Success Stories from
            <span className="text-primary block bg-gradient-to-r from-primary to-primary/70 bg-clip-text text-transparent">
              Real Businesses
            </span>
          </h2>
          <p className="text-xl text-muted-foreground text-balance max-w-3xl mx-auto leading-relaxed">
            See how Green Lane Funding has helped businesses like yours achieve their growth goals.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div key={index} className="group animate-fade-in-up" style={{ animationDelay: `${index * 150}ms` }}>
              <div className="relative h-full">
                <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent rounded-3xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <Card className="relative h-full hover:shadow-2xl transition-all duration-500 group-hover:-translate-y-2 bg-background/80 backdrop-blur-sm border-0 shadow-lg">
                  <CardContent className="p-8">
                    <div className="flex items-center mb-6">
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <Star key={i} className="h-5 w-5 fill-yellow-400 text-yellow-400 mr-1" />
                      ))}
                    </div>

                    <div className="relative mb-8">
                      <Quote className="h-12 w-12 text-primary/20 absolute -top-2 -left-2" />
                      <p className="text-muted-foreground leading-relaxed text-lg pl-8 italic">
                        "{testimonial.content}"
                      </p>
                    </div>

                    <div className="border-t border-muted/30 pt-6">
                      <div className="flex justify-between items-start">
                        <div>
                          <p className="font-semibold text-lg">{testimonial.name}</p>
                          <p className="text-sm text-muted-foreground font-medium">{testimonial.company}</p>
                          <p className="text-xs text-muted-foreground uppercase tracking-wide mt-1">
                            {testimonial.industry}
                          </p>
                        </div>
                        <div className="text-right">
                          <div className="bg-primary/10 rounded-lg px-3 py-2">
                            <p className="text-lg font-bold text-primary">{testimonial.amount}</p>
                            <p className="text-xs text-muted-foreground uppercase tracking-wide">Funded</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
