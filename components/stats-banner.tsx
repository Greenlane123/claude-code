"use client"

const stats = [
  { value: "$50M+", label: "Total Funded" },
  { value: "2,500+", label: "Businesses Served" },
  { value: "24hrs", label: "Average Approval" },
  { value: "98%", label: "Approval Rate" },
]

export function StatsBanner() {
  return (
    <section className="py-16 bg-white border-y border-slate-100">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          {stats.map((stat, index) => (
            <div key={index} className="text-center">
              <div className="text-3xl lg:text-4xl font-bold text-slate-900 mb-1">{stat.value}</div>
              <div className="text-sm text-slate-500">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
