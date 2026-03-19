"use client"

import { Activity, BarChart3, Bell, Shield, Zap, Database } from "lucide-react"
import Link from "next/link"
import { Button } from "@/components/ui/button"

const features = [
  {
    icon: Activity,
    title: "Real-Time Monitoring",
    description: "Track your metrics as they happen with sub-second latency. Never miss a critical event or anomaly.",
  },
  {
    icon: BarChart3,
    title: "Smart Dashboards",
    description: "Customizable dashboards that adapt to your needs. Visualize complex data with intuitive charts.",
  },
  {
    icon: Bell,
    title: "Intelligent Alerts",
    description: "AI-powered anomaly detection that learns your patterns and alerts you before issues escalate.",
  },
  {
    icon: Shield,
    title: "Enterprise Security",
    description: "SOC 2 Type II compliant with end-to-end encryption. Your data is always protected.",
  },
  {
    icon: Zap,
    title: "Lightning Fast",
    description: "Built for speed with edge computing. Query billions of data points in milliseconds.",
  },
  {
    icon: Database,
    title: "Unified Data Layer",
    description: "Connect all your data sources in one place. SQL, NoSQL, APIs, and streaming data.",
  },
]

export function FeaturesOverview() {
  return (
    <section className="relative py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6">
        {/* Section Header */}
        <div className="text-center mb-16">
          <p className="text-sm font-medium text-primary mb-3">What we do</p>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-balance mb-4">
            Our collection of tech services spans various needs
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-balance">
            Explore how we help businesses transform through data intelligence and real-time insights.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="group relative p-6 lg:p-8 rounded-2xl border border-border/50 bg-card/30 hover:bg-card/60 hover:border-primary/30 transition-all duration-300"
            >
              {/* Icon */}
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-primary/10 text-primary mb-5 group-hover:bg-primary/20 transition-colors">
                <feature.icon className="h-6 w-6" />
              </div>

              {/* Content */}
              <h3 className="text-lg font-semibold mb-3">{feature.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed mb-4">
                {feature.description}
              </p>

              {/* Link */}
              <Link 
                href="/features" 
                className="text-sm font-medium text-primary hover:text-primary/80 transition-colors"
              >
                .read more
              </Link>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-12">
          <Button variant="outline" className="border-border/50" asChild>
            <Link href="/features">View All Features</Link>
          </Button>
        </div>
      </div>
    </section>
  )
}
