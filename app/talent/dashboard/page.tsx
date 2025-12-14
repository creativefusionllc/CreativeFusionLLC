"use client"

import { useEffect, useState } from "react"
import { createClient } from "@/lib/supabase/client"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Calendar, DollarSign, Star, LogOut } from "lucide-react"
import Link from "next/link"
import { useRouter } from "next/navigation"

export default function TalentDashboardPage() {
  const [talent, setTalent] = useState<any>(null)
  const [stats, setStats] = useState({ bookings: 0, earnings: 0, rating: 0 })
  const [loading, setLoading] = useState(true)
  const supabase = createClient()
  const router = useRouter()

  useEffect(() => {
    loadTalentData()
  }, [])

  async function loadTalentData() {
    const {
      data: { user },
    } = await supabase.auth.getUser()

    if (!user) {
      router.push("/talent/login")
      return
    }

    const { data: clientData } = await supabase
      .from("clients")
      .select("*, talent_profiles(*)")
      .eq("user_id", user.id)
      .single()

    if (!clientData || clientData.user_type !== "talent") {
      router.push("/talent/login")
      return
    }

    setTalent(clientData)

    // Load booking stats
    const { data: bookings } = await supabase
      .from("talent_bookings")
      .select("total_price, status")
      .eq("talent_id", clientData.talent_profile_id)

    if (bookings) {
      const completedBookings = bookings.filter((b) => b.status === "completed")
      setStats({
        bookings: bookings.length,
        earnings: completedBookings.reduce((sum, b) => sum + (b.total_price || 0), 0),
        rating: 4.8, // TODO: Calculate from reviews
      })
    }

    setLoading(false)
  }

  async function handleSignOut() {
    await supabase.auth.signOut()
    router.push("/talent/login")
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-[#1C1C1C] flex items-center justify-center">
        <div className="text-white">Loading...</div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-[#1C1C1C]">
      {/* Header */}
      <header className="bg-[#2C2C2C] border-b border-gray-800">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <Link href="/">
            <h1 className="text-2xl font-bold text-[#C4D600]">Creative Fusion</h1>
          </Link>
          <div className="flex items-center gap-4">
            <span className="text-white">{talent?.name}</span>
            <Badge variant="outline" className="border-[#C4D600] text-[#C4D600]">
              {talent?.talent_profiles?.category}
            </Badge>
            <Button variant="ghost" size="sm" onClick={handleSignOut} className="text-white hover:text-[#C4D600]">
              <LogOut className="h-4 w-4 mr-2" />
              Sign Out
            </Button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-6 py-8">
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-white mb-2">Talent Dashboard</h2>
          <p className="text-gray-400">Welcome back, {talent?.name}!</p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <Card className="bg-[#2C2C2C] border-gray-800">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-gray-400">Total Bookings</CardTitle>
              <Calendar className="h-4 w-4 text-[#C4D600]" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-white">{stats.bookings}</div>
              <p className="text-xs text-gray-500 mt-1">All time</p>
            </CardContent>
          </Card>

          <Card className="bg-[#2C2C2C] border-gray-800">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-gray-400">Total Earnings</CardTitle>
              <DollarSign className="h-4 w-4 text-[#C4D600]" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-white">${stats.earnings.toLocaleString()}</div>
              <p className="text-xs text-gray-500 mt-1">Lifetime revenue</p>
            </CardContent>
          </Card>

          <Card className="bg-[#2C2C2C] border-gray-800">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-gray-400">Rating</CardTitle>
              <Star className="h-4 w-4 text-[#C4D600]" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-white">{stats.rating.toFixed(1)}</div>
              <p className="text-xs text-gray-500 mt-1">Average rating</p>
            </CardContent>
          </Card>
        </div>

        {/* Profile Status */}
        <Card className="bg-[#2C2C2C] border-gray-800 mb-8">
          <CardHeader>
            <CardTitle className="text-white">Profile Status</CardTitle>
            <CardDescription className="text-gray-400">
              {talent?.talent_profiles?.verification_status === "verified"
                ? "Your profile is verified and live"
                : "Your profile is pending verification"}
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex items-center justify-between">
              <div>
                <Badge
                  variant={talent?.talent_profiles?.verification_status === "verified" ? "default" : "secondary"}
                  className={talent?.talent_profiles?.verification_status === "verified" ? "bg-green-600" : ""}
                >
                  {talent?.talent_profiles?.verification_status}
                </Badge>
              </div>
              <Button className="bg-[#C4D600] hover:bg-[#a8b800] text-black">Edit Profile</Button>
            </div>
          </CardContent>
        </Card>

        {/* Quick Actions */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Card className="bg-[#2C2C2C] border-gray-800 hover:border-[#C4D600] transition-colors cursor-pointer">
            <CardHeader>
              <CardTitle className="text-white">Manage Bookings</CardTitle>
              <CardDescription className="text-gray-400">View and manage your upcoming bookings</CardDescription>
            </CardHeader>
          </Card>

          <Card className="bg-[#2C2C2C] border-gray-800 hover:border-[#C4D600] transition-colors cursor-pointer">
            <CardHeader>
              <CardTitle className="text-white">Availability</CardTitle>
              <CardDescription className="text-gray-400">Update your calendar and pricing</CardDescription>
            </CardHeader>
          </Card>
        </div>
      </main>
    </div>
  )
}
