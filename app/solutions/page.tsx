import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { 
  Building2, GraduationCap, Building, Hospital,
  ArrowRight, CheckCircle2, TrendingUp, Users, BarChart3
} from "lucide-react"

export const metadata = {
  title: "Solutions - PulseTech",
  description: "Industry-specific solutions for businesses, education, healthcare, and government organizations.",
}

const solutions = [
  {
    icon: Building2,
    title: "Enterprise Business",
    subtitle: "For large organizations",
    description: "Comprehensive analytics for enterprise-scale operations. Monitor KPIs, track performance, and make data-driven decisions across your entire organization.",
    features: [
      "Multi-department dashboards",
      "Executive reporting suite",
      "Custom metric tracking",
      "Role-based access control",
      "API integrations",
      "24/7 dedicated support",
    ],
    stats: [
      { value: "40%", label: "Faster insights" },
      { value: "60%", label: "Cost reduction" },
      { value: "99.9%", label: "Uptime" },
    ],
    color: "primary",
  },
  {
    icon: GraduationCap,
    title: "Education",
    subtitle: "For schools & universities",
    description: "Track student performance, enrollment trends, and institutional metrics. Empower educators with real-time insights to improve outcomes.",
    features: [
      "Student performance tracking",
      "Enrollment analytics",
      "Attendance monitoring",
      "Grade distribution analysis",
      "Faculty productivity metrics",
      "Compliance reporting",
    ],
    stats: [
      { value: "35%", label: "Better retention" },
      { value: "50%", label: "Time saved" },
      { value: "2x", label: "Engagement" },
    ],
    color: "accent",
  },
  {
    icon: Building,
    title: "Government",
    subtitle: "For public sector",
    description: "Secure, compliant analytics for government agencies. Track public services, citizen engagement, and operational efficiency.",
    features: [
      "FedRAMP compliant",
      "Citizen service metrics",
      "Budget tracking",
      "Inter-agency reporting",
      "Public transparency tools",
      "Audit trail logging",
    ],
    stats: [
      { value: "80%", label: "Faster reporting" },
      { value: "45%", label: "Cost savings" },
      { value: "100%", label: "Compliance" },
    ],
    color: "primary",
  },
  {
    icon: Hospital,
    title: "Healthcare",
    subtitle: "For medical organizations",
    description: "HIPAA-compliant analytics for healthcare providers. Monitor patient outcomes, operational efficiency, and resource utilization.",
    features: [
      "HIPAA compliant",
      "Patient outcome tracking",
      "Resource utilization",
      "Wait time analytics",
      "Staff scheduling insights",
      "Quality metrics",
    ],
    stats: [
      { value: "25%", label: "Better outcomes" },
      { value: "30%", label: "Efficiency gain" },
      { value: "HIPAA", label: "Compliant" },
    ],
    color: "accent",
  },
]

const useCases = [
  {
    icon: TrendingUp,
    title: "Performance Monitoring",
    description: "Real-time tracking of key metrics across all departments and functions.",
  },
  {
    icon: Users,
    title: "Customer Analytics",
    description: "Deep insights into customer behavior, preferences, and lifetime value.",
  },
  {
    icon: BarChart3,
    title: "Operational Intelligence",
    description: "Optimize operations with data-driven insights and predictive analytics.",
  },
]

export default function SolutionsPage() {
  return (
    <main className="min-h-screen">
      <Navigation />
      
      {/* Hero Section */}
      <section className="relative pt-32 pb-24 overflow-hidden">
        <div className="absolute inset-0 grid-background opacity-30" />
        <div className="absolute top-1/3 left-1/4 w-96 h-96 bg-accent/10 rounded-full blur-3xl" />
        
        <div className="relative mx-auto max-w-7xl px-6">
          <div className="text-center max-w-3xl mx-auto">
            <p className="text-sm font-medium text-primary mb-4">Solutions</p>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight mb-6 text-balance">
              Tailored Solutions for Every Industry
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed mb-8">
              From enterprise businesses to educational institutions, we provide industry-specific analytics solutions that address your unique challenges.
            </p>
          </div>
        </div>
      </section>

      {/* Solutions Grid */}
      <section className="py-24 border-t border-border/30">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid lg:grid-cols-2 gap-8">
            {solutions.map((solution, index) => (
              <div
                key={index}
                className="relative p-8 lg:p-10 rounded-2xl border border-border/50 bg-card/30 hover:border-primary/30 transition-all duration-300"
              >
                {/* Header */}
                <div className="flex items-start gap-4 mb-6">
                  <div className={`inline-flex items-center justify-center w-14 h-14 rounded-xl ${
                    solution.color === "primary" ? "bg-primary/10 text-primary" : "bg-accent/10 text-accent"
                  }`}>
                    <solution.icon className="h-7 w-7" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold">{solution.title}</h3>
                    <p className="text-sm text-muted-foreground">{solution.subtitle}</p>
                  </div>
                </div>

                {/* Description */}
                <p className="text-muted-foreground leading-relaxed mb-6">
                  {solution.description}
                </p>

                {/* Stats */}
                <div className="grid grid-cols-3 gap-4 mb-6 p-4 rounded-xl bg-background/50 border border-border/30">
                  {solution.stats.map((stat, i) => (
                    <div key={i} className="text-center">
                      <div className={`text-xl font-bold ${
                        solution.color === "primary" ? "text-primary" : "text-accent"
                      }`}>
                        {stat.value}
                      </div>
                      <div className="text-xs text-muted-foreground">{stat.label}</div>
                    </div>
                  ))}
                </div>

                {/* Features */}
                <div className="grid grid-cols-2 gap-2 mb-6">
                  {solution.features.map((feature, i) => (
                    <div key={i} className="flex items-center gap-2 text-sm">
                      <CheckCircle2 className={`h-4 w-4 ${
                        solution.color === "primary" ? "text-primary" : "text-accent"
                      }`} />
                      <span className="text-muted-foreground">{feature}</span>
                    </div>
                  ))}
                </div>

                {/* CTA */}
                <Button variant="outline" className="w-full border-border/50" asChild>
                  <Link href="/contact">
                    Learn More
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Use Cases */}
      <section className="py-24 border-t border-border/30 bg-card/20">
        <div className="mx-auto max-w-7xl px-6">
          <div className="text-center mb-16">
            <p className="text-sm font-medium text-primary mb-3">Use Cases</p>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Common Applications</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              See how organizations across industries use PulseTech.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {useCases.map((useCase, index) => (
              <div
                key={index}
                className="p-8 rounded-2xl border border-border/50 bg-background/50 text-center"
              >
                <div className="inline-flex items-center justify-center w-14 h-14 rounded-xl bg-primary/10 text-primary mx-auto mb-6">
                  <useCase.icon className="h-7 w-7" />
                </div>
                <h3 className="text-xl font-semibold mb-3">{useCase.title}</h3>
                <p className="text-muted-foreground">{useCase.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 border-t border-border/30">
        <div className="mx-auto max-w-7xl px-6 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Not Sure Which Solution is Right for You?
          </h2>
          <p className="text-lg text-muted-foreground mb-8 max-w-xl mx-auto">
            Our team will help you find the perfect fit for your organization.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button size="lg" className="bg-primary hover:bg-primary/90 h-12 px-8" asChild>
              <Link href="/contact">
                Talk to an Expert
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
            <Button size="lg" variant="outline" className="h-12 px-8 border-border/50" asChild>
              <Link href="/pricing">View Pricing</Link>
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
