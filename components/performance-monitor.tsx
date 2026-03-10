"use client"

import { useEffect } from "react"

export function PerformanceMonitor() {
  useEffect(() => {
    if (typeof window !== "undefined") {
      // Monitor Core Web Vitals
      const observer = new PerformanceObserver((list) => {
        for (const entry of list.getEntries()) {
          const metricName = entry.name
          const value = Math.round(entry.value)

          // Log performance metrics for monitoring
          console.log(`[Performance] ${metricName}: ${value}ms`)

          // Send to analytics if available
          if (typeof window.gtag !== "undefined") {
            window.gtag("event", metricName, {
              event_category: "Web Vitals",
              value: value,
              non_interaction: true,
            })
          }
        }
      })

      // Observe various performance metrics
      try {
        observer.observe({ entryTypes: ["measure", "navigation", "paint"] })
      } catch (error) {
        console.warn("[Performance] Observer not supported:", error)
      }

      // Monitor resource loading
      const resourceObserver = new PerformanceObserver((list) => {
        for (const entry of list.getEntries()) {
          if (entry.duration > 1000) {
            // Log slow resources
            console.warn(`[Performance] Slow resource: ${entry.name} (${Math.round(entry.duration)}ms)`)
          }
        }
      })

      try {
        resourceObserver.observe({ entryTypes: ["resource"] })
      } catch (error) {
        console.warn("[Performance] Resource observer not supported:", error)
      }

      // Cleanup observers
      return () => {
        observer.disconnect()
        resourceObserver.disconnect()
      }
    }
  }, [])

  return null
}
