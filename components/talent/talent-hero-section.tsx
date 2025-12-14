"use client"

import { Users } from "lucide-react"
import { useEffect, useState } from "react"
import { getTalentStats } from "@/app/actions/talent-stats"

interface TalentStats {
  totalTalent: number
  uniqueCountries: number
  avgResponseHours: number
  support: string
}

export function TalentHeroSection() {
  const [stats, setStats] = useState<TalentStats>({
    totalTalent: 0,
    uniqueCountries: 0,
    avgResponseHours: 48,
    support: "24/7",
  })
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    getTalentStats()
      .then((data) => {
        setStats(data)
        setLoading(false)
      })
      .catch((error) => {
        console.error("[v0] Failed to load talent stats:", error)
        setLoading(false)
      })
  }, [])

  return (
    <section className="relative min-h-[60vh] flex items-center bg-gradient-to-br from-gray-900 via-gray-800 to-black text-white overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fillRule='evenodd'%3E%3Cg fill='%23C4D600' fillOpacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          }}
        />
      </div>

      <div className="container mx-auto px-6 lg:px-12 py-20 relative z-10">
        <div className="max-w-4xl">
          {/* Service Number */}
          <div className="flex items-center gap-3 mb-6">
            <div className="w-12 h-12 rounded-full bg-[#C4D600] flex items-center justify-center">
              <Users className="w-6 h-6 text-black" />
            </div>
            <span className="text-[#C4D600] font-mono text-sm tracking-wider">SERVICE #10</span>
          </div>

          {/* Title */}
          <h1 className="text-5xl lg:text-6xl font-bold mb-6 leading-tight">Creative Talent Hub</h1>

          {/* Subtitle */}
          <p className="text-xl text-gray-300 mb-8">
            Hire verified models and influencers for campaigns across UAE, GCC and worldwide
          </p>

          {/* Description */}
          <p className="text-lg text-gray-400 mb-12 leading-relaxed max-w-3xl">
            At Creative Fusion LLC, we connect you with verified professional models and influential content creators.
            From fashion shoots to social media campaigns, find the perfect talent with transparent split pricing,
            comprehensive usage rights, and seamless logistics across multiple regions.
          </p>

          {/* Key Features */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-lg p-4">
              <div className="text-2xl font-bold text-[#C4D600] mb-1">
                {loading ? "..." : stats.totalTalent > 0 ? `${stats.totalTalent}+` : "0"}
              </div>
              <div className="text-sm text-gray-400">Verified Talent</div>
            </div>
            <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-lg p-4">
              <div className="text-2xl font-bold text-[#C4D600] mb-1">
                {loading ? "..." : stats.uniqueCountries > 0 ? `${stats.uniqueCountries}+` : "0"}
              </div>
              <div className="text-sm text-gray-400">Countries</div>
            </div>
            <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-lg p-4">
              <div className="text-2xl font-bold text-[#C4D600] mb-1">
                {loading ? "..." : `${stats.avgResponseHours}hr`}
              </div>
              <div className="text-sm text-gray-400">Avg Response</div>
            </div>
            <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-lg p-4">
              <div className="text-2xl font-bold text-[#C4D600] mb-1">{stats.support}</div>
              <div className="text-sm text-gray-400">Support</div>
            </div>
          </div>
        </div>
      </div>

      {/* Decorative Element */}
      <div className="absolute bottom-0 right-0 w-1/3 h-1/3 bg-[#C4D600] opacity-5 blur-[100px] rounded-full" />
    </section>
  )
}
