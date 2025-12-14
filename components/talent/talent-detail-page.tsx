"use client"

import { useState, useEffect } from "react"
import { createClient } from "@/lib/supabase/client"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import {
  CheckCircle,
  Instagram,
  Youtube,
  Loader2,
  Plane,
  MapPin,
  Star,
  Calendar,
  DollarSign,
  User,
  Ruler,
  Award,
} from "lucide-react"
import Link from "next/link"

const LOCATIONS = {
  UAE: { name: "United Arab Emirates", flag: "🇦🇪" },
  KSA: { name: "Saudi Arabia", flag: "🇸🇦" },
  Kuwait: { name: "Kuwait", flag: "🇰🇼" },
  Qatar: { name: "Qatar", flag: "🇶🇦" },
  Bahrain: { name: "Bahrain", flag: "🇧🇭" },
  Oman: { name: "Oman", flag: "🇴🇲" },
  UK: { name: "United Kingdom", flag: "🇬🇧" },
  Europe: { name: "Europe", flag: "🇪🇺" },
  USA: { name: "United States", flag: "🇺🇸" },
  Global: { name: "Global / Other", flag: "🌍" },
}

export function TalentDetailPage({ talentId }: { talentId: string }) {
  const [talent, setTalent] = useState<any>(null)
  const [loading, setLoading] = useState(true)
  const supabase = createClient()

  useEffect(() => {
    fetchTalentDetails()
  }, [talentId])

  async function fetchTalentDetails() {
    setLoading(true)

    const { data } = await supabase
      .from("talent_profiles")
      .select(
        `
        *,
        talent_pricing(*)
      `,
      )
      .eq("id", talentId)
      .single()

    setTalent(data)
    setLoading(false)
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-[#C4D600]" />
      </div>
    )
  }

  if (!talent) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Card className="p-8 text-center max-w-md">
          <h2 className="text-2xl font-bold text-[#2C2C2C] mb-3">Talent Not Found</h2>
          <p className="text-gray-600 mb-6">This talent profile does not exist or has been removed.</p>
          <Link href="/talent">
            <Button className="bg-[#C4D600] text-black hover:bg-[#a8b800]">Browse All Talent</Button>
          </Link>
        </Card>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-[#2C2C2C] to-[#1a1a1a] text-white py-12">
        <div className="container max-w-7xl">
          <div className="flex items-center gap-3 mb-4">
            <h1 className="text-4xl font-bold">{talent.stage_name || `${talent.first_name} ${talent.last_name}`}</h1>
            {talent.is_verified && (
              <Badge className="bg-[#C4D600] text-black">
                <CheckCircle className="h-4 w-4 mr-1" />
                Verified
              </Badge>
            )}
          </div>
          <p className="text-xl text-gray-300 flex items-center gap-2">
            <MapPin className="h-5 w-5" />
            {talent.city}, {LOCATIONS[talent.region as keyof typeof LOCATIONS]?.name}{" "}
            {LOCATIONS[talent.region as keyof typeof LOCATIONS]?.flag}
          </p>
        </div>
      </div>

      {/* Main Content */}
      <div className="container max-w-7xl py-12">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Left Column - Profile Image & Stats */}
          <div className="lg:col-span-1 space-y-6">
            {/* Profile Image */}
            <Card className="overflow-hidden">
              <div className="relative h-96 bg-gray-100">
                {talent.profile_image_url ? (
                  <img
                    src={talent.profile_image_url || "/placeholder.svg"}
                    alt={talent.stage_name || `${talent.first_name} ${talent.last_name}`}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <img
                    src={`/.jpg?height=600&width=400&query=${talent.gender}+${talent.role}+professional+portrait`}
                    alt={talent.stage_name || `${talent.first_name} ${talent.last_name}`}
                    className="w-full h-full object-cover"
                  />
                )}
              </div>
            </Card>

            {/* Quick Stats */}
            <Card className="p-6">
              <h3 className="font-bold text-[#2C2C2C] mb-4 flex items-center gap-2">
                <User className="h-5 w-5 text-[#C4D600]" />
                Quick Info
              </h3>
              <div className="space-y-3 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-600">Category:</span>
                  <span className="font-medium text-[#2C2C2C] capitalize">{talent.role}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Gender:</span>
                  <span className="font-medium text-[#2C2C2C] capitalize">{talent.gender}</span>
                </div>
                {talent.height_cm && (
                  <div className="flex justify-between">
                    <span className="text-gray-600">Height:</span>
                    <span className="font-medium text-[#2C2C2C]">{talent.height_cm}cm</span>
                  </div>
                )}
                {talent.travel_ready && (
                  <div className="flex justify-between">
                    <span className="text-gray-600">Travel Ready:</span>
                    <Badge className="bg-blue-500 text-white">
                      <Plane className="h-3 w-3 mr-1" />
                      Yes
                    </Badge>
                  </div>
                )}
                {talent.average_rating > 0 && (
                  <div className="flex justify-between">
                    <span className="text-gray-600">Rating:</span>
                    <span className="font-medium text-[#2C2C2C] flex items-center gap-1">
                      <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                      {talent.average_rating.toFixed(1)}
                    </span>
                  </div>
                )}
              </div>
            </Card>

            {/* Social Stats for Influencers */}
            {talent.role === "influencer" && (
              <Card className="p-6">
                <h3 className="font-bold text-[#2C2C2C] mb-4 flex items-center gap-2">
                  <Award className="h-5 w-5 text-[#C4D600]" />
                  Social Reach
                </h3>
                <div className="space-y-4">
                  {talent.instagram_followers > 0 && (
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <Instagram className="h-5 w-5 text-pink-500" />
                        <span className="text-gray-600">Instagram</span>
                      </div>
                      <span className="font-bold text-[#2C2C2C]">
                        {(talent.instagram_followers / 1000).toFixed(1)}k
                      </span>
                    </div>
                  )}
                  {talent.youtube_subscribers > 0 && (
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <Youtube className="h-5 w-5 text-red-500" />
                        <span className="text-gray-600">YouTube</span>
                      </div>
                      <span className="font-bold text-[#2C2C2C]">
                        {(talent.youtube_subscribers / 1000).toFixed(1)}k
                      </span>
                    </div>
                  )}
                  {talent.engagement_rate > 0 && (
                    <div className="flex items-center justify-between">
                      <span className="text-gray-600">Engagement Rate</span>
                      <span className="font-bold text-[#C4D600]">{talent.engagement_rate.toFixed(1)}%</span>
                    </div>
                  )}
                </div>
              </Card>
            )}
          </div>

          {/* Right Column - Details & Booking */}
          <div className="lg:col-span-2 space-y-6">
            {/* Bio */}
            {talent.bio && (
              <Card className="p-6">
                <h3 className="font-bold text-[#2C2C2C] mb-4 text-xl">About</h3>
                <p className="text-gray-700 leading-relaxed">{talent.bio}</p>
              </Card>
            )}

            {/* Measurements (Models) */}
            {talent.role === "model" && (
              <Card className="p-6">
                <h3 className="font-bold text-[#2C2C2C] mb-4 text-xl flex items-center gap-2">
                  <Ruler className="h-5 w-5 text-[#C4D600]" />
                  Measurements
                </h3>
                <div className="grid md:grid-cols-2 gap-4">
                  {talent.height_cm && (
                    <div>
                      <span className="text-gray-600 text-sm">Height</span>
                      <p className="font-medium text-[#2C2C2C]">{talent.height_cm}cm</p>
                    </div>
                  )}
                  {talent.bust_cm && (
                    <div>
                      <span className="text-gray-600 text-sm">Bust</span>
                      <p className="font-medium text-[#2C2C2C]">{talent.bust_cm}cm</p>
                    </div>
                  )}
                  {talent.waist_cm && (
                    <div>
                      <span className="text-gray-600 text-sm">Waist</span>
                      <p className="font-medium text-[#2C2C2C]">{talent.waist_cm}cm</p>
                    </div>
                  )}
                  {talent.hips_cm && (
                    <div>
                      <span className="text-gray-600 text-sm">Hips</span>
                      <p className="font-medium text-[#2C2C2C]">{talent.hips_cm}cm</p>
                    </div>
                  )}
                  {talent.shoe_size && (
                    <div>
                      <span className="text-gray-600 text-sm">Shoe Size</span>
                      <p className="font-medium text-[#2C2C2C]">{talent.shoe_size}</p>
                    </div>
                  )}
                  {talent.dress_size && (
                    <div>
                      <span className="text-gray-600 text-sm">Dress Size</span>
                      <p className="font-medium text-[#2C2C2C]">{talent.dress_size}</p>
                    </div>
                  )}
                </div>
              </Card>
            )}

            {/* Compliance Tags */}
            {talent.compliance_tags && talent.compliance_tags.length > 0 && (
              <Card className="p-6">
                <h3 className="font-bold text-[#2C2C2C] mb-4 text-xl">Compliance</h3>
                <div className="flex gap-2 flex-wrap">
                  {talent.compliance_tags.map((tag: string) => (
                    <Badge key={tag} variant="outline" className="text-sm">
                      {tag}
                    </Badge>
                  ))}
                </div>
              </Card>
            )}

            {/* Pricing */}
            {talent.talent_pricing && talent.talent_pricing.length > 0 && (
              <Card className="p-6">
                <h3 className="font-bold text-[#2C2C2C] mb-4 text-xl flex items-center gap-2">
                  <DollarSign className="h-5 w-5 text-[#C4D600]" />
                  Pricing
                </h3>
                <div className="space-y-4">
                  {talent.talent_pricing.map((pricing: any) => (
                    <div key={pricing.id} className="border-l-4 border-[#C4D600] pl-4">
                      {pricing.hourly_rate && (
                        <div className="mb-2">
                          <span className="text-gray-600 text-sm">Hourly Rate</span>
                          <p className="text-2xl font-bold text-[#C4D600]">AED {pricing.hourly_rate}/hr</p>
                        </div>
                      )}
                      {pricing.half_day_rate && (
                        <div className="mb-2">
                          <span className="text-gray-600 text-sm">Half Day Rate</span>
                          <p className="text-2xl font-bold text-[#C4D600]">AED {pricing.half_day_rate}</p>
                        </div>
                      )}
                      {pricing.full_day_rate && (
                        <div className="mb-2">
                          <span className="text-gray-600 text-sm">Full Day Rate</span>
                          <p className="text-2xl font-bold text-[#C4D600]">AED {pricing.full_day_rate}</p>
                        </div>
                      )}
                      {pricing.creation_fee && (
                        <div className="mb-2">
                          <span className="text-gray-600 text-sm">Creation Fee</span>
                          <p className="text-2xl font-bold text-[#C4D600]">AED {pricing.creation_fee}</p>
                        </div>
                      )}
                      {pricing.posting_fee && (
                        <div className="mb-2">
                          <span className="text-gray-600 text-sm">Posting Fee</span>
                          <p className="text-2xl font-bold text-[#C4D600]">AED {pricing.posting_fee}</p>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </Card>
            )}

            {/* CTA */}
            <Card className="p-8 bg-gradient-to-r from-[#2C2C2C] to-[#1a1a1a] text-white">
              <h3 className="text-2xl font-bold mb-3">Ready to Book?</h3>
              <p className="text-gray-300 mb-6">
                Contact us to check availability and discuss your project requirements
              </p>
              <div className="flex gap-4">
                <Link href="/contact" className="flex-1">
                  <Button className="w-full bg-[#C4D600] text-black hover:bg-[#a8b800]">
                    <Calendar className="h-4 w-4 mr-2" />
                    Book Now
                  </Button>
                </Link>
                <Link href="/talent" className="flex-1">
                  <Button variant="outline" className="w-full border-white text-white hover:bg-white/10 bg-transparent">
                    Browse More Talent
                  </Button>
                </Link>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
