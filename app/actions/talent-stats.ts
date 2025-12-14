"use server"

import { createClient } from "@/lib/supabase/server"

export async function getTalentStats() {
  const supabase = await createClient()

  try {
    // Count verified talent
    const { count: totalTalent } = await supabase
      .from("talent_profiles")
      .select("*", { count: "exact", head: true })
      .eq("is_verified", true)

    // Get unique countries
    const { data: countries } = await supabase.from("talent_profiles").select("country").eq("is_verified", true)

    const uniqueCountries = new Set(countries?.map((t) => t.country)).size

    // Calculate average response time from talent_profiles
    const { data: talents } = await supabase
      .from("talent_profiles")
      .select("response_time_hours")
      .eq("is_verified", true)

    let avgResponseHours = 48
    if (talents && talents.length > 0) {
      const totalHours = talents.reduce((sum, t) => sum + (t.response_time_hours || 48), 0)
      avgResponseHours = Math.round(totalHours / talents.length)
    }

    console.log("[v0] Talent stats:", { totalTalent, uniqueCountries, avgResponseHours })

    return {
      totalTalent: totalTalent || 0,
      uniqueCountries: uniqueCountries || 0,
      avgResponseHours,
      support: "24/7",
    }
  } catch (error) {
    console.error("[v0] Error fetching talent stats:", error)
    return {
      totalTalent: 0,
      uniqueCountries: 0,
      avgResponseHours: 48,
      support: "24/7",
    }
  }
}
