"use client"

import { Button } from "@/components/ui/button"
import { ArrowRight, Sparkles, Zap, Brain, TrendingUp } from "lucide-react"
import Link from "next/link"

export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-b from-background via-background to-background/95">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(124,200,70,0.05)_0%,transparent_50%)]" />
      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(124,200,70,0.03)_1px,transparent_1px),linear-gradient(to_bottom,rgba(124,200,70,0.03)_1px,transparent_1px)] bg-[size:4rem_4rem]" />

      {/* Animated AI particles */}
      <div className="absolute top-20 left-10 w-40 h-40 bg-primary/5 rounded-full blur-3xl animate-pulse" />
      <div className="absolute top-40 right-20 w-32 h-32 bg-primary/4 rounded-full blur-2xl animate-pulse [animation-delay:2s]" />
      <div className="absolute bottom-32 left-1/4 w-24 h-24 bg-primary/3 rounded-full blur-xl animate-pulse [animation-delay:4s]" />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-6xl mx-auto text-center">
          <div className="inline-flex items-center gap-3 px-8 py-4 rounded-full glass-card border border-primary/20 text-sm font-medium mb-16 animate-fade-in-scale hover:scale-105 transition-all duration-300 cursor-pointer group">
            <div className="flex items-center gap-2">
              <Brain className="w-4 h-4 text-primary animate-pulse" />
              <Sparkles className="w-4 h-4 text-primary animate-pulse [animation-delay:500ms]" />
            </div>
            <span className="text-foreground/80">AI-Powered Funding Platform • $15M+ Funded</span>
            <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform duration-300" />
          </div>

          <h1 className="text-display text-balance mb-10 animate-fade-in-up">
            <span className="block text-foreground/90 mb-2">AI-Powered Business Capital</span>
            <span className="block gradient-text font-light">Intelligent Funding in 24 Hours</span>
          </h1>

          <p className="text-body-large text-muted-foreground text-balance mb-16 max-w-4xl mx-auto animate-fade-in-up [animation-delay:200ms] leading-relaxed">
            Green Lane Funding leverages advanced artificial intelligence to analyze your business in real-time,
            providing instant funding decisions and personalized capital solutions. Our AI engine processes thousands of
            data points to deliver the perfect funding match for your business growth.
          </p>

          <div className="flex flex-col sm:flex-row gap-8 justify-center items-center mb-20 animate-fade-in-up [animation-delay:400ms]">
            <Link href="/calculate-offer">
              <Button
                size="lg"
                className="text-lg px-12 py-8 rounded-full shadow-lg hover:shadow-2xl transition-all duration-500 hover:scale-105 hover:-translate-y-2 bg-gradient-to-r from-primary via-primary to-primary/90 hover:from-primary/90 hover:via-primary hover:to-primary group relative overflow-hidden"
              >
                <span className="relative z-10 flex items-center">
                  Get AI-Powered Funding
                  <Zap className="ml-3 h-5 w-5 group-hover:translate-x-1 transition-transform duration-300" />
                </span>
                <div className="absolute inset-0 bg-gradient-to-r from-primary/80 to-primary opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              </Button>
            </Link>
            <Link href="/calculate-offer">
              <Button
                variant="outline"
                size="lg"
                className="text-lg px-12 py-8 rounded-full glass-card border-2 border-primary/20 hover:border-primary/40 hover:bg-primary/5 hover:scale-105 transition-all duration-500 hover:shadow-lg backdrop-blur-sm group bg-transparent"
              >
                <span className="group-hover:text-primary transition-colors duration-300">See Your AI Analysis</span>
              </Button>
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 max-w-5xl mx-auto animate-fade-in-up [animation-delay:600ms]">
            <div className="flex flex-col items-center gap-4 text-center group hover-lift-subtle p-6 rounded-2xl hover:bg-primary/2 transition-all duration-300">
              <div className="p-4 rounded-2xl bg-gradient-to-br from-primary/10 to-primary/5 group-hover:from-primary/20 group-hover:to-primary/10 transition-all duration-300">
                <Brain className="h-8 w-8 text-primary" />
              </div>
              <div>
                <h3 className="font-semibold text-foreground mb-1">AI-Instant Decisions</h3>
                <p className="text-sm text-muted-foreground">Real-time analysis & approval</p>
              </div>
            </div>
            <div className="flex flex-col items-center gap-4 text-center group hover-lift-subtle p-6 rounded-2xl hover:bg-primary/2 transition-all duration-300">
              <div className="p-4 rounded-2xl bg-gradient-to-br from-primary/10 to-primary/5 group-hover:from-primary/20 group-hover:to-primary/10 transition-all duration-300">
                <TrendingUp className="h-8 w-8 text-primary" />
              </div>
              <div>
                <h3 className="font-semibold text-foreground mb-1">$50M+ AI-Matched</h3>
                <p className="text-sm text-muted-foreground">Intelligent funding allocation</p>
              </div>
            </div>
            <div className="flex flex-col items-center gap-4 text-center group hover-lift-subtle p-6 rounded-2xl hover:bg-primary/2 transition-all duration-300">
              <div className="p-4 rounded-2xl bg-gradient-to-br from-primary/10 to-primary/5 group-hover:from-primary/20 group-hover:to-primary/10 transition-all duration-300">
                <Sparkles className="h-8 w-8 text-primary" />
              </div>
              <div>
                <h3 className="font-semibold text-foreground mb-1">Smart & Secure</h3>
                <p className="text-sm text-muted-foreground">AI-powered risk assessment</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
