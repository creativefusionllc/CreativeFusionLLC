"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { createClient } from "@/lib/supabase/client"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { ArrowLeft, Loader2, CheckCircle } from "lucide-react"
import {
  getServiceRequirements,
  getDefaultRequirements,
  type ServiceRequirement,
} from "@/lib/booking/service-requirements"

interface Service {
  id: string
  title: string
  category: string
  subservices: string[]
}

export default function ClientBookPage() {
  const [services, setServices] = useState<Service[]>([])
  const [serviceReqs, setServiceReqs] = useState<ServiceRequirement | null>(null)
  const [additionalData, setAdditionalData] = useState<Record<string, any>>({})
  const [formData, setFormData] = useState({
    service_category: "",
    service_subcategory: "",
    project_description: "",
    budget_range: "",
    timeline: "",
    scheduled_date: "",
    scheduled_time: "",
    notes: "",
  })
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState(false)
  const [error, setError] = useState("")
  const router = useRouter()
  const supabase = createClient()

  useEffect(() => {
    fetchServices()
  }, [])

  const fetchServices = async () => {
    const { data } = await supabase
      .from("services")
      .select("id, title, category, subservices")
      .eq("is_active", true)
      .order("display_order")

    if (data) setServices(data)
  }

  useEffect(() => {
    if (formData.service_category) {
      const reqs = getServiceRequirements(formData.service_category) || getDefaultRequirements()
      setServiceReqs(reqs)
      setAdditionalData({}) // Reset additional fields
    } else {
      setServiceReqs(null)
    }
  }, [formData.service_category])

  const selectedService = services.find((s) => s.category === formData.service_category)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError("")

    const {
      data: { user },
    } = await supabase.auth.getUser()

    if (!user) {
      router.push("/client/login")
      return
    }

    const { error: insertError } = await supabase.from("bookings").insert({
      user_id: user.id,
      email: user.email,
      name: user.user_metadata?.name || "",
      phone: user.user_metadata?.phone || "",
      company_name: user.user_metadata?.company || "",
      ...formData,
      additional_requirements: additionalData,
      status: "pending",
      source: "client-portal",
    })

    if (insertError) {
      setError(insertError.message)
      setLoading(false)
    } else {
      setSuccess(true)
      setTimeout(() => {
        router.push("/client/bookings")
      }, 2000)
    }
  }

  if (success) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
        <div className="bg-white rounded-2xl shadow-xl p-8 text-center max-w-md">
          <div className="w-16 h-16 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-4">
            <CheckCircle className="h-8 w-8 text-white" />
          </div>
          <h1 className="text-2xl font-bold text-gray-900 mb-2">Booking Submitted!</h1>
          <p className="text-gray-600">We'll contact you soon to confirm your appointment.</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <Link href="/client/dashboard">
            <Button variant="ghost" size="sm">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Dashboard
            </Button>
          </Link>
        </div>
      </header>

      <main className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8">
          <h1 className="text-2xl font-bold text-gray-900 mb-2">Create New Booking</h1>
          <p className="text-gray-600 mb-8">Fill in the details below and we'll get back to you shortly.</p>

          {error && <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg text-red-700">{error}</div>}

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <Label htmlFor="service">Service *</Label>
                <Select
                  value={formData.service_category}
                  onValueChange={(value) =>
                    setFormData({ ...formData, service_category: value, service_subcategory: "" })
                  }
                >
                  <SelectTrigger className="mt-1">
                    <SelectValue placeholder="Select a service" />
                  </SelectTrigger>
                  <SelectContent>
                    {services.map((service) => (
                      <SelectItem key={service.id} value={service.category}>
                        {service.title}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label htmlFor="subservice">Specific Service</Label>
                <Select
                  value={formData.service_subcategory}
                  onValueChange={(value) => setFormData({ ...formData, service_subcategory: value })}
                  disabled={!selectedService}
                >
                  <SelectTrigger className="mt-1">
                    <SelectValue placeholder="Select specific service" />
                  </SelectTrigger>
                  <SelectContent>
                    {selectedService?.subservices?.map((sub) => (
                      <SelectItem key={sub} value={sub}>
                        {sub}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div>
              <Label htmlFor="description">Project Description *</Label>
              <Textarea
                id="description"
                value={formData.project_description}
                onChange={(e) => setFormData({ ...formData, project_description: e.target.value })}
                placeholder="Tell us about your project..."
                rows={4}
                required
                className="mt-1"
              />
            </div>

            {serviceReqs &&
              serviceReqs.additionalFields.map((field) => (
                <div key={field.name}>
                  <Label htmlFor={field.name}>
                    {field.label} {field.required && "*"}
                  </Label>
                  {field.type === "textarea" ? (
                    <Textarea
                      id={field.name}
                      value={additionalData[field.name] || ""}
                      onChange={(e) => setAdditionalData({ ...additionalData, [field.name]: e.target.value })}
                      placeholder={field.placeholder}
                      required={field.required}
                      rows={3}
                      className="mt-1"
                    />
                  ) : field.type === "select" ? (
                    <Select
                      value={additionalData[field.name] || ""}
                      onValueChange={(value) => setAdditionalData({ ...additionalData, [field.name]: value })}
                    >
                      <SelectTrigger className="mt-1">
                        <SelectValue placeholder={field.placeholder || `Select ${field.label.toLowerCase()}`} />
                      </SelectTrigger>
                      <SelectContent>
                        {field.options?.map((option) => (
                          <SelectItem key={option} value={option}>
                            {option}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  ) : (
                    <Input
                      id={field.name}
                      type={field.type}
                      value={additionalData[field.name] || ""}
                      onChange={(e) => setAdditionalData({ ...additionalData, [field.name]: e.target.value })}
                      placeholder={field.placeholder}
                      required={field.required}
                      className="mt-1"
                    />
                  )}
                </div>
              ))}

            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <Label htmlFor="budget">Budget Range</Label>
                <Select
                  value={formData.budget_range}
                  onValueChange={(value) => setFormData({ ...formData, budget_range: value })}
                >
                  <SelectTrigger className="mt-1">
                    <SelectValue placeholder="Select budget" />
                  </SelectTrigger>
                  <SelectContent>
                    {(
                      serviceReqs?.budgetRanges || [
                        "Under AED 5,000",
                        "AED 5,000 - 10,000",
                        "AED 10,000 - 25,000",
                        "AED 25,000 - 50,000",
                        "AED 50,000+",
                      ]
                    ).map((range) => (
                      <SelectItem key={range} value={range}>
                        {range}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label htmlFor="timeline">Timeline</Label>
                <Select
                  value={formData.timeline}
                  onValueChange={(value) => setFormData({ ...formData, timeline: value })}
                >
                  <SelectTrigger className="mt-1">
                    <SelectValue placeholder="Select timeline" />
                  </SelectTrigger>
                  <SelectContent>
                    {(serviceReqs?.timelines || ["ASAP", "Within 1 week", "2-4 weeks", "1-2 months", "Flexible"]).map(
                      (timeline) => (
                        <SelectItem key={timeline} value={timeline}>
                          {timeline}
                        </SelectItem>
                      ),
                    )}
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <Label htmlFor="date">Preferred Date</Label>
                <Input
                  id="date"
                  type="date"
                  value={formData.scheduled_date}
                  onChange={(e) => setFormData({ ...formData, scheduled_date: e.target.value })}
                  min={new Date().toISOString().split("T")[0]}
                  className="mt-1"
                />
              </div>

              <div>
                <Label htmlFor="time">
                  Preferred Time
                  {serviceReqs && serviceReqs.minDuration && (
                    <span className="text-sm text-gray-500 ml-2">(Min. {serviceReqs.minDuration}h)</span>
                  )}
                </Label>
                {serviceReqs && serviceReqs.availableSlots ? (
                  <Select
                    value={formData.scheduled_time}
                    onValueChange={(value) => setFormData({ ...formData, scheduled_time: value })}
                  >
                    <SelectTrigger className="mt-1">
                      <SelectValue placeholder="Select time" />
                    </SelectTrigger>
                    <SelectContent>
                      {serviceReqs.availableSlots.map((time) => (
                        <SelectItem key={time} value={time}>
                          {time}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                ) : (
                  <Input
                    id="time"
                    type="time"
                    value={formData.scheduled_time}
                    onChange={(e) => setFormData({ ...formData, scheduled_time: e.target.value })}
                    className="mt-1"
                  />
                )}
              </div>
            </div>

            <div>
              <Label htmlFor="notes">Additional Notes</Label>
              <Textarea
                id="notes"
                value={formData.notes}
                onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                placeholder="Any additional information..."
                rows={3}
                className="mt-1"
              />
            </div>

            <Button
              type="submit"
              disabled={loading || !formData.service_category || !formData.project_description}
              className="w-full bg-[#C4D600] hover:bg-[#a8b800] text-black font-semibold py-3"
            >
              {loading ? (
                <>
                  <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                  Submitting...
                </>
              ) : (
                "Submit Booking Request"
              )}
            </Button>
          </form>
        </div>
      </main>
    </div>
  )
}
