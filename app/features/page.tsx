import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { 
  Activity, BarChart3, Bell, Shield, Zap, Database, 
  ArrowRight, LineChart, PieChart, Layers, Lock, 
  Globe, Cpu, RefreshCw, GitBranch, Code, Server
} from "lucide-react"

export const metadata = {
  title: "Features - PulseTech",
  description: "Explore the powerful features of PulseTech - real-time monitoring, smart dashboards, and intelligent analytics.",
}

const coreFeatures = [
  {
    icon: Activity,
    title: "Real-Time Monitoring",
    description: "Track your metrics as they happen with sub-second latency. Our streaming architecture ensures you never miss a critical event or anomaly in your data.",
    highlights: ["Sub-second latency", "Live data streams", "Custom metric tracking"],
  },
  {
    icon: BarChart3,
    title: "Smart Dashboards",
    description: "Customizable dashboards that adapt to your needs. Drag-and-drop interface with powerful visualization options for any data type.",
    highlights: ["Drag-and-drop builder", "100+ chart types", "Responsive design"],
  },
  {
    icon: Bell,
    title: "Intelligent Alerts",
    description: "AI-powered anomaly detection that learns your patterns. Get notified before issues escalate with smart threshold management.",
    highlights: ["AI anomaly detection", "Smart thresholds", "Multi-channel alerts"],
  },
  {
    icon: Shield,
    title: "Enterprise Security",
    description: "SOC 2 Type II compliant with end-to-end encryption. Role-based access control and audit logs keep your data protected.",
    highlights: ["SOC 2 Type II", "End-to-end encryption", "RBAC & audit logs"],
  },
  {
    icon: Zap,
    title: "Lightning Performance",
    description: "Built for speed with edge computing. Query billions of data points in milliseconds with our distributed query engine.",
    highlights: ["Edge computing", "Millisecond queries", "Global CDN"],
  },
  {
    icon: Database,
    title: "Unified Data Layer",
    description: "Connect all your data sources in one place. Native integrations with SQL, NoSQL, REST APIs, and streaming platforms.",
    highlights: ["150+ integrations", "Data transformation", "Schema management"],
  },
]

const additionalFeatures = [
  { icon: LineChart, title: "Advanced Analytics", description: "Complex queries and statistical analysis" },
  { icon: PieChart, title: "Custom Reports", description: "Automated reporting and PDF export" },
  { icon: Layers, title: "Data Pipelines", description: "ETL workflows and data transformation" },
  { icon: Lock, title: "SSO & SAML", description: "Enterprise authentication options" },
  { icon: Globe, title: "Multi-Region", description: "Deploy across global regions" },
  { icon: Cpu, title: "Machine Learning", description: "Built-in ML models and predictions" },
  { icon: RefreshCw, title: "Auto-Scaling", description: "Seamless scaling based on demand" },
  { icon: GitBranch, title: "Version Control", description: "Dashboard and config versioning" },
  { icon: Code, title: "API Access", description: "Full REST and GraphQL APIs" },
  { icon: Server, title: "On-Premise", description: "Self-hosted deployment option" },
]

export default function FeaturesPage() {
  return (
    <main className="min-h-screen">
      <Navigation />
      
      {/* Hero Section */}
      <section className="relative pt-32 pb-24 overflow-hidden">
        <div className="absolute inset-0 grid-background opacity-30" />
        <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-primary/10 rounded-full blur-3xl" />
        
        <div className="relative mx-auto max-w-7xl px-6">
          <div className="text-center max-w-3xl mx-auto">
            <p className="text-sm font-medium text-primary mb-4">Features</p>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight mb-6 text-balance">
              Everything You Need for Data Excellence
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed mb-8">
              Powerful features designed to help you collect, analyze, and act on your data in real-time. Built for teams of all sizes.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button size="lg" className="bg-primary hover:bg-primary/90 h-12 px-8" asChild>
                <Link href="/contact">
                  Start Free Trial
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
              <Button size="lg" variant="outline" className="h-12 px-8 border-border/50" asChild>
                <Link href="/pricing">View Pricing</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Core Features */}
      <section className="py-24 border-t border-border/30">
        <div className="mx-auto max-w-7xl px-6">
          <div className="text-center mb-16">
            <p className="text-sm font-medium text-primary mb-3">Core Platform</p>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Powerful Core Features</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              The foundation of PulseTech, designed for performance and reliability.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {coreFeatures.map((feature, index) => (
              <div
                key={index}
                className="group relative p-8 rounded-2xl border border-border/50 bg-card/30 hover:bg-card/60 hover:border-primary/30 transition-all duration-300"
              >
                <div className="inline-flex items-center justify-center w-14 h-14 rounded-xl bg-primary/10 text-primary mb-6 group-hover:bg-primary/20 transition-colors">
                  <feature.icon className="h-7 w-7" />
                </div>

                <h3 className="text-xl font-semibold mb-3">{feature.title}</h3>
                <p className="text-muted-foreground leading-relaxed mb-6">
                  {feature.description}
                </p>

                <ul className="space-y-2">
                  {feature.highlights.map((highlight, i) => (
                    <li key={i} className="flex items-center gap-2 text-sm">
                      <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                      <span className="text-muted-foreground">{highlight}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Additional Features Grid */}
      <section className="py-24 border-t border-border/30 bg-card/20">
        <div className="mx-auto max-w-7xl px-6">
          <div className="text-center mb-16">
            <p className="text-sm font-medium text-primary mb-3">More Capabilities</p>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">And Much More</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Additional features to supercharge your data operations.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
            {additionalFeatures.map((feature, index) => (
              <div
                key={index}
                className="p-5 rounded-xl border border-border/50 bg-background/50 hover:border-primary/30 transition-colors text-center"
              >
                <feature.icon className="h-6 w-6 text-primary mx-auto mb-3" />
                <h4 className="font-medium text-sm mb-1">{feature.title}</h4>
                <p className="text-xs text-muted-foreground">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 border-t border-border/30">
        <div className="mx-auto max-w-7xl px-6 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Ready to Get Started?</h2>
          <p className="text-lg text-muted-foreground mb-8 max-w-xl mx-auto">
            Experience the full power of PulseTech with a free 14-day trial.
          </p>
          <Button size="lg" className="bg-primary hover:bg-primary/90 h-12 px-8" asChild>
            <Link href="/contact">
              Start Your Free Trial
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </div>
      </section>

      <Footer />
    </main>
  )
}
