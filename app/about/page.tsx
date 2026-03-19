import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { ArrowRight, Target, Eye, Heart, Lightbulb, Users, Globe } from "lucide-react"

export const metadata = {
  title: "About - PulseTech",
  description: "Learn about PulseTech's mission to democratize data intelligence for organizations of all sizes.",
}

const values = [
  {
    icon: Target,
    title: "Mission-Driven",
    description: "We're committed to making data intelligence accessible to every organization, regardless of size or technical expertise.",
  },
  {
    icon: Eye,
    title: "Transparency",
    description: "We believe in open communication with our customers, partners, and team members. No hidden fees, no surprises.",
  },
  {
    icon: Heart,
    title: "Customer First",
    description: "Every decision we make starts with the question: How does this help our customers succeed?",
  },
  {
    icon: Lightbulb,
    title: "Innovation",
    description: "We're constantly pushing the boundaries of what's possible in data analytics and real-time intelligence.",
  },
]

const team = [
  {
    name: "Alexandra Chen",
    role: "CEO & Co-Founder",
    bio: "Former VP of Engineering at DataFlow. 15+ years in data infrastructure.",
  },
  {
    name: "Marcus Johnson",
    role: "CTO & Co-Founder",
    bio: "Ex-Google engineer. Built real-time systems serving billions of requests.",
  },
  {
    name: "Sarah Williams",
    role: "VP of Product",
    bio: "Previously led product at Stripe. Expert in B2B SaaS products.",
  },
  {
    name: "David Kim",
    role: "VP of Engineering",
    bio: "Former Principal Engineer at AWS. Specializes in distributed systems.",
  },
  {
    name: "Emily Rodriguez",
    role: "VP of Customer Success",
    bio: "Built CS teams at multiple unicorn startups. Customer obsessed.",
  },
  {
    name: "James Mitchell",
    role: "VP of Sales",
    bio: "20+ years in enterprise sales. Former Sales Director at Salesforce.",
  },
]

const milestones = [
  { year: "2019", event: "PulseTech founded in San Francisco" },
  { year: "2020", event: "Launched first product, raised $5M seed round" },
  { year: "2021", event: "Reached 100 enterprise customers" },
  { year: "2022", event: "Series A: $25M. Expanded to 150 employees" },
  { year: "2023", event: "SOC 2 Type II certification. 500+ customers" },
  { year: "2024", event: "Series B: $75M. Global expansion" },
]

const stats = [
  { value: "500+", label: "Customers" },
  { value: "150+", label: "Employees" },
  { value: "12", label: "Countries" },
  { value: "$105M", label: "Raised" },
]

export default function AboutPage() {
  return (
    <main className="min-h-screen">
      <Navigation />
      
      {/* Hero Section */}
      <section className="relative pt-32 pb-24 overflow-hidden">
        <div className="absolute inset-0 grid-background opacity-30" />
        <div className="absolute top-1/3 right-1/4 w-96 h-96 bg-primary/10 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 left-1/4 w-64 h-64 bg-accent/10 rounded-full blur-3xl" />
        
        <div className="relative mx-auto max-w-7xl px-6">
          <div className="max-w-3xl">
            <p className="text-sm font-medium text-primary mb-4">About Us</p>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight mb-6 text-balance">
              Where Deep Tech Meets Human Insight
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed mb-8">
              We are a collective of passionate technologists bound together by our deep tech knowledge, human-centric mindset, and a passion for using technology to drive business transformation.
            </p>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16 border-y border-border/30">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-3xl md:text-4xl font-bold text-primary mb-2">{stat.value}</div>
                <div className="text-sm text-muted-foreground">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission */}
      <section className="py-24">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <p className="text-sm font-medium text-primary mb-4">Our Mission</p>
              <h2 className="text-3xl md:text-4xl font-bold mb-6 text-balance">
                Democratizing Data Intelligence for Every Organization
              </h2>
              <p className="text-muted-foreground leading-relaxed mb-6">
                We believe that data-driven decision making shouldn't be reserved for companies with massive budgets and dedicated data teams. Our mission is to make powerful analytics accessible to organizations of all sizes.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                By combining cutting-edge technology with intuitive design, we're building tools that empower anyone to extract insights from their data - no PhD required.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="p-6 rounded-2xl border border-border/50 bg-card/30 flex flex-col items-center text-center">
                <Users className="h-10 w-10 text-primary mb-4" />
                <h3 className="font-semibold mb-2">User-Centric</h3>
                <p className="text-sm text-muted-foreground">Designed for humans, not data scientists</p>
              </div>
              <div className="p-6 rounded-2xl border border-border/50 bg-card/30 flex flex-col items-center text-center">
                <Globe className="h-10 w-10 text-accent mb-4" />
                <h3 className="font-semibold mb-2">Global Scale</h3>
                <p className="text-sm text-muted-foreground">Built to serve millions of users worldwide</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-24 border-t border-border/30 bg-card/20">
        <div className="mx-auto max-w-7xl px-6">
          <div className="text-center mb-16">
            <p className="text-sm font-medium text-primary mb-3">Our Values</p>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">What Drives Us</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Our core values guide every decision we make and every product we build.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, index) => (
              <div
                key={index}
                className="p-6 rounded-2xl border border-border/50 bg-background/50"
              >
                <value.icon className="h-10 w-10 text-primary mb-4" />
                <h3 className="font-semibold mb-2">{value.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-24 border-t border-border/30">
        <div className="mx-auto max-w-7xl px-6">
          <div className="text-center mb-16">
            <p className="text-sm font-medium text-primary mb-3">Leadership</p>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Meet Our Team</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Industry veterans united by a passion for data and innovation.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {team.map((member, index) => (
              <div
                key={index}
                className="p-6 rounded-2xl border border-border/50 bg-card/30 hover:border-primary/30 transition-colors"
              >
                <div className="w-16 h-16 rounded-full bg-gradient-to-br from-primary/30 to-accent/30 flex items-center justify-center text-2xl font-semibold mb-4">
                  {member.name.split(" ").map(n => n[0]).join("")}
                </div>
                <h3 className="font-semibold text-lg">{member.name}</h3>
                <p className="text-sm text-primary mb-2">{member.role}</p>
                <p className="text-sm text-muted-foreground">{member.bio}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-24 border-t border-border/30 bg-card/20">
        <div className="mx-auto max-w-4xl px-6">
          <div className="text-center mb-16">
            <p className="text-sm font-medium text-primary mb-3">Our Journey</p>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Company Timeline</h2>
          </div>

          <div className="relative">
            <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px bg-border/50" />
            
            <div className="space-y-8">
              {milestones.map((milestone, index) => (
                <div key={index} className="relative flex items-center gap-8 md:justify-center">
                  <div className={`flex items-center gap-4 md:w-1/2 ${index % 2 === 0 ? 'md:flex-row-reverse md:text-right' : ''}`}>
                    <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center text-primary-foreground text-xs font-bold z-10">
                      {milestone.year.slice(-2)}
                    </div>
                    <div className="flex-1 p-4 rounded-xl border border-border/50 bg-background/50">
                      <div className="text-sm font-semibold text-primary mb-1">{milestone.year}</div>
                      <p className="text-sm text-muted-foreground">{milestone.event}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 border-t border-border/30">
        <div className="mx-auto max-w-7xl px-6 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Want to Join Our Journey?</h2>
          <p className="text-lg text-muted-foreground mb-8 max-w-xl mx-auto">
            We're always looking for talented people to join our team.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button size="lg" className="bg-primary hover:bg-primary/90 h-12 px-8" asChild>
              <Link href="/contact">
                View Open Positions
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
            <Button size="lg" variant="outline" className="h-12 px-8 border-border/50" asChild>
              <Link href="/contact">Contact Us</Link>
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
