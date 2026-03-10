"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Brain, TrendingUp, Zap, DollarSign, BarChart3, Activity } from "lucide-react"

export function AIDashboardPreview() {
  return (
    <section className="py-32 lg:py-40 bg-gradient-to-b from-background to-muted/20 relative overflow-hidden">
      <div className="absolute inset-0 tech-grid opacity-30" />
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-accent/5" />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-20">
          <div className="inline-flex items-center gap-2 mb-8 ai-glow px-6 py-3 rounded-full bg-primary/10 border border-primary/20">
            <Brain className="w-5 h-5 text-primary animate-pulse" />
            <span className="text-sm font-semibold text-primary">AI-Powered Dashboard</span>
          </div>
          <h2 className="text-display text-balance mb-8">
            <span className="text-foreground/90">Real-Time Intelligence,</span>
            <span className="block gradient-text font-light">At Your Fingertips</span>
          </h2>
          <p className="text-body-large text-muted-foreground text-balance max-w-3xl mx-auto leading-relaxed">
            Monitor your funding, track performance, and receive AI-powered insights through our intelligent dashboard
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
          <Card className="glass-card border-primary/20 hover-lift-card group">
            <CardHeader>
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary/20 to-primary/10 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                <Brain className="w-6 h-6 text-primary" />
              </div>
              <CardTitle className="text-lg">AI Credit Analysis</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Credit Score</span>
                  <span className="text-2xl font-bold text-primary">750</span>
                </div>
                <div className="h-2 bg-muted rounded-full overflow-hidden">
                  <div className="h-full w-3/4 bg-gradient-to-r from-primary to-accent rounded-full animate-pulse" />
                </div>
                <p className="text-xs text-muted-foreground">AI predicts 15% improvement potential</p>
              </div>
            </CardContent>
          </Card>

          <Card className="glass-card border-accent/20 hover-lift-card group">
            <CardHeader>
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-accent/20 to-accent/10 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                <TrendingUp className="w-6 h-6 text-accent" />
              </div>
              <CardTitle className="text-lg">Growth Forecast</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Next Quarter</span>
                  <span className="text-2xl font-bold text-accent">+32%</span>
                </div>
                <div className="flex gap-1 h-20 items-end">
                  {[40, 55, 45, 70, 60, 85, 75].map((height, i) => (
                    <div
                      key={i}
                      className="flex-1 bg-gradient-to-t from-accent to-accent/50 rounded-t"
                      style={{ height: `${height}%` }}
                    />
                  ))}
                </div>
                <p className="text-xs text-muted-foreground">ML-powered revenue projection</p>
              </div>
            </CardContent>
          </Card>

          <Card className="glass-card border-secondary/20 hover-lift-card group">
            <CardHeader>
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-secondary/20 to-secondary/10 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                <Zap className="w-6 h-6 text-secondary" />
              </div>
              <CardTitle className="text-lg">Instant Funding</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Available Now</span>
                  <span className="text-2xl font-bold text-secondary">$250K</span>
                </div>
                <div className="space-y-2">
                  <div className="flex justify-between text-xs">
                    <span className="text-muted-foreground">Processing</span>
                    <span className="text-secondary font-semibold">0.3s</span>
                  </div>
                  <div className="flex justify-between text-xs">
                    <span className="text-muted-foreground">Approval Rate</span>
                    <span className="text-secondary font-semibold">98.5%</span>
                  </div>
                </div>
                <p className="text-xs text-muted-foreground">AI-optimized approval speed</p>
              </div>
            </CardContent>
          </Card>

          <Card className="glass-card border-primary/20 hover-lift-card group md:col-span-2">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary/20 to-primary/10 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                    <BarChart3 className="w-6 h-6 text-primary" />
                  </div>
                  <CardTitle className="text-lg">Cash Flow Intelligence</CardTitle>
                </div>
                <Activity className="w-5 h-5 text-primary animate-pulse" />
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                <div className="grid grid-cols-3 gap-4">
                  <div>
                    <p className="text-xs text-muted-foreground mb-1">Inflow</p>
                    <p className="text-xl font-bold text-primary">$125K</p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground mb-1">Outflow</p>
                    <p className="text-xl font-bold text-accent">$89K</p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground mb-1">Net</p>
                    <p className="text-xl font-bold text-secondary">+$36K</p>
                  </div>
                </div>
                <div className="h-32 flex items-end gap-2">
                  {[65, 70, 55, 80, 75, 90, 85, 95, 88, 92, 87, 98].map((height, i) => (
                    <div key={i} className="flex-1 flex flex-col gap-1">
                      <div
                        className="bg-gradient-to-t from-primary to-primary/50 rounded-t transition-all duration-300 hover:from-primary/80"
                        style={{ height: `${height}%` }}
                      />
                    </div>
                  ))}
                </div>
                <p className="text-xs text-muted-foreground">AI analyzes patterns to optimize your cash flow</p>
              </div>
            </CardContent>
          </Card>

          <Card className="glass-card border-accent/20 hover-lift-card group">
            <CardHeader>
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-accent/20 to-accent/10 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                <DollarSign className="w-6 h-6 text-accent" />
              </div>
              <CardTitle className="text-lg">Smart Recommendations</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div className="p-3 rounded-lg bg-primary/5 border border-primary/10">
                  <p className="text-sm font-medium text-foreground mb-1">Optimize Repayment</p>
                  <p className="text-xs text-muted-foreground">Save $2.4K this quarter</p>
                </div>
                <div className="p-3 rounded-lg bg-accent/5 border border-accent/10">
                  <p className="text-sm font-medium text-foreground mb-1">Expand Credit Line</p>
                  <p className="text-xs text-muted-foreground">Qualify for +$50K</p>
                </div>
                <p className="text-xs text-muted-foreground">AI-generated insights updated daily</p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}
