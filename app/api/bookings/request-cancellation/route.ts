import { NextResponse } from "next/server"
import { createClient } from "@/lib/supabase/server"

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const { booking_id, reason } = body

    const supabase = await createClient()

    const { data: booking } = await supabase
      .from("bookings")
      .select("scheduled_date, status, user_id")
      .eq("id", booking_id)
      .single()

    if (!booking) {
      return NextResponse.json({ success: false, message: "Booking not found" }, { status: 404 })
    }

    // Check if booking is within 24 hours
    const scheduledDate = new Date(booking.scheduled_date)
    const now = new Date()
    const hoursUntilBooking = (scheduledDate.getTime() - now.getTime()) / (1000 * 60 * 60)

    if (hoursUntilBooking < 24) {
      return NextResponse.json(
        {
          success: false,
          message: "Cannot cancel within 24 hours of scheduled date. Please contact admin.",
        },
        { status: 400 },
      )
    }

    // Update booking with cancellation notes
    await supabase
      .from("bookings")
      .update({
        notes: (booking.notes || "") + `\n\nCancellation requested by client: ${reason}`,
        status: "pending", // Set to pending for admin review
      })
      .eq("id", booking_id)

    return NextResponse.json({ success: true, message: "Cancellation request submitted. Admin will review." })
  } catch (error) {
    console.error("[v0] Cancellation request error:", error)
    return NextResponse.json({ success: false, error: "Internal error" }, { status: 500 })
  }
}
