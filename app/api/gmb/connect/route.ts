import { createClient } from "@/lib/supabase/server"
import { NextResponse } from "next/server"

export async function POST(request: Request) {
  try {
    const supabase = await createClient()
    const { clientId, businessName, locationId } = await request.json()

    // Check authentication
    const {
      data: { user },
    } = await supabase.auth.getUser()
    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    // Create GMB profile entry
    const { data: profile, error } = await supabase
      .from("gmb_profiles")
      .insert({
        client_id: clientId,
        business_name: businessName,
        gmb_location_id: locationId,
        auto_reply_enabled: true,
        auto_post_enabled: true,
        connected_at: new Date().toISOString(),
      })
      .select()
      .single()

    if (error) throw error

    return NextResponse.json({ success: true, profile })
  } catch (error) {
    console.error("[v0] GMB connection error:", error)
    return NextResponse.json({ error: "Failed to connect GMB" }, { status: 500 })
  }
}
