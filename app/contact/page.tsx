"use client"

import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { useState } from "react"
import { Mail, Phone, MapPin, Clock, Send, CheckCircle2 } from "lucide-react"
import { FieldGroup, Field, FieldLabel } from "@/components/ui/field"

const contactInfo = [
  {
    icon: Mail,
    label: "Email",
    value: "hello@pulsetech.io",
    description: "We'll respond within 24 hours",
  },
  {
    icon: Phone,
    label: "Phone",
    value: "+1 (555) 123-4567",
    description: "Mon-Fri from 9am to 6pm PST",
  },
  {
    icon: MapPin,
    label: "Office",
    value: "San Francisco, CA",
    description: "123 Tech Street, Suite 400",
  },
  {
    icon: Clock,
    label: "Support Hours",
    value: "24/7 for Enterprise",
    description: "Standard: Mon-Fri 9am-6pm PST",
  },
]

const inquiryTypes = [
  "General Inquiry",
  "Sales",
  "Enterprise",
  "Support",
  "Partnership",
  "Press",
]

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false)
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    inquiryType: "General Inquiry",
    message: "",
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Simulate form submission
    setSubmitted(true)
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  return (
    <main className="min-h-screen">
      <Navigation />
      
      {/* Hero Section */}
      <section className="relative pt-32 pb-16 overflow-hidden">
        <div className="absolute inset-0 grid-background opacity-30" />
        <div className="absolute top-1/4 left-1/3 w-96 h-96 bg-primary/10 rounded-full blur-3xl" />
        
        <div className="relative mx-auto max-w-7xl px-6">
          <div className="text-center max-w-3xl mx-auto">
            <p className="text-sm font-medium text-primary mb-4">Contact</p>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight mb-6 text-balance">
              Let&apos;s Talk About Your Project
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Whether you have a question about features, pricing, or anything else, our team is ready to answer all your questions.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Info Cards */}
      <section className="py-12">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
            {contactInfo.map((info, index) => (
              <div
                key={index}
                className="p-6 rounded-2xl border border-border/50 bg-card/30 hover:border-primary/30 transition-colors"
              >
                <info.icon className="h-8 w-8 text-primary mb-4" />
                <h3 className="font-semibold mb-1">{info.label}</h3>
                <p className="text-foreground mb-1">{info.value}</p>
                <p className="text-xs text-muted-foreground">{info.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Form Section */}
      <section className="py-24 border-t border-border/30">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid lg:grid-cols-2 gap-16">
            {/* Form */}
            <div>
              <h2 className="text-2xl md:text-3xl font-bold mb-4">Send Us a Message</h2>
              <p className="text-muted-foreground mb-8">
                Fill out the form below and we&apos;ll get back to you as soon as possible.
              </p>

              {submitted ? (
                <div className="p-8 rounded-2xl border border-primary/50 bg-primary/5 text-center">
                  <CheckCircle2 className="h-16 w-16 text-primary mx-auto mb-4" />
                  <h3 className="text-xl font-bold mb-2">Message Sent!</h3>
                  <p className="text-muted-foreground">
                    Thanks for reaching out. We&apos;ll get back to you within 24 hours.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit}>
                  <FieldGroup>
                    <div className="grid md:grid-cols-2 gap-6">
                      <Field>
                        <FieldLabel htmlFor="name">Full Name</FieldLabel>
                        <Input
                          id="name"
                          name="name"
                          placeholder="John Doe"
                          value={formData.name}
                          onChange={handleChange}
                          required
                          className="bg-muted/50 border-border/50"
                        />
                      </Field>
                      <Field>
                        <FieldLabel htmlFor="email">Email Address</FieldLabel>
                        <Input
                          id="email"
                          name="email"
                          type="email"
                          placeholder="john@company.com"
                          value={formData.email}
                          onChange={handleChange}
                          required
                          className="bg-muted/50 border-border/50"
                        />
                      </Field>
                    </div>

                    <div className="grid md:grid-cols-2 gap-6">
                      <Field>
                        <FieldLabel htmlFor="company">Company</FieldLabel>
                        <Input
                          id="company"
                          name="company"
                          placeholder="Your Company"
                          value={formData.company}
                          onChange={handleChange}
                          className="bg-muted/50 border-border/50"
                        />
                      </Field>
                      <Field>
                        <FieldLabel htmlFor="inquiryType">Inquiry Type</FieldLabel>
                        <select
                          id="inquiryType"
                          name="inquiryType"
                          value={formData.inquiryType}
                          onChange={handleChange}
                          className="w-full h-10 rounded-lg border border-border/50 bg-muted/50 px-3 text-sm focus:outline-none focus:ring-2 focus:ring-ring"
                        >
                          {inquiryTypes.map((type) => (
                            <option key={type} value={type}>
                              {type}
                            </option>
                          ))}
                        </select>
                      </Field>
                    </div>

                    <Field>
                      <FieldLabel htmlFor="message">Message</FieldLabel>
                      <Textarea
                        id="message"
                        name="message"
                        placeholder="Tell us about your project or question..."
                        value={formData.message}
                        onChange={handleChange}
                        required
                        rows={6}
                        className="bg-muted/50 border-border/50 resize-none"
                      />
                    </Field>

                    <Button type="submit" size="lg" className="w-full bg-primary hover:bg-primary/90 h-12">
                      Send Message
                      <Send className="ml-2 h-4 w-4" />
                    </Button>
                  </FieldGroup>
                </form>
              )}
            </div>

            {/* Additional Info */}
            <div className="lg:pl-8">
              <div className="p-8 rounded-2xl border border-border/50 bg-card/30 mb-8">
                <h3 className="text-xl font-bold mb-4">Enterprise Inquiries</h3>
                <p className="text-muted-foreground mb-6 leading-relaxed">
                  Looking for a custom solution for your organization? Our enterprise team can help you design the perfect analytics stack.
                </p>
                <ul className="space-y-3">
                  {[
                    "Custom implementation",
                    "Dedicated account manager",
                    "SLA guarantees",
                    "On-premise deployment",
                    "Priority support",
                  ].map((item, index) => (
                    <li key={index} className="flex items-center gap-3 text-sm">
                      <CheckCircle2 className="h-4 w-4 text-primary" />
                      <span className="text-muted-foreground">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="p-8 rounded-2xl border border-primary/30 bg-primary/5">
                <h3 className="text-xl font-bold mb-4">Start Your Free Trial</h3>
                <p className="text-muted-foreground mb-6 leading-relaxed">
                  Not ready to talk yet? Try PulseTech free for 14 days. No credit card required.
                </p>
                <Button className="w-full bg-primary hover:bg-primary/90">
                  Start Free Trial
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
