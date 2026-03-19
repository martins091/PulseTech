"use client"

import { TrendingUp, TrendingDown, Users, DollarSign, Activity, Eye } from "lucide-react"

const metrics = [
  { label: "Total Users", value: "24,521", change: "+12.5%", trend: "up", icon: Users },
  { label: "Revenue", value: "$142.8K", change: "+8.2%", trend: "up", icon: DollarSign },
  { label: "Active Sessions", value: "3,847", change: "-2.1%", trend: "down", icon: Activity },
  { label: "Page Views", value: "892K", change: "+23.1%", trend: "up", icon: Eye },
]

const chartData = [35, 45, 38, 52, 48, 62, 58, 72, 68, 78, 85, 92]

export function DashboardPreview() {
  return (
    <section className="relative py-24 md:py-32 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-card/20 to-background" />
      
      <div className="relative mx-auto max-w-7xl px-6">
        {/* Section Header */}
        <div className="text-center mb-16">
          <p className="text-sm font-medium text-primary mb-3">Dashboard Preview</p>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-balance mb-4">
            Experience the Power of Real-Time Analytics
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            See your data come alive with our intuitive dashboard interface.
          </p>
        </div>

        {/* Dashboard Preview */}
        <div className="relative rounded-2xl border border-border/50 bg-card/50 backdrop-blur-sm overflow-hidden shadow-2xl shadow-primary/5">
          {/* Browser Chrome */}
          <div className="flex items-center gap-2 px-4 py-3 border-b border-border/50 bg-muted/30">
            <div className="flex gap-1.5">
              <div className="w-3 h-3 rounded-full bg-destructive/60" />
              <div className="w-3 h-3 rounded-full bg-yellow-500/60" />
              <div className="w-3 h-3 rounded-full bg-green-500/60" />
            </div>
            <div className="flex-1 mx-4">
              <div className="max-w-md mx-auto h-6 rounded-md bg-muted/50 flex items-center justify-center text-xs text-muted-foreground">
                dashboard.pulsetech.io
              </div>
            </div>
          </div>

          {/* Dashboard Content */}
          <div className="p-6 md:p-8">
            {/* Metrics Grid */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
              {metrics.map((metric, index) => (
                <div
                  key={index}
                  className="p-4 rounded-xl border border-border/30 bg-background/50"
                >
                  <div className="flex items-center justify-between mb-3">
                    <metric.icon className="h-5 w-5 text-muted-foreground" />
                    <div className={`flex items-center gap-1 text-xs font-medium ${
                      metric.trend === "up" ? "text-green-400" : "text-red-400"
                    }`}>
                      {metric.trend === "up" ? (
                        <TrendingUp className="h-3 w-3" />
                      ) : (
                        <TrendingDown className="h-3 w-3" />
                      )}
                      {metric.change}
                    </div>
                  </div>
                  <div className="text-2xl font-bold mb-1">{metric.value}</div>
                  <div className="text-xs text-muted-foreground">{metric.label}</div>
                </div>
              ))}
            </div>

            {/* Chart Area */}
            <div className="p-6 rounded-xl border border-border/30 bg-background/50">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h3 className="font-semibold">Performance Overview</h3>
                  <p className="text-sm text-muted-foreground">Last 12 months</p>
                </div>
                <div className="flex gap-4">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-primary" />
                    <span className="text-xs text-muted-foreground">Users</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-accent" />
                    <span className="text-xs text-muted-foreground">Revenue</span>
                  </div>
                </div>
              </div>

              {/* Simple Bar Chart */}
              <div className="flex items-end gap-2 h-40">
                {chartData.map((value, index) => (
                  <div key={index} className="flex-1 flex flex-col items-center gap-2">
                    <div
                      className="w-full rounded-t bg-gradient-to-t from-primary to-primary/60 transition-all duration-500"
                      style={{ height: `${value}%` }}
                    />
                    <span className="text-xs text-muted-foreground">
                      {["J", "F", "M", "A", "M", "J", "J", "A", "S", "O", "N", "D"][index]}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Glow Effect */}
        <div className="absolute -bottom-20 left-1/2 -translate-x-1/2 w-2/3 h-40 bg-primary/20 blur-3xl rounded-full" />
      </div>
    </section>
  )
}
