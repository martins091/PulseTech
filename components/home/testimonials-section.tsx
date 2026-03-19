"use client"

import { Quote } from "lucide-react"

const testimonials = [
  {
    quote: "PulseTech transformed how we understand our customers. The real-time insights have been game-changing for our marketing strategy.",
    author: "Sarah Chen",
    role: "VP of Marketing",
    company: "TechCorp Inc.",
  },
  {
    quote: "The dashboard customization is incredible. We built exactly what we needed in minutes, not weeks. Our team productivity increased by 40%.",
    author: "Michael Rodriguez",
    role: "Head of Data",
    company: "DataFlow Systems",
  },
  {
    quote: "As an educational institution, we needed something that was both powerful and easy to use. PulseTech delivered on both fronts.",
    author: "Dr. Emily Watson",
    role: "Dean of Technology",
    company: "Stanford University",
  },
]

export function TestimonialsSection() {
  return (
    <section className="relative py-24 md:py-32 border-y border-border/30">
      <div className="mx-auto max-w-7xl px-6">
        {/* Section Header */}
        <div className="text-center mb-16">
          <p className="text-sm font-medium text-primary mb-3">Testimonials</p>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-balance mb-4">
            Trusted by Industry Leaders
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            See what our customers are saying about their experience with PulseTech.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="relative p-6 lg:p-8 rounded-2xl border border-border/50 bg-card/30 hover:border-primary/30 transition-colors"
            >
              {/* Quote Icon */}
              <Quote className="h-8 w-8 text-primary/30 mb-6" />

              {/* Quote Text */}
              <blockquote className="text-foreground leading-relaxed mb-6">
                {`"${testimonial.quote}"`}
              </blockquote>

              {/* Author */}
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary/30 to-accent/30 flex items-center justify-center text-lg font-semibold">
                  {testimonial.author.split(" ").map(n => n[0]).join("")}
                </div>
                <div>
                  <div className="font-semibold">{testimonial.author}</div>
                  <div className="text-sm text-muted-foreground">
                    {testimonial.role}, {testimonial.company}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
