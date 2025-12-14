"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { createBrowserClient } from "@/lib/supabase/client"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Checkbox } from "@/components/ui/checkbox"
import {
  Search,
  Filter,
  MapPin,
  CheckCircle,
  Plane,
  Instagram,
  Loader2,
  Star,
  TrendingUp,
  Users,
  ChevronLeft,
  ChevronRight,
} from "lucide-react"
import Link from "next/link"

const LOCATION_HIERARCHY: any = {
  UAE: {
    name: "United Arab Emirates",
    countries: {
      "United Arab Emirates": {
        name: "United Arab Emirates",
        flag: "🇦🇪",
        cities: ["Dubai", "Abu Dhabi", "Sharjah", "Ajman", "Ras Al Khaimah", "Fujairah", "Umm Al Quwain"],
      },
    },
  },
  GCC: {
    name: "GCC Countries",
    countries: {
      "Saudi Arabia": {
        name: "Saudi Arabia",
        flag: "🇸🇦",
        cities: ["Riyadh", "Jeddah", "Mecca", "Medina", "Dammam", "Khobar"],
      },
      Kuwait: {
        name: "Kuwait",
        flag: "🇰🇼",
        cities: ["Kuwait City", "Hawalli", "Salmiya", "Farwaniya"],
      },
      Qatar: {
        name: "Qatar",
        flag: "🇶🇦",
        cities: ["Doha", "Al Rayyan", "Al Wakrah"],
      },
      Bahrain: {
        name: "Bahrain",
        flag: "🇧🇭",
        cities: ["Manama", "Riffa", "Muharraq"],
      },
      Oman: {
        name: "Oman",
        flag: "🇴🇲",
        cities: ["Muscat", "Salalah", "Sohar"],
      },
    },
  },
  Europe: {
    name: "Europe",
    countries: {
      UK: {
        name: "United Kingdom",
        flag: "🇬🇧",
        cities: ["London", "Manchester", "Birmingham", "Leeds", "Glasgow"],
      },
      France: {
        name: "France",
        flag: "🇫🇷",
        cities: ["Paris", "Lyon", "Marseille", "Nice", "Bordeaux"],
      },
      Germany: {
        name: "Germany",
        flag: "🇩🇪",
        cities: ["Berlin", "Munich", "Frankfurt", "Hamburg", "Cologne"],
      },
      Italy: {
        name: "Italy",
        flag: "🇮🇹",
        cities: ["Rome", "Milan", "Florence", "Venice", "Naples"],
      },
      Spain: {
        name: "Spain",
        flag: "🇪🇸",
        cities: ["Madrid", "Barcelona", "Valencia", "Seville", "Malaga"],
      },
    },
  },
  USA: {
    name: "United States",
    countries: {
      "United States": {
        name: "United States",
        flag: "🇺🇸",
        cities: ["New York", "Los Angeles", "Miami", "Chicago", "Las Vegas", "Houston"],
      },
    },
  },
  Global: {
    name: "Global (Other)",
    countries: {
      India: { name: "India", flag: "🇮🇳", cities: ["Mumbai", "Delhi", "Bangalore"] },
      Australia: { name: "Australia", flag: "🇦🇺", cities: ["Sydney", "Melbourne"] },
      Canada: { name: "Canada", flag: "🇨🇦", cities: ["Toronto", "Vancouver"] },
    },
  },
}

export function TalentMarketplace() {
  const [talents, setTalents] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [searchQuery, setSearchQuery] = useState("")

  const [selectedCategories, setSelectedCategories] = useState<string[]>([])
  const [selectedGenders, setSelectedGenders] = useState<string[]>([])
  const [selectedRegion, setSelectedRegion] = useState("")
  const [selectedCountries, setSelectedCountries] = useState<string[]>([])
  const [selectedCities, setSelectedCities] = useState<string[]>([])
  const [onlyModest, setOnlyModest] = useState(false)
  const [onlyTravelReady, setOnlyTravelReady] = useState(false)
  const [selectedVerificationTiers, setSelectedVerificationTiers] = useState<string[]>([])

  const [availableCountries, setAvailableCountries] = useState<any>({})
  const [availableCities, setAvailableCities] = useState<string[]>([])

  const categories = [
    { value: "model", label: "Models" },
    { value: "influencer", label: "Influencers" },
  ]

  const genders = [
    { value: "male", label: "Male" },
    { value: "female", label: "Female" },
  ]

  const verificationTiers = [
    { value: "10k", label: "10K+ Verified", min: 10000 },
    { value: "15k", label: "15K+ Verified", min: 15000 },
    { value: "20k", label: "20K+ Verified", min: 20000 },
    { value: "50k", label: "50K+ Verified", min: 50000 },
    { value: "100k", label: "100K+ Verified", min: 100000 },
    { value: "500k", label: "500K+ Verified", min: 500000 },
    { value: "1m", label: "1M+ Verified", min: 1000000 },
  ]

  useEffect(() => {
    fetchTalents()
  }, [])

  const fetchTalents = async () => {
    setLoading(true)
    const supabase = createBrowserClient()

    const { data, error } = await supabase
      .from("talent_profiles")
      .select(`
        *,
        talent_pricing (*),
        influencer_stats (*)
      `)
      .eq("is_verified", true)

    if (error) {
      console.error("[v0] Error fetching talents:", error)
      setTalents([])
    } else {
      console.log("[v0] Fetched talents:", data?.length)
      setTalents(data || [])
    }

    setLoading(false)
  }

  const handleRegionSelect = (region: string) => {
    setSelectedRegion(region)
    setSelectedCountries([])
    setSelectedCities([])
    setAvailableCountries(LOCATION_HIERARCHY[region]?.countries || {})
    setAvailableCities([])
  }

  const toggleCountry = (country: string) => {
    const newCountries = selectedCountries.includes(country)
      ? selectedCountries.filter((c) => c !== country)
      : [...selectedCountries, country]

    setSelectedCountries(newCountries)
    setSelectedCities([])

    const cities: string[] = []
    newCountries.forEach((c) => {
      const countryData = availableCountries[c]
      if (countryData?.cities) {
        cities.push(...countryData.cities)
      }
    })
    setAvailableCities(cities)
  }

  const toggleCity = (city: string) => {
    setSelectedCities((prev) => (prev.includes(city) ? prev.filter((c) => c !== city) : [...prev, city]))
  }

  const toggleCategory = (category: string) => {
    setSelectedCategories((prev) =>
      prev.includes(category) ? prev.filter((c) => c !== category) : [...prev, category],
    )
  }

  const toggleGender = (gender: string) => {
    setSelectedGenders((prev) => (prev.includes(gender) ? prev.filter((g) => g !== gender) : [...prev, gender]))
  }

  const toggleVerificationTier = (tier: string) => {
    setSelectedVerificationTiers((prev) => (prev.includes(tier) ? prev.filter((t) => t !== tier) : [...prev, tier]))
  }

  const filteredTalents = talents.filter((talent) => {
    if (selectedCategories.length > 0 && !selectedCategories.includes(talent.talent_type)) return false
    if (selectedGenders.length > 0 && !selectedGenders.includes(talent.gender)) return false

    if (selectedCities.length > 0 && !selectedCities.includes(talent.city)) return false
    else if (selectedCountries.length > 0 && !selectedCountries.includes(talent.country)) return false
    else if (selectedRegion && talent.region !== selectedRegion) return false

    if (onlyModest && !talent.modesty_compliant) return false
    if (onlyTravelReady && !talent.travel_ready) return false

    if (selectedVerificationTiers.length > 0 && talent.influencer_stats?.[0]) {
      const followers = talent.influencer_stats[0].followers || 0
      const hasMatchingTier = selectedVerificationTiers.some((tier) => {
        const tierData = verificationTiers.find((t) => t.value === tier)
        return tierData && followers >= tierData.min
      })
      if (!hasMatchingTier) return false
    }

    if (searchQuery) {
      const query = searchQuery.toLowerCase()
      const name = `${talent.full_name} ${talent.stage_name || ""}`.toLowerCase()
      const city = talent.city?.toLowerCase() || ""
      if (!name.includes(query) && !city.includes(query)) return false
    }

    return true
  })

  return (
    <div className="bg-gray-50 min-h-screen">
      <div className="container mx-auto px-6 py-12">
        <div className="flex flex-col lg:flex-row gap-8">
          <aside className="lg:w-80 shrink-0">
            <Card className="border-gray-200 p-6 sticky top-6">
              <h3 className="text-[#2C2C2C] font-bold mb-6 flex items-center gap-2 text-lg">
                <Filter className="h-5 w-5 text-[#C4D600]" />
                Filter Talent
              </h3>

              {/* Search */}
              <div className="mb-6">
                <Label className="text-gray-700 text-sm mb-2 font-medium">Search</Label>
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                  <Input
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Name or city..."
                    className="pl-10 border-gray-300 focus:border-[#C4D600] focus:ring-[#C4D600]"
                  />
                </div>
              </div>

              {/* Category */}
              <div className="mb-6 pb-6 border-b border-gray-200">
                <Label className="text-gray-700 text-sm mb-3 font-medium">Talent Type</Label>
                <div className="space-y-2">
                  {categories.map((cat) => (
                    <div key={cat.value} className="flex items-center gap-2">
                      <Checkbox
                        id={cat.value}
                        checked={selectedCategories.includes(cat.value)}
                        onCheckedChange={() => toggleCategory(cat.value)}
                        className="data-[state=checked]:bg-[#C4D600] data-[state=checked]:border-[#C4D600]"
                      />
                      <Label htmlFor={cat.value} className="text-gray-700 cursor-pointer font-normal">
                        {cat.label}
                      </Label>
                    </div>
                  ))}
                </div>
              </div>

              {/* Gender */}
              <div className="mb-6 pb-6 border-b border-gray-200">
                <Label className="text-gray-700 text-sm mb-3 font-medium">Gender</Label>
                <div className="space-y-2">
                  {genders.map((gender) => (
                    <div key={gender.value} className="flex items-center gap-2">
                      <Checkbox
                        id={gender.value}
                        checked={selectedGenders.includes(gender.value)}
                        onCheckedChange={() => toggleGender(gender.value)}
                        className="data-[state=checked]:bg-[#C4D600] data-[state=checked]:border-[#C4D600]"
                      />
                      <Label htmlFor={gender.value} className="text-gray-700 cursor-pointer font-normal">
                        {gender.label}
                      </Label>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mb-6 pb-6 border-b border-gray-200">
                <Label className="text-gray-700 text-sm mb-3 font-medium">
                  <span className="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#C4D600] text-black text-xs font-bold mr-2">
                    1
                  </span>
                  Select Region
                </Label>
                <div className="space-y-2">
                  {Object.entries(LOCATION_HIERARCHY).map(([key, region]) => (
                    <div key={key} className="flex items-center gap-2">
                      <Checkbox
                        id={`region-${key}`}
                        checked={selectedRegion === key}
                        onCheckedChange={(checked) => {
                          if (checked) handleRegionSelect(key)
                        }}
                        className="data-[state=checked]:bg-[#C4D600] data-[state=checked]:border-[#C4D600]"
                      />
                      <Label htmlFor={`region-${key}`} className="text-gray-700 cursor-pointer font-normal">
                        {region.name}
                      </Label>
                    </div>
                  ))}
                </div>
              </div>

              {selectedRegion && Object.keys(availableCountries).length > 0 && (
                <div className="mb-6 pb-6 border-b border-gray-200">
                  <Label className="text-gray-700 text-sm mb-3 font-medium">
                    <span className="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#C4D600] text-black text-xs font-bold mr-2">
                      2
                    </span>
                    Select Country
                  </Label>
                  <div className="space-y-2 max-h-64 overflow-y-auto">
                    {Object.values(availableCountries).map((country: any) => (
                      <div key={country.name} className="flex items-center gap-2">
                        <Checkbox
                          id={`country-${country.name}`}
                          checked={selectedCountries.includes(country.name)}
                          onCheckedChange={() => toggleCountry(country.name)}
                          className="data-[state=checked]:bg-[#C4D600] data-[state=checked]:border-[#C4D600]"
                        />
                        <Label
                          htmlFor={`country-${country.name}`}
                          className="text-gray-700 cursor-pointer flex items-center gap-2 font-normal"
                        >
                          <span className="text-xl">{country.flag}</span>
                          {country.name}
                        </Label>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {availableCities.length > 0 && (
                <div className="mb-6 pb-6 border-b border-gray-200">
                  <Label className="text-gray-700 text-sm mb-3 font-medium">
                    <span className="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#C4D600] text-black text-xs font-bold mr-2">
                      3
                    </span>
                    Select City
                  </Label>
                  <div className="space-y-2 max-h-48 overflow-y-auto">
                    {availableCities.map((city) => (
                      <div key={city} className="flex items-center gap-2">
                        <Checkbox
                          id={`city-${city}`}
                          checked={selectedCities.includes(city)}
                          onCheckedChange={() => toggleCity(city)}
                          className="data-[state=checked]:bg-[#C4D600] data-[state=checked]:border-[#C4D600]"
                        />
                        <Label htmlFor={`city-${city}`} className="text-gray-700 cursor-pointer font-normal">
                          {city}
                        </Label>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Compliance Filters */}
              <div className="mb-6">
                <Label className="text-gray-700 text-sm mb-3 font-medium">Compliance & Features</Label>
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <Checkbox
                      id="modest"
                      checked={onlyModest}
                      onCheckedChange={(checked) => setOnlyModest(checked as boolean)}
                      className="data-[state=checked]:bg-[#C4D600] data-[state=checked]:border-[#C4D600]"
                    />
                    <Label htmlFor="modest" className="text-gray-700 cursor-pointer font-normal">
                      KSA Compliant / Modest
                    </Label>
                  </div>
                  <div className="flex items-center gap-2">
                    <Checkbox
                      id="travel"
                      checked={onlyTravelReady}
                      onCheckedChange={(checked) => setOnlyTravelReady(checked as boolean)}
                      className="data-[state=checked]:bg-[#C4D600] data-[state=checked]:border-[#C4D600]"
                    />
                    <Label
                      htmlFor="travel"
                      className="text-gray-700 cursor-pointer flex items-center gap-1 font-normal"
                    >
                      <Plane className="h-3 w-3" />
                      Travel Ready
                    </Label>
                  </div>
                </div>
              </div>

              {/* Follower Verification Tier Filter */}
              <div className="mb-6 pb-6 border-b border-gray-200">
                <Label className="text-gray-700 text-sm mb-3 font-medium flex items-center gap-2">
                  <TrendingUp className="h-4 w-4 text-[#C4D600]" />
                  Follower Verification
                </Label>
                <div className="space-y-2">
                  {verificationTiers.map((tier) => (
                    <div key={tier.value} className="flex items-center gap-2">
                      <Checkbox
                        id={`tier-${tier.value}`}
                        checked={selectedVerificationTiers.includes(tier.value)}
                        onCheckedChange={() => toggleVerificationTier(tier.value)}
                        className="data-[state=checked]:bg-[#C4D600] data-[state=checked]:border-[#C4D600]"
                      />
                      <Label
                        htmlFor={`tier-${tier.value}`}
                        className="text-gray-700 cursor-pointer font-normal flex items-center gap-2"
                      >
                        <CheckCircle className="h-3 w-3 text-[#C4D600]" />
                        {tier.label}
                      </Label>
                    </div>
                  ))}
                </div>
              </div>

              <Button
                onClick={() => {
                  setSelectedCategories([])
                  setSelectedGenders([])
                  setSelectedRegion("")
                  setSelectedCountries([])
                  setSelectedCities([])
                  setOnlyModest(false)
                  setOnlyTravelReady(false)
                  setSelectedVerificationTiers([])
                  setSearchQuery("")
                }}
                variant="outline"
                className="w-full border-gray-300 hover:bg-gray-100"
              >
                Clear All Filters
              </Button>
            </Card>
          </aside>

          <div className="flex-1">
            {loading ? (
              <div className="flex justify-center items-center py-32">
                <div className="text-center">
                  <Loader2 className="h-12 w-12 animate-spin text-[#C4D600] mx-auto mb-4" />
                  <p className="text-gray-600">Loading talent profiles...</p>
                </div>
              </div>
            ) : filteredTalents.length === 0 ? (
              <Card className="border-gray-200 p-16 text-center">
                <div className="max-w-md mx-auto">
                  <Users className="h-20 w-20 text-gray-300 mx-auto mb-6" />
                  <h3 className="text-2xl font-bold text-[#2C2C2C] mb-3">No Talent Found</h3>
                  <p className="text-gray-600 mb-6">
                    No profiles match your current filters. Try adjusting your search criteria.
                  </p>
                  <Button
                    onClick={() => {
                      setSelectedCategories([])
                      setSelectedGenders([])
                      setSelectedRegion("")
                      setSelectedCountries([])
                      setSelectedCities([])
                      setOnlyModest(false)
                      setOnlyTravelReady(false)
                      setSelectedVerificationTiers([])
                      setSearchQuery("")
                    }}
                    className="bg-[#C4D600] text-black hover:bg-[#a8b800]"
                  >
                    Clear All Filters
                  </Button>
                </div>
              </Card>
            ) : (
              <div>
                <div className="flex items-center justify-between mb-8">
                  <p className="text-gray-600 text-lg font-medium">
                    <span className="text-[#C4D600] font-bold">{filteredTalents.length}</span>{" "}
                    {filteredTalents.length === 1 ? "profile" : "profiles"} found
                  </p>
                  <div className="flex gap-2">
                    <Badge variant="outline" className="text-sm">
                      Verified Talent Only
                    </Badge>
                  </div>
                </div>

                <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-6">
                  {filteredTalents.map((talent) => (
                    <TalentCard key={talent.id} talent={talent} />
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

function TalentCard({ talent }: { talent: any }) {
  const [currentImageIndex, setCurrentImageIndex] = useState(0)
  const portfolioImages = talent.portfolio_images || [talent.profile_image]
  const influencerStats = talent.influencer_stats?.[0]

  const nextImage = (e: React.MouseEvent) => {
    e.preventDefault()
    setCurrentImageIndex((prev) => (prev + 1) % portfolioImages.length)
  }

  const prevImage = (e: React.MouseEvent) => {
    e.preventDefault()
    setCurrentImageIndex((prev) => (prev - 1 + portfolioImages.length) % portfolioImages.length)
  }

  return (
    <Link href={`/talent/${talent.id}`}>
      <Card className="border-gray-200 overflow-hidden group hover:shadow-2xl hover:scale-[1.02] transition-all duration-300 cursor-pointer">
        {/* Portfolio Slider */}
        <div className="relative h-96 bg-gradient-to-br from-gray-100 to-gray-200 overflow-hidden">
          <img
            src={portfolioImages[currentImageIndex] || "/placeholder.svg?height=480&width=360"}
            alt={talent.full_name}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
          />

          {/* Gradient Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

          {/* Top Badges */}
          <div className="absolute top-4 right-4 flex flex-col gap-2 z-10">
            {talent.is_verified && (
              <Badge className="bg-[#C4D600] text-black font-semibold shadow-lg animate-pulse">
                <CheckCircle className="h-3 w-3 mr-1" />
                Verified
              </Badge>
            )}
            {talent.travel_ready && (
              <Badge className="bg-blue-500 text-white shadow-lg">
                <Plane className="h-3 w-3 mr-1" />
                Travel Ready
              </Badge>
            )}
            {influencerStats?.follower_verification_tier && (
              <Badge className="bg-purple-600 text-white shadow-lg">
                {influencerStats.follower_verification_tier.toUpperCase()} ✓
              </Badge>
            )}
          </div>

          {/* Portfolio Navigation Arrows */}
          {portfolioImages.length > 1 && (
            <>
              <button
                onClick={prevImage}
                className="absolute left-2 top-1/2 -translate-y-1/2 bg-black/50 hover:bg-black/70 text-white p-2 rounded-full opacity-0 group-hover:opacity-100 transition-all duration-300 z-10"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                onClick={nextImage}
                className="absolute right-2 top-1/2 -translate-y-1/2 bg-black/50 hover:bg-black/70 text-white p-2 rounded-full opacity-0 group-hover:opacity-100 transition-all duration-300 z-10"
              >
                <ChevronRight className="h-5 w-5" />
              </button>

              {/* Portfolio Dots */}
              <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2 z-10">
                {portfolioImages.map((_: any, index: number) => (
                  <button
                    key={index}
                    onClick={(e) => {
                      e.preventDefault()
                      setCurrentImageIndex(index)
                    }}
                    className={`w-2 h-2 rounded-full transition-all duration-300 ${
                      index === currentImageIndex ? "bg-[#C4D600] w-6" : "bg-white/50"
                    }`}
                  />
                ))}
              </div>
            </>
          )}

          {/* Talent Type Badge */}
          <Badge className="absolute top-4 left-4 bg-[#2C2C2C] text-white capitalize">{talent.talent_type}</Badge>
        </div>

        {/* Card Content */}
        <div className="p-6">
          <div className="flex items-start justify-between mb-3">
            <div>
              <h3 className="text-xl font-bold text-[#2C2C2C] group-hover:text-[#C4D600] transition-colors">
                {talent.full_name}
              </h3>
              {talent.stage_name && <p className="text-sm text-gray-600 font-medium">{talent.stage_name}</p>}
            </div>
            <div className="flex items-center gap-1 text-sm">
              <Star className="h-4 w-4 fill-[#C4D600] text-[#C4D600]" />
              <span className="font-bold text-[#2C2C2C]">{talent.rating || 0}</span>
            </div>
          </div>

          <div className="flex items-center gap-2 text-sm text-gray-600 mb-4">
            <MapPin className="h-4 w-4 text-[#C4D600]" />
            <span>
              {talent.city}, {talent.country}
            </span>
          </div>

          {/* Influencer Stats */}
          {influencerStats && (
            <div className="flex gap-4 mb-4 py-3 border-t border-b border-gray-200">
              {influencerStats.platform === "Instagram" && (
                <div className="flex items-center gap-2">
                  <Instagram className="h-4 w-4 text-pink-600" />
                  <span className="text-sm font-semibold text-gray-700">
                    {(influencerStats.followers / 1000).toFixed(0)}K
                  </span>
                </div>
              )}
              <div className="flex items-center gap-2">
                <TrendingUp className="h-4 w-4 text-green-600" />
                <span className="text-sm font-semibold text-gray-700">{influencerStats.engagement_rate}% ER</span>
              </div>
            </div>
          )}

          {/* Portfolio Count */}
          <div className="flex items-center justify-between text-xs text-gray-500 mb-4">
            <span>{talent.portfolio_photo_count || 0} Photos</span>
            <span>{talent.portfolio_video_count || 0} Videos</span>
            <Badge variant="outline" className="text-xs">
              {talent.subscription_tier === "paid" ? "Pro" : "Free"}
            </Badge>
          </div>

          {/* Tags */}
          <div className="flex flex-wrap gap-2 mb-4">
            {influencerStats?.niche?.slice(0, 3).map((tag: string) => (
              <Badge key={tag} variant="secondary" className="text-xs">
                {tag}
              </Badge>
            ))}
          </div>

          <Button className="w-full bg-[#C4D600] text-black hover:bg-[#a8b800] font-semibold">View Profile</Button>
        </div>
      </Card>
    </Link>
  )
}
