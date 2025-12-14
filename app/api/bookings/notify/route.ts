import { createClient } from "@supabase/supabase-js"
import { NextResponse } from "next/server"

const supabase = createClient(process.env.SUPABASE_URL!, process.env.SUPABASE_SERVICE_ROLE_KEY!)

export async function POST(request: Request) {
  try {
    const booking = await request.json()

    // Create admin notification
    await supabase.from("notifications").insert({
      title: "New Booking Request",
      body: `${booking.name} submitted a booking for ${booking.service_category} - ${booking.service_subcategory}. Budget: ${booking.budget_range}`,
      type: "booking",
      action_url: `/admin/bookings`,
    })

    // If client has user_id, create client notification
    if (booking.user_id) {
      await supabase.from("notifications").insert({
        title: "Booking Confirmed",
        body: `Your booking #${booking.booking_number} for ${booking.service_category} has been received. We'll contact you within 24 hours.`,
        type: "booking",
        client_id: booking.user_id,
        action_url: `/client/bookings`,
      })
    }

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error("Notification error:", error)
    return NextResponse.json({ error: "Failed to send notifications" }, { status: 500 })
  }
}
