"use client"

import { Button } from "@/components/ui/button"
import { ArrowRight, CheckCircle2, TrendingUp, Shield, Zap } from "lucide-react"
import Link from "next/link"

export function HeroSplit() {
  return (
    <section className="relative overflow-hidden bg-slate-950">
      {/* Subtle gradient background */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,rgba(16,185,129,0.12)_0%,transparent_50%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_right,rgba(59,130,246,0.08)_0%,transparent_50%)]" />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center min-h-[calc(100vh-5rem)] py-16 lg:py-24">
          {/* Left - Content */}
          <div className="space-y-8">
            <div className="inline-flex items-center gap-2 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 px-4 py-2 rounded-full text-sm font-medium">
              <Zap className="h-4 w-4" />
              Fast. Flexible. Funded.
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-[1.1] tracking-tight">
              <span className="text-white">Business Capital</span>
              <br />
              <span className="text-emerald-400">In 24 Hours</span>
            </h1>

            <p className="text-lg text-slate-400 leading-relaxed max-w-lg">
              Get the working capital your business needs to grow. Fast approvals, competitive rates, and funding from $10K to $5M.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <Link href="/calculate-offer">
                <Button
                  size="lg"
                  className="bg-emerald-500 hover:bg-emerald-600 text-white px-8 py-6 text-base rounded-xl group w-full sm:w-auto"
                >
                  Get Your Offer
                  <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                </Button>
              </Link>
              <Link href="/about">
                <Button
                  size="lg"
                  variant="outline"
                  className="border-slate-700 text-white hover:bg-slate-800 px-8 py-6 text-base rounded-xl bg-transparent w-full sm:w-auto"
                >
                  Learn More
                </Button>
              </Link>
            </div>

            {/* Trust indicators */}
            <div className="flex flex-wrap items-center gap-6 pt-4 text-sm text-slate-500">
              <div className="flex items-center gap-2">
                <Shield className="h-4 w-4 text-emerald-500" />
                <span>Bank-level security</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-emerald-500" />
                <span>No upfront fees</span>
              </div>
              <div className="flex items-center gap-2">
                <TrendingUp className="h-4 w-4 text-emerald-500" />
                <span>98% approval rate</span>
              </div>
            </div>
          </div>

          {/* Right - Stats Card */}
          <div className="relative">
            <div className="bg-slate-900/80 backdrop-blur border border-slate-800 rounded-2xl p-8 space-y-6">
              <div className="flex items-center justify-between pb-6 border-b border-slate-800">
                <h3 className="text-xl font-semibold text-white">Quick Overview</h3>
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse" />
                  <span className="text-xs text-emerald-400 font-medium">Live</span>
                </div>
              </div>

              <div className="space-y-4">
                {[
                  { label: "Funded to Date", value: "$50M+", sub: "Across 2,500+ businesses" },
                  { label: "Average Approval Time", value: "24 Hours", sub: "Most approvals same day" },
                  { label: "Funding Range", value: "$10K - $5M", sub: "Flexible terms available" },
                ].map((item, i) => (
                  <div key={i} className="flex items-center justify-between p-4 bg-slate-800/50 rounded-xl">
                    <div>
                      <div className="text-sm text-slate-400">{item.label}</div>
                      <div className="text-lg font-semibold text-white">{item.value}</div>
                    </div>
                    <div className="text-xs text-slate-500 text-right max-w-[120px]">{item.sub}</div>
                  </div>
                ))}
              </div>

              <Link href="/calculate-offer" className="block">
                <Button className="w-full bg-emerald-500 hover:bg-emerald-600 text-white py-6 rounded-xl text-base group">
                  Check Your Eligibility
                  <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
