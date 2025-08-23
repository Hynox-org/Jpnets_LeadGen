"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { useToast } from "@/hooks/use-toast"

export function EnquiryForm() {
  const [formData, setFormData] = useState({
    name: "",
    city: "",
    phone: "",
    comment: "",
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const { toast } = useToast()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    // Client-side validation
    if (!formData.name.trim()) {
      toast({
        title: "Error",
        description: "Name is required",
        variant: "destructive",
      })
      return
    }

    if (!formData.city.trim()) {
      toast({
        title: "Error",
        description: "City is required",
        variant: "destructive",
      })
      return
    }

    if (!formData.phone.trim() || !/^\d{10}$/.test(formData.phone.replace(/\D/g, ""))) {
      toast({
        title: "Error",
        description: "Please enter a valid 10-digit phone number",
        variant: "destructive",
      })
      return
    }

    if (!formData.comment.trim()) {
      toast({
        title: "Error",
        description: "Comment is required",
        variant: "destructive",
      })
      return
    }

    setIsSubmitting(true)

    // Simulate form submission
    setTimeout(() => {
      toast({
        title: "Success!",
        description: "Thanks! We'll contact you soon.",
      })
      setFormData({ name: "", city: "", phone: "", comment: "" })
      setIsSubmitting(false)
    }, 1000)
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }))
  }

  return (
    <Card className="w-full max-w-2xl bg-card border-2 border-border shadow-2xl animate-slide-in-up animate-delay-300 hover:shadow-3xl transition-all duration-300 mx-2 sm:mx-4 lg:mx-0">
      <CardHeader className="text-center pb-3 sm:pb-4 md:pb-6 px-3 sm:px-4 md:px-8">
        <CardTitle className="text-lg sm:text-xl md:text-2xl font-bold text-foreground mb-1 sm:mb-2">
          Get In Touch
        </CardTitle>
        <p className="text-xs sm:text-sm md:text-base text-muted-foreground">
          Fill out the form below and we'll get back to you soon
        </p>
      </CardHeader>
      <CardContent className="p-3 sm:p-4 md:p-6 lg:p-8">
        <form onSubmit={handleSubmit} className="space-y-3 sm:space-y-4 md:space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 md:gap-6">
            <div className="space-y-1 sm:space-y-2">
              <label className="text-xs sm:text-sm font-medium text-foreground">Full Name *</label>
              <Input
                type="text"
                name="name"
                placeholder="Enter your full name"
                value={formData.name}
                onChange={handleChange}
                required
                className="bg-input border-2 border-border focus:ring-2 focus:border-opacity-50 transition-all duration-200 h-9 sm:h-10 md:h-12 text-xs sm:text-sm md:text-base px-2 sm:px-3"
                style={
                  {
                    "--tw-ring-color": "var(--hx-blue)",
                  } as React.CSSProperties
                }
                onFocus={(e) => {
                  e.target.style.borderColor = "var(--hx-blue)"
                }}
                onBlur={(e) => {
                  e.target.style.borderColor = ""
                }}
              />
            </div>
            <div className="space-y-1 sm:space-y-2">
              <label className="text-xs sm:text-sm font-medium text-foreground">City *</label>
              <Input
                type="text"
                name="city"
                placeholder="Enter your city"
                value={formData.city}
                onChange={handleChange}
                required
                className="bg-input border-2 border-border focus:ring-2 focus:border-opacity-50 transition-all duration-200 h-9 sm:h-10 md:h-12 text-xs sm:text-sm md:text-base px-2 sm:px-3"
                style={
                  {
                    "--tw-ring-color": "var(--hx-red)",
                  } as React.CSSProperties
                }
                onFocus={(e) => {
                  e.target.style.borderColor = "var(--hx-red)"
                }}
                onBlur={(e) => {
                  e.target.style.borderColor = ""
                }}
              />
            </div>
          </div>
          <div className="space-y-1 sm:space-y-2">
            <label className="text-xs sm:text-sm font-medium text-foreground">Phone Number *</label>
            <Input
              type="tel"
              name="phone"
              placeholder="Enter your 10-digit phone number"
              value={formData.phone}
              onChange={handleChange}
              required
              className="bg-input border-2 border-border focus:ring-2 focus:border-opacity-50 transition-all duration-200 h-9 sm:h-10 md:h-12 text-xs sm:text-sm md:text-base px-2 sm:px-3"
              style={
                {
                  "--tw-ring-color": "var(--hx-green)",
                } as React.CSSProperties
              }
              onFocus={(e) => {
                e.target.style.borderColor = "var(--hx-green)"
              }}
              onBlur={(e) => {
                e.target.style.borderColor = ""
              }}
            />
          </div>
          <div className="space-y-1 sm:space-y-2">
            <label className="text-xs sm:text-sm font-medium text-foreground">Message *</label>
            <Textarea
              name="comment"
              placeholder="Tell us about your requirements or questions..."
              value={formData.comment}
              onChange={handleChange}
              required
              rows={3}
              className="bg-input border-2 border-border focus:ring-2 focus:border-opacity-50 transition-all duration-200 resize-none text-xs sm:text-sm md:text-base px-2 sm:px-3 py-2"
              style={
                {
                  "--tw-ring-color": "var(--hx-yellow)",
                } as React.CSSProperties
              }
              onFocus={(e) => {
                e.target.style.borderColor = "var(--hx-yellow)"
              }}
              onBlur={(e) => {
                e.target.style.borderColor = ""
              }}
            />
          </div>
          <Button
            type="submit"
            disabled={isSubmitting}
            className="w-full bg-accent hover:bg-accent/90 text-accent-foreground font-semibold py-2 sm:py-3 md:py-4 px-3 sm:px-4 md:px-6 rounded-lg transition-all duration-200 hover:scale-[1.02] disabled:opacity-50 disabled:cursor-not-allowed text-xs sm:text-sm md:text-lg h-10 sm:h-12 md:h-14 relative overflow-hidden"
            style={
              {
                background: isSubmitting
                  ? undefined
                  : "linear-gradient(45deg, var(--hx-blue), var(--hx-red), var(--hx-green), var(--hx-yellow))",
                backgroundSize: "400% 400%",
                animation: isSubmitting ? undefined : "gradient-shift 3s ease infinite",
              } as React.CSSProperties
            }
          >
            {isSubmitting ? (
              <div className="flex items-center justify-center space-x-1 sm:space-x-2">
                <div className="w-3 h-3 sm:w-4 sm:h-4 md:w-5 md:h-5 border-2 border-accent-foreground/30 border-t-accent-foreground rounded-full animate-spin"></div>
                <span>Submitting...</span>
              </div>
            ) : (
              "Submit Enquiry"
            )}
          </Button>
        </form>
      </CardContent>
    </Card>
  )
}
