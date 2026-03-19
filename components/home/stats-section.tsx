"use client"

const stats = [
  { value: "99.9%", label: "Uptime SLA", description: "Enterprise-grade reliability" },
  { value: "500M+", label: "Data Points", description: "Processed daily" },
  { value: "150+", label: "Integrations", description: "Connect everything" },
  { value: "<50ms", label: "Latency", description: "Real-time updates" },
]

export function StatsSection() {
  return (
    <section className="relative py-24 border-y border-border/30">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12">
          {stats.map((stat, index) => (
            <div key={index} className="text-center">
              <div className="text-3xl md:text-4xl lg:text-5xl font-bold text-primary mb-2">
                {stat.value}
              </div>
              <div className="text-sm md:text-base font-medium text-foreground mb-1">
                {stat.label}
              </div>
              <div className="text-xs md:text-sm text-muted-foreground">
                {stat.description}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
